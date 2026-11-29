# Atlas de Estudos — Atividade 4

Uma instância Ubuntu na EC2 executa dois serviços do Docker Compose. O serviço `atlas` serve o Atlas e as rotas em Flask na porta 5000, usando Gunicorn. O PostgreSQL roda no serviço `db`. O Flask encontra o banco pelo nome `db` na rede interna do Compose. Apenas a porta 5000 é publicada. O volume `postgres` persiste os dados.

Esta montagem segue a interpretação da opção individual discutida em aula. O PDF descreve MySQL e duas instâncias. O projeto usa PostgreSQL e uma EC2, com aplicação e banco separados em contêineres.

## Configurar e iniciar

1. Na EC2 Ubuntu, instale [Docker Engine e o plugin Compose](https://docs.docker.com/engine/install/ubuntu/). Permita TCP 5000 no Security Group da EC2 para quem deve acessar a aplicação.
2. Na raiz do projeto, crie um `.env` a partir do `.env.example`. Use `DB_HOST=db`, `DB_PORT=5432`, `DB_NAME=atlas` e `DB_USER=atlas_app`. Defina senhas distintas em `DB_PASSWORD` e `POSTGRES_PASSWORD`. Use `ATLAS_ORIGIN=http://IP_PUBLICO:5000` e `ATLAS_WEB_BIND=0.0.0.0`. Para testar exclusivamente na própria máquina, use `127.0.0.1` no endereço e na publicação.
3. Na raiz do projeto, execute:

```sh
sudo docker compose --env-file .env -f experimentos/login/compose.yaml up --build -d --wait
sudo docker compose --env-file .env -f experimentos/login/compose.yaml ps
curl -fsS http://127.0.0.1:5000/health
```

A primeira inicialização cria o usuário da aplicação com acesso ao banco do Atlas. A senha administrativa é usada pelo contêiner PostgreSQL. O Flask lê as variáveis com `python-dotenv` e usa a senha de `atlas_app`. As credenciais ficam no `.env`, ignorado pelo Git.

## Demonstrar

- Abra `http://IP_PUBLICO:5000`. Em **Sessões de estudo**, escolha **Cadastrar sessão**.
- Insira cinco registros de demonstração com matéria, tópico e minutos. O formulário redireciona para `/listar`.
- Confira o mesmo conteúdo pelo terminal da EC2:

```sh
sudo docker compose --env-file .env -f experimentos/login/compose.yaml exec db sh -c   'psql -U postgres -d "$POSTGRES_DB" -c "SELECT id, materia, topico, minutos FROM sessoes_estudo ORDER BY id;"'
```

Os registros de demonstração são públicos na listagem. Reserve os formulários de login para contas de teste enquanto a aplicação estiver acessível em HTTP. O cadastro de sessões fica em `/sessoes/cadastro`. O cadastro de contas continua em `/cadastro`.

Os anexos são locais ao navegador. Anexos gravados antes da separação por conta permanecem disponíveis no modo visitante desse navegador.

Para a entrega, reúna os links da raiz, de `/listar` e da branch do GitHub, além do print do SELECT. Na montagem em uma EC2, o print do Security Group e a saída do Compose evidenciam que apenas a porta da aplicação é pública e o banco está na rede interna. Mantenha a EC2 disponível para a correção.

## Rodar os testes

Com Python 3.11 ou superior e uma conexão disponível com PostgreSQL de teste, instale `experimentos/login/requirements.txt` em um ambiente virtual. Configure as variáveis `DB_*` para esse banco, com permissão de criar esquemas. Rode `python experimentos/login/testar.py`. O teste cria um esquema temporário por caso e verifica login, sincronização e cadastro/listagem de cinco sessões.
