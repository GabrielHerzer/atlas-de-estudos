"""Teste de ponta a ponta com HTTP, banco e caixa de e-mail temporários."""
from psycopg import sql
import http.cookiejar
import hashlib
import json
import os
import re
import shutil
import uuid
import socket
import subprocess
import sys
import tempfile
import time
import unittest
import urllib.parse
import urllib.request
from email import policy
from email.parser import BytesParser
from pathlib import Path

from servidor import connect


class LoginTest(unittest.TestCase):
    def setUp(self):
        self.data = Path(tempfile.gettempdir()) / ("atlas-test-" + uuid.uuid4().hex)
        self.data.mkdir()
        self.addCleanup(shutil.rmtree, self.data)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        self.url = f"http://127.0.0.1:{port}"
        self.env = dict(os.environ, ATLAS_DATA=str(self.data), ATLAS_PORT=str(port),
                        ATLAS_ORIGIN=self.url, ATLAS_BIND="127.0.0.1", ATLAS_SMTP_HOST="")
        schema = "atlas_test_" + uuid.uuid4().hex
        with connect() as db:
            db.execute(sql.SQL("CREATE SCHEMA {}").format(sql.Identifier(schema)))
        self.addCleanup(self.drop_schema, schema)
        self.env["PGOPTIONS"] = "-c search_path=" + schema
        self.email = "aluno@example.test"
        self.password = "senha-inicial-123"
        self.jar = http.cookiejar.MozillaCookieJar(str(self.data / "cookies.txt"))
        self.browser()
        self.start_server()
        self.addCleanup(self.stop_server)

    def drop_schema(self, schema):
        with connect() as db:
            db.execute(sql.SQL("DROP SCHEMA {} CASCADE").format(sql.Identifier(schema)))

    def browser(self):
        self.client = urllib.request.build_opener(urllib.request.ProxyHandler({}),
                                                  urllib.request.HTTPCookieProcessor(self.jar))

    def start_server(self):
        script = Path(__file__).with_name("servidor.py")
        self.proc = subprocess.Popen([sys.executable, str(script)], env=self.env, stdout=subprocess.DEVNULL)
        for _ in range(100):
            try:
                self.request("/conta")
                return
            except OSError:
                if self.proc.poll() is not None:
                    self.fail("O processo do servidor encerrou durante a inicialização")
                time.sleep(.05)
        self.fail("O servidor não iniciou")

    def stop_server(self):
        self.proc.terminate()
        self.proc.wait(timeout=10)

    def request(self, path, **fields):
        data = urllib.parse.urlencode(fields).encode() if fields else None
        req = urllib.request.Request(self.url+path, data=data, headers={"Origin": self.url})
        with self.client.open(req, timeout=10) as response:
            return response.read().decode()

    def test_sync(self):
        self.request("/cadastro", email=self.email, password=self.password)
        pc = self.client
        self.jar = http.cookiejar.CookieJar()
        self.browser()
        self.request("/conta", email=self.email, password=self.password)
        def sync(client, changes):
            request = urllib.request.Request(self.url+"/progresso", json.dumps(changes).encode(),
                headers={"Origin":self.url, "X-Atlas-Account":hashlib.sha256(self.email.encode()).hexdigest()})
            with client.open(request) as response:
                return json.load(response)
        a, b = '["items","topico","studied"]', '["items","outro","stars"]'
        sync(pc, {a:True})
        self.assertEqual(sync(self.client, {}), {a:True})
        sync(self.client, {b:3})
        self.assertEqual(sync(pc, {}), {a:True,b:3})
        sync(pc, {a:None})
        self.assertEqual(sync(self.client, {}), {b:3})
        self.request("/cadastro", email="outra@example.test", password=self.password)
        with self.assertRaises(urllib.error.HTTPError) as error:
            sync(self.client, {})
        self.assertEqual(error.exception.code, 401)

    def test_conta(self):
        self.assertIn('data-conta="/conta"', self.request("/"))
        self.assertIn("Minha conta", self.request("/cadastro", email=self.email, password=self.password))
        self.jar.save()
        self.stop_server()
        self.jar.clear()
        self.jar.load()
        self.browser()
        self.start_server()
        self.assertIn(self.email, self.request("/conta"))
        self.assertIn("receberá um código", self.request("/recuperar", email=self.email))
        for _ in range(100):
            messages = list((self.data/"emails").glob("*.eml"))
            if messages:
                break
            time.sleep(.05)
        self.assertEqual(len(messages), 1)
        msg = BytesParser(policy=policy.default).parsebytes(messages[0].read_bytes())
        self.assertEqual(msg["To"], self.email)
        code = re.search(r"\b\d{8}\b", msg.get_content())[0]
        new = "nova-senha-do-aluno"
        self.assertIn("inválido", self.request("/redefinir", email=self.email, code="errado", password=new))
        self.assertIn("Senha alterada", self.request("/redefinir", email=self.email, code=code, password=new))
        self.assertNotIn(self.email, self.request("/conta"))
        self.assertIn("inválido", self.request("/redefinir", email=self.email, code=code, password=new))
        self.assertIn("incorretos", self.request("/conta", email=self.email, password=self.password))
        self.assertIn("Minha conta", self.request("/conta", email=self.email, password=new))
        self.request("/sair", sair="1")
        self.assertNotIn(self.email, self.request("/conta"))


    def test_sessoes_estudo(self):
        self.assertIn("Nenhuma sessão cadastrada", self.request("/listar"))
        self.assertIn("Atividade 4", self.request("/sessoes/cadastro"))
        with self.assertRaises(urllib.error.HTTPError) as erro:
            self.request("/sessoes/cadastro", materia="Matemática", topico="Funções", minutos="0")
        self.assertEqual(erro.exception.code, 400)
        self.assertIn("Nenhuma sessão cadastrada", self.request("/listar"))

        for indice in range(1, 6):
            pagina = self.request(
                "/sessoes/cadastro", materia="Matemática", topico=f"Tópico {indice}", minutos="30"
            )
        for indice in range(1, 6):
            self.assertIn(f"Tópico {indice}", pagina)
        self.stop_server()
        self.start_server()
        self.assertIn("Tópico 5", self.request("/listar"))

    def test_reenvio_nao_sobrescreve_progresso_recente(self):
        self.request("/cadastro", email=self.email, password=self.password)
        campo = '["items","topico","stars"]'
        headers = {
            "Origin": self.url,
            "Content-Type": "application/json",
            "X-Atlas-Account": hashlib.sha256(self.email.encode()).hexdigest(),
            "X-Atlas-Sync-Version": "2",
        }

        def enviar(identificador, estrelas):
            payload = {campo: {"id": identificador, "value": estrelas}}
            req = urllib.request.Request(
                self.url + "/progresso", json.dumps(payload).encode(), headers=headers
            )
            with self.client.open(req, timeout=10) as response:
                return json.load(response)

        self.assertEqual(enviar("a" * 32, 3), {campo: 3})
        self.assertEqual(enviar("b" * 32, 5), {campo: 5})
        self.assertEqual(enviar("a" * 32, 3), {campo: 5})


if __name__ == "__main__":
    unittest.main()

