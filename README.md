# appDesk — Version 2.0.0

**Une plateforme de support IT et de gestion de parc, repensée pour les équipes qui veulent aller à l’essentiel.**

> Version 2.0 modernise l’expérience web et l’exploitation du projet, tout en conservant les routes REST existantes (`/api/tickets/`, `/api/inventory/`, `/api/users/`, `/api/knowledge/` et `/api/plugins/`). Cette version ne doit pas être considérée comme certifiée ou prête à exposer sans déploiement, tests et revue de sécurité adaptés à votre environnement.

## Points forts

- Interface responsive avec tableau de bord, tickets, inventaire, base de connaissances et extensions.
- API REST Django existante préservée pour faciliter les intégrations.
- PostgreSQL pour les déploiements Docker et SQLite pour un démarrage local léger.
- Configuration par variables d’environnement et installation distante de plugins désactivée par défaut.
- Images séparées pour le backend et le frontend, derrière un proxy Nginx.

## Démarrage local avec Docker

1. Installer Docker Engine et le plugin Docker Compose.
2. Copier le modèle d’environnement, puis choisir des secrets locaux :

   ```bash
   cp .env.example .env
   ```

3. Lancer l’environnement de développement :

   ```bash
   docker compose up --build
   ```

4. Ouvrir `http://localhost:5173`. L’API Django écoute sur `http://localhost:8000`.

La vue d’ensemble est publique, mais les routes de données héritent d’une authentification de session DRF et peuvent afficher une demande de connexion. L’administration Django est accessible via `/admin/`.

## Déploiement

Le fichier `docker-compose.yml` décrit les services applicatifs. Il attend les variables `DJANGO_SECRET_KEY` et `POSTGRES_PASSWORD` fournies dans l’environnement ou dans un fichier `.env` local non versionné. Configurez également `DJANGO_ALLOWED_HOSTS`, un proxy TLS, les sauvegardes PostgreSQL, les limites de ressources et les politiques de mise à jour des images avant mise en production.

```bash
docker compose config
docker compose up --build -d
```

Ne publiez pas directement PostgreSQL. N’activez pas l’installation de plugins distants sans en avoir vérifié le code : un plugin Python s’exécute avec les permissions du processus serveur.

## Vérifications

```bash
cd Backend
python -m pip install -r requirements.txt
python src/manage.py check
python -m pytest

cd ../Frontend
npm install
npm run lint
npm run build
```

## Compatibilité API

Les chemins des ressources existantes restent inchangés. Les formats continuent de dépendre des serializers Django REST Framework installés par le projet. L’interface consomme les routes de tickets, inventaire, connaissances et plugins. Les appels aux ressources protégées requièrent une session valide.

## Documentation

- [Guide de lancement](./Launch.md)
- [Documentation technique](./Docs/README.md)
- [Backend](./Backend/README.md) et [Frontend](./Frontend/README.md)
- [Politique de sécurité](./SECURITY.md)

appDesk est un projet indépendant et n’est pas affilié à GLPI. Licence : [MIT](./LICENSE).
