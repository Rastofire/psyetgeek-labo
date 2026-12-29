# psyetgeek-labo

Applications interactives autour de la psychologie, du jeu et des mondes numériques, par Yann Leroux ([psyetgeek.com](https://psyetgeek.com/projets/)).

## Applications

### [Psyanon](psyanon/)

Repère dans une note clinique les passages qui permettent de reconnaître une personne, explique pourquoi et propose une correction (pseudonymiser ou généraliser).

- Tout se passe dans le navigateur : aucun texte n'est envoyé ni enregistré.
- La page interdit elle-même tout appel réseau (`Content-Security-Policy: default-src 'none'`).
- Un seul fichier, `psyanon/index.html`, à ouvrir tel quel, même hors ligne.

Psyanon est une aide au repérage, pas une garantie d'anonymat : relisez toujours le résultat.

## Signaler un problème

Ouvrez une « issue » dans ce dépôt. **N'y collez jamais de vraie note clinique**, même partielle : les issues sont publiques. Utilisez un exemple inventé.
