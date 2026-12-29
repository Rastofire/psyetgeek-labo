# psyetgeek-labo

Applications interactives autour de la psychologie, du jeu et des mondes numériques, par Yann Leroux ([psyetgeek.com](https://psyetgeek.com/projets/)).

## Applications

### [Psyanon](https://rastofire.github.io/psyetgeek-labo/psyanon/)

Repère dans une note clinique les passages qui permettent de reconnaître une personne, explique pourquoi et propose une correction (pseudonymiser ou généraliser).

- Tout se passe dans le navigateur : aucun texte n'est envoyé ni enregistré.
- La page interdit elle-même tout appel réseau (`Content-Security-Policy: default-src 'none'`).
- Un seul fichier, `psyanon/index.html`, à ouvrir tel quel, même hors ligne.

Psyanon est une aide au repérage, pas une garantie d'anonymat : relisez toujours le résultat.

### [Codes de déontologie des psychologues en Europe](https://rastofire.github.io/psyetgeek-labo/codes-deontologie/)

Seize codes comparés : secret, mineurs, relations avec les patients, numérique et sanctions. Une matrice, une fiche par code et une frise des versions. Relevé du 11 décembre 2026.

- Les synthèses sont des résumés, pas des citations : pour un usage formel, reportez-vous au texte officiel.
- Les données sont dans `codes-deontologie/codes.js`. Un code a été révisé ou une fiche contient une erreur ? Ouvrez une « issue » avec le lien vers le texte officiel.

## Signaler un problème

Ouvrez une « issue » dans ce dépôt. **N'y collez jamais de vraie note clinique**, même partielle : les issues sont publiques. Utilisez un exemple inventé.
