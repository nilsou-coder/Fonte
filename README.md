# Fonte Ops

Fonte Ops est une application de préparation physique et de progression, pour la préparation à une échéance (stage, sélection, objectif) ou l'entraînement au long cours.

## Structure
- `www/` : source web commune, catalogue et mode hors ligne (PWA).
- `capacitor/` : enveloppe Android Capacitor.
- `electron/` : enveloppe desktop Electron.
- `tests/` : vérifications smoke du générateur de planning et des éléments de base.

## Fonctions Ops
- Modes Préparation / Progression, objectif et échéance.
- Planning hebdomadaire selon la fréquence sélectionnée (2 à 6 séances).
- Actions de préparation d'une séance depuis un créneau (AMRAP, intervalle ou complexe) avec le moteur Fonte.
- Marquage des créneaux terminés, sauvegardé par semaine.
- Check-in READY / BUILD / RECOVER et notes de sommeil/fatigue.
- Evaluations de référence et notes.
- Export/import JSON des paramètres Ops, des semaines et des documents IndexedDB (profils, historique, calibrations) via sauvegarde complète.
- Arsenal, moteur de séance, catalogue, calibrations et historique existants préservés.
- PWA avec cache hors-ligne des fichiers statiques.

## Tests
Depuis le dossier `capacitor/` : `npm test` (test smoke Node, sans dépendances).

## Android
Depuis `capacitor/` :
1. `npm install`
2. `npx cap add android` si la plateforme n'est pas présente
3. `npx cap sync android`
4. `cd android && ./gradlew assembleDebug`

Le workflow GitHub Actions `.github/workflows/android.yml` réalise automatiquement ces étapes et publie l'APK en artefact. Il peut être déclenché manuellement ou par push sur `main`.

## Desktop
Depuis `electron/`, `npm install`, puis `npx electron-builder --win nsis`, `--mac dmg` ou `--linux AppImage`. Le workflow desktop GitHub Actions construit les trois plateformes.

## Données
Les données locales restent sur l'appareil. L'export Ops sauvegarde le plan, le check-in, les évaluations et les marqueurs hebdomadaires. L’export complet v3 inclut également les documents IndexedDB du moteur, profils, historique et calibrations.
