# Mittel’art 2027

Site de la 15e exposition de peintures et sculptures de Mittelhausbergen, les 6 et 7 mars 2027.
Site statique : aucun serveur ni étape de construction, il suffit de déposer les fichiers.

- `index.html` : contenu de la page
- `styles.css` : styles (base du site 2026, palette du tableau 2027, mode sombre)
- `script.js` : menu, compte à rebours, cartes, recherche, livre d’or
- `images/` : tableau, affiche, invitation, partenaires, éditions passées
- `fonts/` : polices Playfair Display et Outfit
- `mittelart-2027.ics` : fichier d’agenda

## Modifier

- **Lien d’un artiste** : dans sa carte (`artiste-item`), ajouter un `<a class="artiste-link">` dans le bloc `artiste-contact`.
- **Photo d’œuvre** : ajouter `<img src="images/oeuvres/nom.jpg" alt="…">` à l’intérieur de son bloc `artiste-avatar`.
- **Hébergement** : Netlify (adresse principale) et GitHub Pages (copie), depuis la branche `main`. Chaque envoi sur `main` met les deux à jour.
- **Adresse du site** : remplacer `https://mittelart-2027.netlify.app/` partout dans `index.html`. Les liens de partage suivent automatiquement.

## Tableau de l’affiche

La visite guidée se règle dans `script.js`, liste `visite` : position du détail (`x`, `y`), largeur montrée (`z`), titre et texte. La position des lampes de l’accueil est dans la liste `lampes`. Images : `tableau.webp`, `tableau-petit.webp` et `tableau-detail.webp` (grand format, chargé à l’ouverture).

## Mur d’œuvres

La section reste cachée tant que `oeuvres.json` est vide. Une ligne par œuvre ; le nom doit être écrit exactement comme sur la carte de l’artiste :

```json
[
  {"artiste": "Nom Prénom", "titre": "Titre", "technique": "Huile sur toile", "dimensions": "60 × 80 cm", "annee": "2026", "image": "images/oeuvres/fichier.webp", "largeur": 1600, "hauteur": 1200}
]
```

Avec un seul artiste, les œuvres forment un mur. Dès le deuxième, la page passe toute seule en salles : une par artiste, adresse `#salle-prenom-nom`. Ajouter `"provisoire": true` tant que le titre n’est pas confirmé, et `"description"` pour les personnes malvoyantes.

La première œuvre d’un artiste remplace aussi ses initiales sur sa carte et sert de fond au verso.

## Artistes à l’honneur

Liste `HONNEUR` dans `script.js` : une ligne par semaine à partir de `HONNEUR_DEBUT`, changement automatique le lundi, encart masqué après la dernière. Les noms doivent être écrits comme sur les cartes. Le lien `#artiste-prenom-nom` ouvre directement une carte.

## Mot d’un artiste

Sous sa spécialité, au verso de sa carte : `<p class="artiste-mot">« Une phrase sur son travail »</p>` (90 signes au plus).

## Livre d’or

Le formulaire utilise un petit service PHP hébergé à part, à l’adresse indiquée par `LIVRE_OR` dans `script.js`. Chaque message est validé par e-mail avant d’apparaître. Si le service ne répond pas, le formulaire prépare un e-mail à la place.

## Tableaux servant de décor

Vernissage, livre d’or : images de fond dans `styles.css` (bloc « Une œuvre différente à chaque étape de la page »). Encart « À l’honneur » : `HONNEUR_IMAGES` dans `script.js`. Ailleurs, le décor reste le tableau de l’affiche.

## Photos déposées par les artistes

Service PHP à part, `https://lhusser.fr/mittelart-photos/` : chaque artiste a un lien personnel, Henri valide, puis le site lit `oeuvres.php` à chaque visite et ajoute ces photos à celles de `oeuvres.json`. Si le service ne répond pas, seules les œuvres de `oeuvres.json` s’affichent.
