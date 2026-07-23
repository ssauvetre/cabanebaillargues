# Guide d'installation — Dashboard La Cabane

Ce package remplace votre méthode actuelle (glisser une archive ZIP sur Netlify).
Une fois installé, vous ne referez **plus jamais** cette manipulation : vous modifierez
le contenu depuis un tableau de bord, et le site se mettra à jour tout seul en moins d'une minute.

Comment ça marche : le site est maintenant relié à un dépôt GitHub. Netlify surveille ce
dépôt et republie automatiquement le site à chaque modification. Le dashboard admin
(page `/admin`) modifie directement les fichiers de contenu sur GitHub — ce qui déclenche
la republication.

## Étape 1 — Créer un dépôt GitHub

1. Créez un compte gratuit sur https://github.com si vous n'en avez pas.
2. Cliquez sur "New repository". Nom au choix (ex. `la-cabane-site`). Laissez-le en **privé**
   si vous préférez (ça fonctionne aussi bien).
3. Uploadez tout le contenu de ce dossier dans le dépôt : sur la page du repo vide, cliquez
   "uploading an existing file", puis glissez-y tous les fichiers et dossiers
   (`index.html`, `en.html`, `de.html`, `assets/`, `content/`, `admin/`, `netlify.toml`).
4. Validez ("Commit changes").

## Étape 2 — Relier VOTRE SITE EXISTANT à ce dépôt

Important : votre site `https://cabanebaillargues.netlify.app` existe déjà et utilise des
URLs "propres" (`/en`, `/de` au lieu de `en.html`). Pour ne pas perdre cette adresse ni ce
réglage, on ne crée **pas** un nouveau site — on relie le site existant au dépôt GitHub :

1. Sur https://app.netlify.com, ouvrez votre site **cabanebaillargues**.
2. Allez dans "Site configuration" (ou "Site settings") → "Build & deploy" →
   "Continuous deployment".
3. Cliquez sur "Link repository" (ou "Link site to Git").
4. Choisissez GitHub, autorisez l'accès, sélectionnez le dépôt `la-cabane-site`, branche `main`.
5. Laissez la commande de build vide et le répertoire de publication sur `.` (racine) —
   c'est déjà configuré par le fichier `netlify.toml` inclus.
6. Validez. Netlify va faire un premier déploiement depuis GitHub : votre site reste à la
   même adresse, mais est désormais mis à jour automatiquement à chaque modification du dépôt.

À partir de maintenant, oubliez "Netlify Drop" : vous ne l'utiliserez plus jamais pour ce site.

## Étape 3 — Créer un jeton GitHub (pour que le dashboard puisse écrire dans le dépôt)

1. Sur GitHub : cliquez sur votre avatar → Settings → tout en bas, "Developer settings".
2. "Personal access tokens" → "Fine-grained tokens" → "Generate new token".
3. Donnez-lui un nom (ex. "Dashboard La Cabane"), une expiration longue (1 an par exemple).
4. Dans "Repository access", choisissez "Only select repositories" et sélectionnez votre repo.
5. Dans "Permissions" → "Repository permissions" → **Contents** → mettez sur "Read and write".
6. Générez le token et **copiez-le immédiatement** (il ne sera plus jamais affiché).

⚠️ Ce jeton donne accès en écriture à ce dépôt uniquement. Ne le partagez pas, ne le collez
pas ailleurs que dans le dashboard admin.

## Étape 4 — Configurer le dashboard

1. Ouvrez `https://votre-site.netlify.app/admin/`
2. Renseignez :
   - Dépôt GitHub : `votre-utilisateur/la-cabane-site`
   - Branche : `main` (ou `master` selon votre dépôt)
   - Le jeton créé à l'étape 3
   - Un mot de passe de votre choix (protège l'accès au dashboard dans ce navigateur)
   - L'URL de votre site (optionnel, pour le lien "Voir le site")
3. Cliquez "Enregistrer la configuration".

C'est terminé. Vous pouvez maintenant modifier tous les textes du guide (243 champs, classés
par section : arrivée, wifi, restaurants, plages, activités...), cliquer sur "Enregistrer",
et le site se met à jour automatiquement.

## Bon à savoir

- **Sécurité** : le mot de passe du dashboard n'est vérifié que dans votre navigateur — il
  évite les manipulations accidentelles mais n'est pas une protection de niveau professionnel.
  Ne partagez pas le lien `/admin` publiquement. Le vrai verrou, c'est le jeton GitHub, qui
  reste stocké uniquement sur vos appareils.
- **Images** : ce dashboard modifie uniquement les textes. Pour changer les photos, il faudra
  me redemander ou les remplacer directement dans le dossier `assets/images` sur GitHub.
- **Traductions manquantes** : si vous ajoutez du contenu dans une langue et oubliez les
  deux autres, le site affichera simplement le texte d'origine pour ces langues.
- **Plusieurs guides Airbnb** : si vous voulez le même système pour vos deux autres annonces,
  dites-le moi — je peux générer un package identique pour chacune.
