FROM python:3.13-slim
WORKDIR /app
COPY experimentos/login/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY index.html estilos.css aplicativo.js simbolo.svg ./
COPY dados/ dados/
COPY experimentos/login/servidor.py experimentos/login/conta.html experimentos/login/
COPY experimentos/login/conta-sync.js experimentos/login/
COPY experimentos/login/templates/ experimentos/login/templates/
COPY experimentos/login/static/ experimentos/login/static/
WORKDIR /app/experimentos/login
ENV ATLAS_DATA=/dados PYTHONUNBUFFERED=1
EXPOSE 5000
CMD ["sh", "-c", "flask --app servidor init-db && exec gunicorn --bind 0.0.0.0:5000 --workers 2 --threads 2 servidor:app"]
