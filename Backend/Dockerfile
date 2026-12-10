FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq5 libmagic1 \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system appdesk && useradd --system --gid appdesk --home-dir /app appdesk

COPY requirements.txt ./requirements.txt
RUN pip install --no-cache-dir --upgrade pip && pip install --no-cache-dir -r requirements.txt
COPY src ./src
RUN mkdir -p /app/src/staticfiles && chown -R appdesk:appdesk /app

USER appdesk
EXPOSE 8000
CMD ["gunicorn", "config.wsgi:application", "--chdir", "src", "--bind", "0.0.0.0:8000", "--workers", "3", "--access-logfile", "-"]
