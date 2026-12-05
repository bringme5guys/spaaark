# SPAAARK — Culture, right now.

Site média statique Astro + Markdown. Les titres #001 et #002 sont connus, mais leurs textes et visuels ne sont pas accessibles. #003 reprend le texte retrouvé dans la conversation ; il doit être relu, vérifié et validé avant diffusion officielle. Aucun visuel original n'a été retrouvé. Les formes graphiques du site sont des créations typographiques, pas des photos d'illustration.

## Démarrer

Node 22 recommandé. `npm install`, puis `npm run dev`. Construire avec `npm run build` et prévisualiser avec `npm run preview`. Pour les métadonnées et liens canoniques, définir `SITE_URL` (origine, par ex. `https://utilisateur.github.io`) et `BASE_PATH` (par ex. `/spaaark/`). L'origine `example.com` est une valeur locale provisoire à remplacer pour toute publication.

## GitHub Pages

Créer un dépôt public `spaaark`, envoyer le code sur `main`, puis dans Settings → Pages → Build and deployment choisir **GitHub Actions**. Le workflow construit et déploie automatiquement chaque commit sur `main`. Vérifier l'onglet Actions et l'URL donnée par Pages. Le chemin est calculé à partir du nom du dépôt ; pour un domaine personnalisé ou un dépôt utilisateur racine, adapter `SITE_URL` et `BASE_PATH`.

## Publier une édition, site et LinkedIn

1. Rédiger le texte source dans `src/content/articles/NNN.md`. Récupérer les textes originaux et les visuels, avec leurs droits et crédits. Ne pas publier de contenu manquant ou inventé.
2. Vérifier les faits, les liens, les noms, la date et les crédits, puis obtenir la validation éditoriale explicite de la personne responsable. Préparer également le texte LinkedIn et le visuel validés.
3. Ajouter les métadonnées et l'entrée correspondante dans `src/data.js`. Ajouter une date réelle de publication et l'article au flux RSS dans `src/pages/rss.xml.js` une fois validé. Actuellement le flux est volontairement vide : aucune édition n'est marquée validée.
4. Tester localement et relire la page. Fusionner sur `main` au moment convenu ; attendre la réussite de GitHub Actions et contrôler la page publique.
5. Publier ou programmer le post LinkedIn validé au même moment, en incluant l'URL de l'article. Vérifier les deux publications. Le déploiement du site est automatique après fusion, mais la simultanéité exacte n'est pas garantie : le build peut prendre quelques minutes ou échouer.

LinkedIn n'est pas connecté à ce projet. Aucune publication LinkedIn automatique n'est configurée. Une automatisation ultérieure nécessite une intégration autorisée par LinkedIn, les permissions et accès adaptés au compte ou à la page, ainsi qu'une validation éditoriale ; ne pas supposer que les API ou permissions sont disponibles. À défaut, utiliser la publication ou programmation native de LinkedIn. Ne jamais stocker de jeton dans le dépôt.
