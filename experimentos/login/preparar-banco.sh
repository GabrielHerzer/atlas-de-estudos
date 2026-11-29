#!/bin/sh
(
set -eu

psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" --set ON_ERROR_STOP=1 <<'SQL'
\getenv atlas_user ATLAS_DB_USER
\getenv atlas_password ATLAS_DB_PASSWORD
\getenv atlas_db POSTGRES_DB
CREATE ROLE :"atlas_user" LOGIN PASSWORD :'atlas_password';
GRANT CONNECT ON DATABASE :"atlas_db" TO :"atlas_user";
GRANT USAGE, CREATE ON SCHEMA public TO :"atlas_user";
SQL
)
