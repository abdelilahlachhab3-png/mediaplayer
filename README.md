# 🎵 MediaPlayer

Lecteur **audio et vidéo** pour **PC et téléphone** (Android et iPhone), avec **téléchargement pour l'écoute hors-ligne**.
C'est une application web installable (PWA) : on l'ouvre dans le navigateur, puis on peut l'installer comme une vraie application.

## Lancer l'application

Il faut [Node.js](https://nodejs.org) 18 ou plus récent. Aucune autre installation n'est nécessaire.

```bash
npm start
```

Le terminal affiche deux adresses :

- **Sur le PC** : `http://localhost:8080`
- **Sur le téléphone** : `http://192.168.x.x:8080`. Le téléphone doit être sur le **même Wi-Fi** que le PC.

### Installer comme une application
- **PC (Chrome / Edge)** : bouton **Installer** dans l'application, ou l'icône ⊕ dans la barre d'adresse.
- **Android (Chrome)** : menu ⋮ → **Ajouter à l'écran d'accueil**.
- **iPhone (Safari)** : bouton Partager → **Sur l'écran d'accueil**.

> Le mode hors-ligne complet et le bouton « Installer » demandent une connexion sécurisée (HTTPS ou `localhost`).
> Sur le téléphone en `http://192.168…`, la lecture et les téléchargements marchent, mais l'application ne s'ouvre pas sans le serveur.
> Pour une installation complète sur téléphone, mettez le dossier `public/` sur un hébergeur HTTPS gratuit
> (GitHub Pages, Netlify, Vercel…).

## Mettre en ligne avec GitHub Pages (pour installer sur téléphone)

Le contenu de `public/` est publié sur la branche `gh-pages`, que GitHub Pages sert en HTTPS.

**Première fois** (crée le dépôt, publie et active Pages) :
```bash
git add -A && git commit -m "MediaPlayer"
gh repo create mediaplayer --public --source . --push
npm run deploy
gh api -X POST repos/{owner}/mediaplayer/pages -f "source[branch]=gh-pages" -f "source[path]=/"
```
L'adresse est `https://<votre-compte>.github.io/mediaplayer/` (comptez 1 à 2 minutes à la première publication).

**Mises à jour** : modifiez les fichiers, puis
```bash
git add -A && git commit -m "Mise à jour" && git push && npm run deploy
```
L'application ouverte détecte la nouvelle version (à l'ouverture, au retour sur l'application et toutes les 30 min)
et affiche un bandeau **« Mettre à jour »** ; Paramètres ⚙ → « Rechercher une mise à jour » vérifie à la demande.
Pensez à changer `CACHE = 'mediaplayer-vN'` dans `public/sw.js`, et `APP_VERSION` dans `public/app.js`, à chaque mise à jour.

**Installer sur Android** : ouvrir l'adresse dans Chrome → menu ⋮ → **Installer l'application**.

En ligne, le relais `/proxy` du serveur n'existe pas : le Coran (mp3quran.net) et les sites qui autorisent
le téléchargement direct fonctionnent, les autres demandent la version locale (`npm start`).

## Application Android (Google Play)

L'application Android est une **TWA** (Trusted Web Activity) générée avec [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) :
elle ouvre le site publié en plein écran, donc chaque mise à jour du site met aussi à jour l'application.

| Fichier | Rôle |
|---|---|
| `android/twa-manifest.json` | Réglages Android (identifiant `io.github.abdelilahlachhab3.mediaplayer`, nom, couleurs, version) |
| `android/upload.keystore` + `CLE-SIGNATURE-A-SAUVEGARDER.txt` | Clé de signature et mot de passe — **non publiés** (`.gitignore`), à sauvegarder |
| `android/app-release-bundle.aab` | Fichier à envoyer dans la Play Console |
| `android/app-release-signed.apk` | Pour tester directement sur un téléphone |
| `site-racine/` | Contenu du dépôt `<compte>.github.io` : `/.well-known/assetlinks.json` relie l'application au site |
| `play-store/` | Icône, bannière, captures (FR/EN/AR) et textes de la fiche (`FICHE-PLAY-STORE.md`) |
| `public/confidentialite.html` | Politique de confidentialité (lien demandé par Google) |

**Reconstruire** (outils installés dans `%USERPROFILE%\.bubblewrap` : JDK 17, SDK Android, Bubblewrap) :
```powershell
cd android
$env:BUBBLEWRAP_KEYSTORE_PASSWORD = "<mot de passe>"; $env:BUBBLEWRAP_KEY_PASSWORD = "<mot de passe>"
$env:Path = "$PWD;$env:Path"
node "$env:USERPROFILE\.bubblewrap\cli\node_modules\@bubblewrap\cli\bin\bubblewrap.js" build --skipPwaValidation
```

⚠️ Ne pas lancer `bubblewrap update` : il régénère `app/build.gradle` et `AndroidManifest.xml` et efface deux correctifs indispensables (sinon l'appli se ferme au lancement) :
- `proguardFiles ... 'proguard-rules.pro'` dans `app/build.gradle` + le fichier `app/proguard-rules.pro` ;
- la déclaration de `com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity` (`enabled="false"`) dans `AndroidManifest.xml`.

Pour changer de version, modifier à la main `versionCode` / `versionName` dans `app/build.gradle`.
Avant chaque nouvel envoi au Play Store, augmentez `appVersionCode` (et `appVersionName`) dans `twa-manifest.json`.

## Fonctionnalités

| | |
|---|---|
| ▶️ **Lecture** | MP3, M4A, AAC, WAV, OGG, OPUS, FLAC, MP4, WebM, MOV… (selon le navigateur) |
| 📂 **Fichiers locaux** | Bouton « Ouvrir des fichiers » ou glisser-déposer. Les fichiers restent dans la bibliothèque. |
| 🔗 **Liens** | Lecture en streaming ou **téléchargement** d'un lien direct vers un fichier audio ou vidéo |
| ▶️ **YouTube** | « Ajouter un lien » avec un lien YouTube (watch, youtu.be, shorts…) : lecture dans le lecteur officiel intégré, avec nos commandes, le vrai titre et la miniature. Pas de téléchargement (interdit par YouTube) |
| ⬇️ **Hors-ligne** | Les médias téléchargés sont stockés dans l'appareil (IndexedDB) et se lisent sans Internet |
| 💾 **Enregistrer** | Copie le média dans le dossier Téléchargements de l'appareil |
| 📤 **Partager** | Envoie le fichier vers une autre application (téléphone) |
| 🎛️ **Contrôles** | Aléatoire, répétition (tout / un), vitesse 0.5×–2×, volume, plein écran, image dans l'image |
| 📱 **Écran verrouillé** | Commandes depuis l'écran verrouillé, le casque Bluetooth et les touches multimédia |
| 🔍 **Bibliothèque** | Recherche et filtres Tout / Audio / Vidéo / Hors-ligne / Playlists |
| ✏️ **Renommer** | Menu ⋮ d'un média → « Renommer » : titre et artiste / récitateur |
| 📜 **Playlists** | Créer, renommer, réordonner ; menu ⋮ d'un média → « Ajouter à une playlist » |
| ❤️ **Favoris** | Cœur à côté du titre en cours (touche `H`) ou menu ⋮ ; playlist « Favoris » en tête de l'onglet Playlists |
| ⚙️ **Paramètres** | Thème sombre / clair / automatique, reprise et enchaînement activables, raccourcis, version |
| 🗂️ **Sauvegarde** | Paramètres → exporter / importer playlists, favoris, noms, positions et réglages (fichier JSON) ; les médias venant d'Internet se retéléchargent |
| 🔄 **Mises à jour** | Bandeau « Nouvelle version — Mettre à jour » quand une version est publiée |
| ⏯️ **Reprise** | Les médias de 5 min ou plus reprennent là où ils s'étaient arrêtés |
| 🔁 **Répéter un passage (A-B)** | 1er clic sur A-B = début, 2e clic = fin ; ensuite menu : 3, 5, 7, 10 fois ou sans fin (mémorisation) |
| ⏪ **±10 s** | Boutons reculer / avancer de 10 secondes (touches `J` / `L` sur PC) |
| 💾 **Stockage** | « Gérer » en bas de la bibliothèque : place prise par playlist, « Libérer » garde les médias en écoute en ligne |
| 🌙 **Minuteur de veille** | Arrêt après 5 à 90 min ou à la fin du média, avec baisse progressive du volume |
| 📖 **Coran (mp3quran.net)** | Chercher un récitateur ou coller le lien de sa page, choisir les sourates, tout télécharger |
| ↗️ **Partage Android** | Après installation, « Partager un lien → MediaPlayer » ouvre directement le lien |

### Raccourcis clavier (PC)
`Espace` lecture/pause · `←` `→` reculer/avancer de 5 s · `J` `L` reculer/avancer de 10 s · `↑` `↓` volume · `N` suivant · `P` précédent · `M` muet · `F` plein écran · `S` aléatoire · `R` répéter · `A` passage A-B · `H` favori · `?` paramètres et liste des raccourcis

## Comment fonctionne le téléchargement
1. L'application essaie d'abord de télécharger le fichier directement depuis le navigateur.
2. Si le site source le bloque (CORS), elle passe par le petit serveur (`/proxy`), qui télécharge le fichier à sa place.

Les téléchargements se font 2 par 2 ; les autres attendent leur tour (bouton « Tout annuler »).

### Coran depuis mp3quran.net
Bouton **Coran** → tapez le nom du récitateur (arabe ou lettres latines) ou collez le lien de sa page
(ex. `https://www.mp3quran.net/ar/mstfa-ghrby-wrsh`) → cochez les sourates → **Télécharger**.
L'application utilise l'API publique `https://mp3quran.net/api/v3`. Une playlist au nom du récitateur est créée
dans l'ordre des sourates. On peut l'écouter tout de suite en ligne, et chaque sourate passe « hors-ligne » une fois téléchargée.
Cela marche aussi sur téléphone sans le serveur, car mp3quran.net autorise le téléchargement direct.

⚠️ Seuls les **liens directs vers un fichier** (se terminant souvent par `.mp3`, `.mp4`…) sont pris en charge.
Les pages de plateformes de streaming (YouTube, Spotify…) ne sont pas des fichiers : leurs conditions d'utilisation interdisent généralement le téléchargement.
Téléchargez uniquement des contenus que vous avez le droit d'utiliser.

## Structure

```
server.js              serveur (fichiers + relais de téléchargement), sans dépendance
public/index.html      interface
public/style.css       styles adaptés au PC et au téléphone
public/app.js          lecteur, bibliothèque, téléchargements
public/sw.js           service worker (mode hors-ligne)
public/manifest.webmanifest
scripts/make-icons.js  génère les icônes PNG (npm run icons)
```

Pour changer le port : `PORT=3000 npm start` (PowerShell : `$env:PORT=3000; npm start`).
