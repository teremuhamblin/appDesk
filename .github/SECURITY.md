# Security Policy

Cette politique décrit comment signaler une vulnérabilité de sécurité dans appDesk et comment elle sera traitée.

## Versions supportées

| Version | Support de sécurité |
| ------- | ------------------- |
| `main` (dernière version stable) | ✅ Oui |
| Versions antérieures | ❌ Non |

## Signaler une vulnérabilité

Ne publiez **jamais** une faille de sécurité dans une issue, une discussion ou une Pull Request publique.

Envoyez un rapport privé à [security@appdesk.local](mailto:security@appdesk.local) avec :

1. Une description de la vulnérabilité et de son impact potentiel.
2. Les étapes détaillées pour la reproduire (preuve de concept si possible).
3. Les versions, composants et environnements concernés.
4. Une proposition de correctif, si vous en avez une.

Ne joignez aucune donnée sensible ou privée réelle dans votre rapport.

## Processus de traitement

1. **Accusé de réception** : sous 72 heures.
2. **Analyse** : évaluation impartiale par les mainteneurs (sévérité, périmètre, reproductibilité).
3. **Correctif** : développement et test d'un correctif dans un cadre privé.
4. **Publication** : diffusion du correctif et d'un avis de sécurité.
5. **Remerciements** : crédit au rapporteur, s'il le souhaite.

Les délais peuvent varier selon la complexité et la gravité de la faille. Le rapporteur est tenu informé de l'avancement.

## Divulgation responsable

- Laissez aux mainteneurs un délai raisonnable pour corriger avant toute divulgation publique.
- N'accédez pas aux données d'autres utilisateurs, ne les modifiez pas et ne les supprimez pas.
- Évitez toute action pouvant dégrader le service ou perturber les autres utilisateurs.
- Ne tentez pas de sabotage du projet ou de ses outils.

Les rapports effectués de bonne foi et dans ce cadre ne feront l'objet d'aucune sanction.

## Bonnes pratiques pour les contributeurs

- Ne commitez jamais de clés, mots de passe, jetons ou données privées.
- Gardez vos dépendances à jour.
- Signalez tout secret exposé accidentellement à [security@appdesk.local](mailto:security@appdesk.local) afin qu'il soit révoqué rapidement.

## Documents associés

- [Code de conduite](.github/CODE_OF_CONDUCT.md)
- [Guide de contribution](.github/CONTRIBUTING.md)

