# Lancement appDesk 2.0

## Développement rapide

Depuis la racine du dépôt, créez un fichier `.env` à partir du modèle si nécessaire et démarrez les conteneurs :

```bash
cp .env.example .env
docker compose up --build
```

La surcharge `docker-compose.override.yml` est chargée automatiquement par Docker Compose. Elle active Django `runserver`, monte les sources et expose le frontend Vite et l’API pour le développement local.

- Frontend : `http://localhost:5173`
- API : `http://localhost:8000/api/`
- Administration Django : `http://localhost:8000/admin/`

## Exécution locale sans Docker

### Backend

```bash
cd Backend
python -m pip install -r requirements.txt
python src/manage.py migrate
python src/manage.py runserver
```

Sans variables PostgreSQL, Django utilise SQLite. Dans un terminal séparé :

```bash
cd Frontend
npm install
npm run dev
```

Le serveur Vite transmet `/api` à `http://localhost:8000` par défaut. Configurez `VITE_BACKEND_URL` si nécessaire.

## Vérification

```bash
cd Backend && python src/manage.py check && python -m pytest
cd ../Frontend && npm run lint && npm run build
```

Certaines routes API exigent une session authentifiée. Créez un compte administrateur avec `python src/manage.py createsuperuser`, puis connectez-vous sur `/admin/`.

## Déploiement Docker

Configurez `DJANGO_SECRET_KEY`, `POSTGRES_PASSWORD` et les hôtes autorisés dans l’environnement. Puis vérifiez la configuration avant démarrage :

```bash
docker compose config
docker compose up --build -d
```

L’interface est publiée sur le port configuré par `APPDESK_HTTP_PORT` (80 par défaut). Utilisez un reverse proxy TLS, des sauvegardes testées, des mots de passe robustes et des politiques de rotation des images en production. La surcharge de développement n’est pas un profil de production.

Pour arrêter les services sans supprimer les données : `docker compose down`. La suppression de volumes détruit les données persistantes ; vérifiez vos sauvegardes avant toute opération de nettoyage.
