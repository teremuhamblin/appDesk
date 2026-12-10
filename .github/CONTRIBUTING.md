# Contributing to appDesk

Merci de votre intérêt pour appDesk. Ce guide explique comment contribuer au projet de façon efficace et cohérente.

## Avant de commencer

- Lisez le [Code de conduite](CODE_OF_CONDUCT.md). Toute contribution implique son respect.
- Consultez les issues existantes pour éviter les doublons.
- Pour une évolution importante, ouvrez d'abord une issue afin d'en discuter avec les mainteneurs.

## Signaler un bug

Ouvrez une issue en précisant :

1. Une description claire du problème.
2. Les étapes pour le reproduire.
3. Le comportement attendu et le comportement observé.
4. L'environnement (OS, version de l'application, versions des dépendances).
5. Des logs ou captures d'écran si possible.

> Les failles de sécurité ne doivent **pas** être publiées dans une issue publique. Signalez-les à [security@appdesk.local](mailto:security@appdesk.local).

## Proposer une fonctionnalité

- Ouvrez une issue décrivant le besoin, le cas d'usage et la solution envisagée.
- Attendez la validation des mainteneurs avant de commencer le développement.

## Workflow de contribution

1. Forkez le dépôt.
2. Clonez votre fork :
   ```bash
   git clone [https://github.com/](https://github.com/)<votre-utilisateur>/appDesk.git
   cd appDesk
   ```
3. Créez une branche dédiée depuis `main` :
   ```bash
   git checkout -b feat/ma-fonctionnalite
   ```
4. Développez, puis testez vos changements.
5. Commitez en suivant les conventions ci-dessous.
6. Poussez la branche et ouvrez une Pull Request.

## Conventions

### Nommage des branches

- `feat/...` : nouvelle fonctionnalité
- `fix/...` : correction de bug
- `docs/...` : documentation
- `refactor/...` : refactorisation
- `chore/...` : maintenance

### Messages de commit

Format [Conventional Commits](https://www.conventionalcommits.org/fr/) :

```text
type(portée): description courte

Corps optionnel
```

Exemple : `fix(auth): corrige l'expiration du token`

### Qualité du code

- Respectez le style et les outils de lint/format du projet.
- Ajoutez ou mettez à jour les tests pour tout changement de comportement.
- Mettez à jour la documentation si nécessaire.
- Ne commitez aucune donnée sensible (clés, mots de passe, données privées).

## Pull Requests

Avant de soumettre, vérifiez que :

- [ ] La PR est liée à une issue.
- [ ] Les tests passent en local.
- [ ] Le code respecte les conventions du projet.
- [ ] La documentation est à jour.
- [ ] La PR est limitée à un seul sujet, avec une description claire.

Les mainteneurs relisent les PR, peuvent demander des modifications et décident de la fusion. Les décisions techniques et le workflow du projet doivent être respectés.

## Communication

- Restez respectueux, clair et constructif.
- Pas de spam ni de publicité.
- Tout comportement contraire au Code de conduite peut être signalé à [security@appdesk.local](mailto:security@appdesk.local).

## Licence

En contribuant, vous acceptez que vos contributions soient publiées sous la licence du projet.

