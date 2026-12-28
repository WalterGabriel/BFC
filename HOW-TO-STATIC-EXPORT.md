# Export statique

La version avec serveur Node.js est conservée dans la branche `ssr`, afin de
maintenir les deux variantes du projet.

Cette branche (`main`) produit une version sans serveur Node.js,
destinée à un hébergement Web classique, notamment OVH.

## Générer l'export

Définir l'origine publique du site avant le build afin que les URLs canoniques,
Open Graph, `robots.txt` et `sitemap.xml` utilisent le bon domaine :

```powershell
$env:PUBLIC_SITE_ORIGIN = "https://www.bfc-securite-privee.fr"
npm.cmd run build --prefix apps/web
```

La commande remplace automatiquement les URLs locales utilisées pendant le
pré-rendu par `PUBLIC_SITE_ORIGIN`. Le contenu à téléverser se trouve dans :

```text
dist/apps/web/client/
```

Il contient notamment :

- `index.html` ;
- les pages pré-générées dans `services/`, `mentions-legales/` et
  `politique-de-confidentialite/` ;
- `robots.txt` et `sitemap.xml` ;
- les images et fichiers JavaScript/CSS dans `assets/`.

Le dossier `dist/apps/web/server/` n'est pas nécessaire pour cette version.

## Publication sur GitHub Pages

La branche contient également le workflow
`.github/workflows/deploy-static-export.yml`. Après avoir poussé `main` sur
GitHub, activez `Settings > Pages > Source: GitHub Actions`. Chaque push sur
`main` construira puis publiera automatiquement `dist/apps/web/client/`.

Le workflow détecte automatiquement l'URL GitHub Pages et son éventuel chemin
de projet (`/BFC/`), afin d'adapter les liens, images et feuilles de style.
