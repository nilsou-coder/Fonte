# Fonte — versions Android et PC

Ce dépôt empaquette la même application (`index.html` + `catalog.js` — le moteur de séances kettlebell, la bibliothèque, l'historique, etc.) pour l'installer en dehors de Claude :

- `capacitor/` — projet Android (Capacitor). Compile en `.apk` via GitHub Actions.
- `electron/` — projet PC (Electron). Compile en installeur Windows (`.exe`), macOS (`.dmg`) et Linux (`.AppImage`) via GitHub Actions.
- `.github/workflows/` — les deux usines de build automatiques, gratuites, hébergées par GitHub.

Le stockage (profils, séances, calibrations) se fait entièrement en local sur l'appareil (IndexedDB), sans aucun service tiers ni compte à créer — voir le commentaire `LocalDb` dans `index.html`.

## Comment récupérer les fichiers installables

1. Pousser ce dépôt sur GitHub (branche `main`).
2. Aller dans l'onglet **Actions** du dépôt : deux workflows se déclenchent automatiquement ("Build Android APK" et "Build Desktop Installers"), ou lancer manuellement avec le bouton "Run workflow".
3. Une fois le workflow terminé (quelques minutes), ouvrir son résumé ("Summary") : les fichiers construits apparaissent en bas, sous **Artifacts** — à télécharger.

## Installer sur Android

Télécharger `fonte-android-debug-apk` (contient le `.apk`), le transférer sur le téléphone, puis l'ouvrir pour l'installer. Android demandera d'autoriser "Installer des applications inconnues" pour l'app utilisée pour ouvrir le fichier (Fichiers, navigateur…) — à autoriser une seule fois.

## Installer sur PC

- **Windows** : télécharger le `.exe`, le lancer. Windows affichera probablement "Windows a protégé votre ordinateur" (SmartScreen, parce que l'app n'est pas signée par un éditeur payant) → cliquer sur **Informations complémentaires** puis **Exécuter quand même**.
- **macOS** : télécharger le `.dmg`, l'ouvrir, glisser l'app dans Applications. macOS refusera probablement l'ouverture au premier lancement ("ne peut pas être ouverte car elle provient d'un développeur non identifié") → clic droit sur l'app → **Ouvrir**, puis confirmer.
- **Linux** : télécharger le `.AppImage`, le rendre exécutable (`chmod +x`), puis le lancer directement.

Ces avertissements viennent uniquement de l'absence d'un certificat de signature payant (Apple/Microsoft) — ils n'indiquent aucun problème avec l'app elle-même, c'est le prix normal de rester sur une solution 100% gratuite.

## Mettre à jour l'app plus tard

Remplacer `index.html`/`catalog.js` dans `capacitor/www/` ET `electron/www/` (les deux copies doivent rester identiques), committer, pousser : les deux usines de build se relancent automatiquement.
