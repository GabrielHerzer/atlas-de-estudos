"""Protótipo local de autenticação do Atlas. Execute com Python 3.11+."""
import hashlib
import hmac
import html
import json
import os
import re
import secrets
import smtplib
import ssl
import time
from concurrent.futures import ThreadPoolExecutor
from email.message import EmailMessage
from pathlib import Path

import psycopg
from dotenv import load_dotenv
from flask import Flask, abort, jsonify, redirect, render_template, request, send_from_directory, url_for

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")
DATA = Path(os.getenv("ATLAS_DATA", Path.home() / ".atlas-login"))
PORT = int(os.getenv("ATLAS_PORT", "5000"))
ORIGIN = os.getenv("ATLAS_ORIGIN", "").rstrip("/")
MAIL = ThreadPoolExecutor(max_workers=2)
YEAR = 365 * 86400
ASSETS = {"/estilos.css", "/aplicativo.js", "/simbolo.svg", "/dados/conteudos.js", "/dados/vestibulares.js", "/dados/concursos-militares.js", "/dados/unicamp.js", "/dados/fatec.js", "/dados/uerj.js", "/dados/ufmg.js", "/dados/ufpr.js", "/dados/unb.js", "/dados/ita.js", "/dados/epcar.js", "/dados/escola-naval.js", "/dados/efomm.js", "/dados/incidencias.js"}
ASSETS.update("/emblemas/" + image.name for image in (ROOT / "emblemas").glob("*") if image.suffix in {".png", ".jpg"})


app = Flask(__name__)
app.config.update(MAX_CONTENT_LENGTH=8_000_000, MAX_FORM_MEMORY_SIZE=4096)


def connect():
    mapping = {"host": "DB_HOST", "port": "DB_PORT", "dbname": "DB_NAME",
               "user": "DB_USER", "password": "DB_PASSWORD"}
    options = {key: os.environ[var] for key, var in mapping.items() if os.getenv(var)}
    return psycopg.connect(connect_timeout=5, **options)


def initialize(db):
    db.execute("""
        CREATE TABLE IF NOT EXISTS sessoes_estudo (
            id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            materia VARCHAR(120) NOT NULL,
            topico VARCHAR(160) NOT NULL,
            minutos INTEGER NOT NULL CHECK (minutos BETWEEN 1 AND 1440)
        );
        CREATE TABLE IF NOT EXISTS progress(email TEXT, field TEXT, value TEXT, PRIMARY KEY(email,field));
        CREATE TABLE IF NOT EXISTS progress_operations (
            email TEXT NOT NULL,
            operation_id CHAR(32) NOT NULL,
            PRIMARY KEY (email, operation_id)
        );
        CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, salt BYTEA, password BYTEA);
        CREATE TABLE IF NOT EXISTS sessions(token BYTEA PRIMARY KEY, email TEXT, expires BIGINT);
        CREATE TABLE IF NOT EXISTS resets(email TEXT PRIMARY KEY, digest BYTEA, expires BIGINT, tries INTEGER);
        CREATE TABLE IF NOT EXISTS limits(action TEXT, subject TEXT, count INTEGER, expires BIGINT,
                                         PRIMARY KEY(action,subject));
        CREATE TABLE IF NOT EXISTS settings(name TEXT PRIMARY KEY, value BYTEA);
    """)
    db.execute("INSERT INTO settings VALUES ('key',%s) ON CONFLICT (name) DO NOTHING", (secrets.token_bytes(32),))
    db.commit()


def password_hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**15, r=8, p=3, maxmem=64*1024**2)


def token_hash(token):
    return hashlib.sha256(token.encode()).digest()


def code_hash(db, email, code):
    key = db.execute("SELECT value FROM settings WHERE name='key'").fetchone()[0]
    return hmac.digest(key, (email + "|" + code).encode(), "sha256")


def limited(db, action, subject, maximum):
    now = int(time.time())
    db.execute("DELETE FROM limits WHERE expires<=%s", (now,))
    db.execute("""INSERT INTO limits VALUES(%s,%s,1,%s) ON CONFLICT(action,subject)
                  DO UPDATE SET count=limits.count+1""", (action, subject, now+600))
    return db.execute("SELECT count FROM limits WHERE action=%s AND subject=%s", (action,subject)).fetchone()[0] > maximum


def send_code(email, code):
    msg = EmailMessage()
    msg["From"] = os.getenv("ATLAS_MAIL_FROM", "atlas@localhost")
    msg["To"] = email
    msg["Subject"] = "Recuperação de senha do Atlas"
    msg.set_content(f"Seu código é {code}. Ele vale por 10 minutos e pode ser usado uma vez.")
    host = os.getenv("ATLAS_SMTP_HOST")
    if not host:
        inbox = DATA / "emails"
        inbox.mkdir(exist_ok=True)
        (inbox / (secrets.token_hex(12) + ".eml")).write_bytes(msg.as_bytes())
        return
    with smtplib.SMTP(host, int(os.getenv("ATLAS_SMTP_PORT", "587")), timeout=10) as smtp:
        smtp.starttls(context=ssl.create_default_context())
        if os.getenv("ATLAS_SMTP_USER"):
            smtp.login(os.environ["ATLAS_SMTP_USER"], os.environ["ATLAS_SMTP_PASSWORD"])
        smtp.send_message(msg)


def deliver(email, code):
    try:
        send_code(email, code)
    except Exception as exc:
        print("Falha ao entregar e-mail:", type(exc).__name__, flush=True)


def field(name, title, kind, autocomplete, extra=""):
    return f'<label>{title}<input name="{name}" type="{kind}" autocomplete="{autocomplete}" {extra} required></label>'


EMAIL = field("email", "E-mail", "email", "email", 'maxlength="254"')
PASSWORD = field("password", "Senha", "password", "current-password")
NEW = field("password", "Senha (mínimo de 12 caracteres)", "password", "new-password", 'minlength="12" maxlength="128"')
CODE = field("code", "Código de 8 dígitos", "text", "one-time-code", 'inputmode="numeric" pattern="[0-9]{8}"')
PAGES = {
    "/conta": ("Entrar", EMAIL + PASSWORD, "Entrar", '<a href="/cadastro">Criar conta</a><a href="/recuperar">Esqueci a senha</a>'),
    "/cadastro": ("Criar conta", EMAIL + NEW, "Cadastrar e entrar", '<a href="/conta">Já tenho conta</a>'),
    "/recuperar": ("Recuperar senha", EMAIL, "Enviar código", '<a href="/redefinir">Já tenho um código</a>'),
    "/redefinir": ("Redefinir senha", EMAIL + CODE + NEW, "Salvar nova senha", '<a href="/recuperar">Pedir outro código</a>'),
}
TEMPLATE = Path(__file__).with_name("conta.html").read_text(encoding="utf-8")


@app.cli.command("init-db")
def init_db():
    DATA.mkdir(parents=True, exist_ok=True)
    with connect() as db:
        initialize(db)


@app.before_request
def check_origin():
    if request.method == "POST":
        public_origin = ORIGIN or request.host_url.rstrip("/")
        if request.headers.get("Origin") != public_origin:
            abort(403, description="Origem incorreta")


@app.after_request
def response_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    if request.endpoint not in {"static", "atlas_asset"}:
        response.headers["Cache-Control"] = "no-store"
    return response


def account_redirect(value, age):
    response = redirect("/", code=303)
    response.set_cookie("atlas_session", value, max_age=age, httponly=True,
                        samesite="Lax", secure=ORIGIN.startswith("https://") or request.is_secure)
    return response


def session(db):
    token = request.cookies.get("atlas_session", "")
    digest = token_hash(token)
    if not token:
        return digest, None
    row = db.execute(
        "SELECT email FROM sessions WHERE token=%s AND expires>%s", (digest, int(time.time()))
    ).fetchone()
    return digest, row[0] if row else None


def page(path, notice="", email=None):
    if path == "/conta" and email:
        title, fields, button, links = "Minha conta", "", "Sair", ""
        path = "/sair"
        notice = f"Você entrou como {email}."
    else:
        title, fields, button, links = PAGES[path]
    body = TEMPLATE.replace("{title}", title).replace("{action}", path).replace("{fields}", fields)
    return body.replace("{button}", button).replace("{links}", links).replace("{notice}", html.escape(notice))


@app.get("/health")
def health():
    with connect() as db:
        db.execute("SELECT 1 FROM sessoes_estudo LIMIT 1")
    return jsonify(status="ok")


@app.get("/")
@app.get("/index.html")
def index():
    email = None
    if request.cookies.get("atlas_session"):
        with connect() as db:
            _, email = session(db)
    body = (ROOT / "index.html").read_text(encoding="utf-8")
    body = body.replace('id="sidebar-login" type="button">Login',
                        'id="sidebar-login" data-conta="/conta" type="button">'
                        + ("Minha conta" if email else "Login"))
    body = body.replace('<div class="sidebar-account">',
                        '<div class="sidebar-account"><a href="/listar">Sessões de estudo</a>', 1)
    if email:
        script = f'<script src="/conta-sync.js" data-account="{token_hash(email).hex()}"></script>'
        body = body.replace('<script src="aplicativo.js">', script + '<script src="aplicativo.js">')
    return body


@app.get("/conta-sync.js")
def account_sync_script():
    return send_from_directory(Path(__file__).parent, "conta-sync.js")


@app.get("/<path:filename>")
def atlas_asset(filename):
    if "/" + filename not in ASSETS:
        abort(404)
    return send_from_directory(ROOT, filename)


@app.route("/conta", methods=["GET", "POST"])
@app.route("/cadastro", methods=["GET", "POST"])
@app.route("/recuperar", methods=["GET", "POST"])
@app.route("/redefinir", methods=["GET", "POST"])
@app.post("/sair")
def account():
    if request.content_length and request.content_length > 4096:
        abort(413)
    with connect() as db:
        if request.method == "POST":
            return submit(db, request.form)
        _, email = session(db)
        return page(request.path, email=email)


@app.post("/progresso")
def progress():
    versioned = request.headers.get("X-Atlas-Sync-Version") == "2"
    try:
        patch = json.loads(request.get_data())
        if not isinstance(patch, dict) or any(len(key) > 1024 for key in patch):
            abort(400)
        for key, edit in patch.items():
            field = json.loads(key)
            if (not isinstance(field, list) or len(field) != 3
                    or not all(isinstance(part, str) and "\x00" not in part for part in field)
                    or field[0] not in {"items", "calendarPlans", "calendarDone", "studyHistory"}):
                abort(400)
            if versioned and (
                not isinstance(edit, dict) or "value" not in edit
                or not isinstance(edit.get("id"), str) or not re.fullmatch(r"[0-9a-f]{32}", edit["id"])
            ):
                abort(400)
    except (ValueError, RecursionError):
        abort(400)
    with connect() as db:
        _, email = session(db)
        if not email or request.headers.get("X-Atlas-Account") != token_hash(email).hex():
            abort(401)
        for key, edit in sorted(patch.items()):
            if versioned:
                operation = db.execute("""
                    INSERT INTO progress_operations (email, operation_id) VALUES (%s,%s)
                    ON CONFLICT DO NOTHING RETURNING operation_id
                """, (email, edit["id"])).fetchone()
                if operation is None:
                    continue
            value = edit["value"] if versioned else edit
            if value is None:
                db.execute("DELETE FROM progress WHERE email=%s AND field=%s", (email, key))
            else:
                db.execute("""
                    INSERT INTO progress VALUES (%s,%s,%s)
                    ON CONFLICT (email,field) DO UPDATE SET value=EXCLUDED.value
                """, (email, key, json.dumps(value)))
        rows = db.execute("SELECT field,value FROM progress WHERE email=%s", (email,))
        return jsonify({key: json.loads(value) for key, value in rows})


@app.route("/sessoes/cadastro", methods=["GET", "POST"])
def cadastro_estudo():
    if request.method == "GET":
        return render_template("cadastro.html")
    materia = request.form.get("materia", "").strip()
    topico = request.form.get("topico", "").strip()
    minutos = request.form.get("minutos", type=int)
    if (not 1 <= len(materia) <= 120 or not 1 <= len(topico) <= 160
            or "\x00" in materia + topico or minutos is None or not 1 <= minutos <= 1440):
        return render_template(
            "cadastro.html", materia=materia, topico=topico, minutos=request.form.get("minutos", ""),
            error="Informe a matéria, o tópico e uma duração entre 1 e 1440 minutos.",
        ), 400
    with connect() as db:
        db.execute(
            "INSERT INTO sessoes_estudo (materia, topico, minutos) VALUES (%s, %s, %s)",
            (materia, topico, minutos),
        )
    return redirect(url_for("listar_estudos"), code=303)


@app.get("/listar")
def listar_estudos():
    with connect() as db:
        registros = db.execute(
            "SELECT id, materia, topico, minutos FROM sessoes_estudo ORDER BY id"
        ).fetchall()
    return render_template("listar.html", registros=registros)


def submit(db, form):
    path = request.path
    digest, _ = session(db)
    if path == "/sair":
        db.execute("DELETE FROM sessions WHERE token=%s", (digest,))
        return account_redirect("", 0)
    email = form.get("email", "").strip().lower()
    password = form.get("password", "")
    if len(email)>254 or not re.fullmatch(r"[^\s@<>\x00-\x1f]+@[^\s@<>\x00-\x1f]+\.[^\s@<>\x00-\x1f]+", email):
        return page(path, "Informe um e-mail válido.")
    if limited(db, path, "ip:"+(request.remote_addr or ''), 60):
        return page(path, "Muitas tentativas. Tente novamente em 10 minutos.")
    if path in {"/cadastro", "/redefinir"} and not 12 <= len(password) <= 128:
        return page(path, "Escolha uma senha entre 12 e 128 caracteres.")
    db.execute("SELECT pg_advisory_xact_lock(hashtextextended(%s,0))", (email,))
    user = db.execute("SELECT salt,password FROM users WHERE email=%s", (email,)).fetchone()
    if path == "/recuperar":
        frequent = limited(db, path, email, 3)
        if user and not frequent:
            code = f"{secrets.randbelow(10**8):08d}"
            db.execute("INSERT INTO resets VALUES(%s,%s,%s,5) ON CONFLICT(email) DO UPDATE SET digest=EXCLUDED.digest, expires=EXCLUDED.expires, tries=5", (email,code_hash(db,email,code),int(time.time())+600))
            db.commit()
            MAIL.submit(deliver, email, code)
        return page("/redefinir", "Se houver uma conta para esse e-mail, você receberá um código.")
    if path == "/redefinir":
        code = form.get("code", "")
        record = db.execute("SELECT digest FROM resets WHERE email=%s AND expires>%s AND tries>0", (email,time.time())).fetchone()
        if not record or not hmac.compare_digest(record[0], code_hash(db,email,code)):
            db.execute("UPDATE resets SET tries=GREATEST(tries-1,0) WHERE email=%s", (email,))
            return page(path, "Código inválido ou expirado.")
        salt = secrets.token_bytes(16)
        db.execute("UPDATE users SET salt=%s,password=%s WHERE email=%s", (salt,password_hash(password,salt),email))
        db.execute("DELETE FROM resets WHERE email=%s", (email,))
        db.execute("DELETE FROM sessions WHERE email=%s", (email,))
        return page("/conta", "Senha alterada. Entre com a nova senha.")
    if path == "/cadastro":
        if user:
            return page(path, "Não foi possível cadastrar esse e-mail. Tente entrar ou recuperar sua senha.")
        salt = secrets.token_bytes(16)
        db.execute("INSERT INTO users VALUES(%s,%s,%s)", (email,salt,password_hash(password,salt)))
    else:
        if limited(db, path, email, 10):
            return page(path, "Muitas tentativas. Tente novamente em 10 minutos.")
        check = password_hash(password, user[0] if user else bytes(16))
        if not user or not hmac.compare_digest(check,user[1]):
            return page(path, "E-mail ou senha incorretos.")
    token = secrets.token_urlsafe(32)
    db.execute("DELETE FROM sessions WHERE token=%s OR expires<=%s", (digest,time.time()))
    db.execute("INSERT INTO sessions VALUES(%s,%s,%s)", (token_hash(token),email,int(time.time())+YEAR))
    db.commit()
    return account_redirect(token, YEAR)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    with connect() as db:
        initialize(db)
    app.run(host=os.getenv("ATLAS_BIND", "127.0.0.1"), port=PORT)
