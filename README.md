# Nova Studio — site vitrine (phase 1 : site de test)

Site vitrine d'une page, **responsive**, en HTML / CSS / JavaScript pur (aucune installation requise).

**Démo en ligne :** _colle ici ton lien GitHub Pages une fois le site publié_

## Fonctionnalités
- Design minimaliste : noir et blanc, angles droits, un seul accent vert
- Barre de navigation d'un ton légèrement différent du fond
- Menu mobile plein écran avec fond flouté
- Thème clair / sombre (mémorisé dans le navigateur)
- Effets discrets : entrée du titre, bandeau défilant, apparition au défilement, barre de progression
- Boutons WhatsApp, GitHub et LinkedIn aux couleurs de leurs marques
- Formulaire de contact qui ouvre WhatsApp avec le message pré-rempli
- Animations désactivées si le téléphone est réglé sur « réduire les animations »

## Structure
```
index.html   → contenu de la page
style.css    → design, thèmes et responsive
script.js    → menu, thème, effets, formulaire
```

## Personnaliser
1. **Nom du studio** : cherche « Nova Studio » dans `index.html` (titre, logo en haut, pied de page)
2. **Numéro WhatsApp** : à changer à **trois endroits**
   - `NUMBER` en haut de `script.js`
   - les deux liens `https://wa.me/237600000000` dans `index.html`
   Format international, sans `+` ni espaces (ex. `237600000000`)
3. **Email** : `contact@exemple.com` dans la section Contact de `index.html`
4. **GitHub et LinkedIn** : remplace `https://github.com/` et `https://www.linkedin.com/` par tes liens de profil
5. **Tarifs, délais et projets** : sections Services et Réalisations de `index.html` (ce sont des exemples)
6. **Couleurs** : variables au début de `style.css` (`--accent` pour le vert, `--bar` pour la barre de navigation)

## Tester en local
Double-clique sur `index.html` : il s'ouvre dans ton navigateur.

## Mettre en ligne avec GitHub Pages
1. Crée un dépôt **public** sur GitHub (ex. `site-test`)
2. Envoie les fichiers :
   ```bash
   git init
   git add .
   git commit -m "Ajout du site vitrine"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/site-test.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment**
   - Source : *Deploy from a branch*
   - Branch : `main` / dossier `/ (root)` → **Save**
4. Après 1 à 2 minutes, le site est disponible sur :
   `https://TON-PSEUDO.github.io/site-test/`

## Licence
Projet d'apprentissage.
