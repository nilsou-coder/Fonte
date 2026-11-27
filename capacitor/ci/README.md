# ci/debug.keystore

Clé de signature **debug** fixe, utilisée uniquement pour signer les APK de
test produits automatiquement par `.github/workflows/android.yml`.

Pourquoi elle est committée ici (volontairement) :

- Sans elle, chaque exécution du workflow sur une machine GitHub Actions
  neuve génère une clé de débogage **aléatoire** différente (comportement
  par défaut du plugin Android Gradle quand `~/.android/debug.keystore`
  n'existe pas).
- Deux APK signés avec des clés différentes ne peuvent pas être installés
  "par-dessus" l'un l'autre : Android impose une désinstallation complète
  avant d'installer le nouveau, ce qui efface toutes les données locales de
  l'app (historique, profils, calibrations — stockées en IndexedDB).
- En committant une clé fixe et en la copiant vers `~/.android/debug.keystore`
  avant la compilation (voir le workflow), tous les APK produits par ce
  workflow sont signés **à l'identique** d'un build à l'autre : une mise à
  jour s'installe désormais par-dessus l'ancienne en conservant les données.

Alias / mot de passe : les valeurs standards du débogage Android
(`androiddebugkey` / `android`) — ce ne sont **pas des secrets** (ce sont les
valeurs par défaut documentées d'Android lui-même), et ceci reste un APK de
**test/débogage**, jamais destiné à une publication signée "release" (Play
Store ou autre). Rien d'autre n'utilise cette clé.

Si ce fichier est un jour perdu ou régénéré, les APK suivants ne pourront
plus s'installer par-dessus ceux signés avec l'ancienne clé : il faudra à
nouveau désinstaller une fois (voir le bouton "Sauvegarde / Restauration"
dans l'onglet Profil de l'app pour ne pas perdre l'historique à cette
occasion).
