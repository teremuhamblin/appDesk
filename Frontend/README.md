# Frontend appDesk 2.0

Application web responsive construite avec React et Vite. Elle expose une vue d’ensemble, des listes de ressources et le portail des extensions, en consommant les routes REST historiques du backend.

```bash
npm install
npm run dev
npm run lint
npm run build
```

Le serveur Vite transmet les appels `/api` vers `http://localhost:8000` par défaut. Définissez `VITE_BACKEND_URL` pour changer cette cible. Le conteneur de production sert le build avec Nginx et transmet les routes API au service `backend`.

Les routes de données conservent les permissions du backend et peuvent nécessiter une session authentifiée.
