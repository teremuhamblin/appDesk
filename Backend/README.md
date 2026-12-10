# Backend

Django REST Framework API for appDesk. From this directory, install the pinned dependencies and run the local checks:

```bash
python -m pip install -r requirements.txt
python src/manage.py check
python src/manage.py migrate
python src/manage.py runserver
```

The local default database is SQLite. Set `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_HOST` to use PostgreSQL. In deployments, set a unique `DJANGO_SECRET_KEY`, configure `DJANGO_ALLOWED_HOSTS`, and keep `DJANGO_DEBUG=false`.

The API requires an authenticated session by default. User administration is staff-only. Python plugins execute in the application process; remote plugin installation is disabled unless an operator explicitly enables it. Only install code from sources you have independently reviewed.
