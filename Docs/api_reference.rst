# appDesk API — compatibilité v2

L’API REST Django conserve les chemins de ressources historiques :

| Ressource | Route |
|---|---|
| Tickets | `/api/tickets/` |
| Inventaire | `/api/inventory/` |
| Utilisateurs | `/api/users/` |
| Base de connaissances | `/api/knowledge/` |
| Plugins | `/api/plugins/list/`, `/api/plugins/run/<name>/`, `/api/plugins/install/` |

Les viewsets conservent les opérations standard Django REST Framework et les serializers du projet. Les réponses et permissions restent celles configurées sur l’instance. Les API métier héritent de `IsAuthenticated` ; l’administration des utilisateurs est réservée au personnel. Les endpoints plugin d’installation/exécution sont réservés aux administrateurs et l’installation distante doit être explicitement activée côté serveur.

Exemple de consultation authentifiée :

```bash
curl -b cookies.txt http://localhost:8000/api/tickets/
```

Les schémas détaillés doivent être vérifiés à partir des serializers réellement déployés et de la configuration locale.
