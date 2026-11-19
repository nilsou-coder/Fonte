// Fonte — mise à jour en place de l'application de bureau.
// ---------------------------------------------------------------------------
// Objectif : permettre à une personne ayant déjà installé Fonte de passer à
// la version suivante sans avoir à désinstaller puis réinstaller.
//
// Deux chemins, parce que l'app n'est pas signée (ni certificat Windows ni
// certificat Apple Developer) :
//
//  - Windows / Linux : electron-updater sait appliquer une mise à jour NSIS /
//    AppImage même sans signature de code (Windows ne bloque pas une mise à
//    jour de ce type comme macOS le fait). Flux standard : vérifier, télé-
//    charger en tâche de fond, proposer un redémarrage.
//
//  - macOS : le mécanisme intégré d'electron-updater pour Mac (Squirrel.Mac)
//    exige que l'ancienne et la nouvelle version portent la MÊME signature
//    de code pour valider la mise à jour — une app non signée n'y a pas
//    droit de façon fiable. Plutôt que de promettre une mise à jour
//    silencieuse qui échouerait une fois sur deux, ce fichier implémente un
//    remplacement manuel mais automatisé : vérifier la dernière version sur
//    GitHub Releases, proposer un bouton "Télécharger et installer", puis
//    monter le .dmg téléchargé et remplacer le bundle .app installé — sans
//    aucune étape de désinstallation ni de glisser-déposer dans le Finder
//    demandée à la personne.
//
// Limite transparente : ce chemin macOS n'a pas pu être testé de bout en
// bout dans cet environnement (pas de machine macOS disponible ici). La
// logique suit les API documentées d'Electron/Node (hdiutil, fs, app.relaunch)
// mais DOIT être vérifiée sur un vrai Mac avec une première "release" de test
// avant d'être considérée fiable en production.
// ---------------------------------------------------------------------------

const { app, dialog } = require("electron");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFile } = require("child_process");

const GITHUB_OWNER = "nilsou-coder";
const GITHUB_REPO = "Fonte";
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000; // toutes les 6 heures

function initAutoUpdate(getMainWindow) {
  if (process.platform === "win32" || process.platform === "linux") {
    initWindowsLinuxUpdate(getMainWindow);
  } else if (process.platform === "darwin") {
    const run = () => checkMacUpdate(getMainWindow()).catch((err) => {
      console.error("[auto-update-mac] erreur :", err);
    });
    // Premier contrôle après quelques secondes (laisser l'app finir de démarrer).
    setTimeout(run, 10_000);
    setInterval(run, CHECK_INTERVAL_MS);
  }
}

// ---------------------------------------------------------------------------
// Windows / Linux — electron-updater standard
// ---------------------------------------------------------------------------
function initWindowsLinuxUpdate(getMainWindow) {
  let autoUpdater;
  try {
    autoUpdater = require("electron-updater").autoUpdater;
  } catch (err) {
    console.error("[auto-update] electron-updater introuvable :", err);
    return;
  }

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("update-downloaded", (info) => {
    const win = getMainWindow();
    dialog
      .showMessageBox(win, {
        type: "info",
        buttons: ["Redémarrer maintenant", "Plus tard"],
        defaultId: 0,
        title: "Mise à jour disponible",
        message: `Fonte ${info.version} a été téléchargée.`,
        detail:
          "L'application va redémarrer pour appliquer la mise à jour. Vos données restent intactes.",
      })
      .then(({ response }) => {
        if (response === 0) autoUpdater.quitAndInstall();
      });
  });

  autoUpdater.on("error", (err) => {
    console.error("[auto-update]", err);
  });

  // Premier contrôle après le démarrage, puis périodiquement.
  setTimeout(() => autoUpdater.checkForUpdates().catch(() => {}), 10_000);
  setInterval(() => autoUpdater.checkForUpdates().catch(() => {}), CHECK_INTERVAL_MS);
}

// ---------------------------------------------------------------------------
// macOS — vérification + remplacement manuel du bundle .app
// ---------------------------------------------------------------------------
async function checkMacUpdate(win) {
  const release = await fetchJson(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`
  );
  const latestTag = String(release.tag_name || "").replace(/^v/, "");
  const current = app.getVersion();
  if (!latestTag || compareVersions(latestTag, current) <= 0) return;

  const dmgAsset = (release.assets || []).find((a) => a.name.endsWith(".dmg"));
  if (!dmgAsset) return; // rien à proposer si la release ne contient pas de .dmg

  const { response } = await dialog.showMessageBox(win, {
    type: "info",
    buttons: ["Télécharger et installer", "Plus tard"],
    defaultId: 0,
    title: "Mise à jour disponible",
    message: `Fonte ${latestTag} est disponible (version actuelle : ${current}).`,
    detail:
      "L'application se mettra à jour sans réinstallation manuelle. Vos données restent intactes.",
  });
  if (response !== 0) return;

  try {
    const newAppPath = await downloadAndMountDmg(dmgAsset.browser_download_url);
    await replaceInstalledApp(newAppPath);
    await dialog.showMessageBox(win, {
      type: "info",
      buttons: ["Redémarrer maintenant"],
      message: "Mise à jour installée.",
      detail: "Fonte va redémarrer pour utiliser la nouvelle version.",
    });
    relaunchApp();
  } catch (err) {
    console.error("[auto-update-mac] échec :", err);
    dialog.showMessageBox(win, {
      type: "error",
      buttons: ["OK"],
      title: "Mise à jour impossible",
      message: "La mise à jour automatique a échoué.",
      detail:
        "Vous pouvez télécharger et installer la nouvelle version manuellement depuis " +
        `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest\n\nDétail technique : ${err.message}`,
    });
  }
}

function compareVersions(a, b) {
  const pa = a.split(".").map((n) => parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "Fonte-App-Updater" } }, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          fetchJson(res.headers.location).then(resolve, reject);
          return;
        }
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (err) {
            reject(new Error("Réponse GitHub illisible : " + err.message));
          }
        });
      })
      .on("error", reject);
  });
}

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https
      .get(url, { headers: { "User-Agent": "Fonte-App-Updater" } }, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          fs.unlink(destPath, () => {});
          downloadFile(res.headers.location, destPath).then(resolve, reject);
          return;
        }
        res.pipe(file);
        file.on("finish", () => file.close(() => resolve()));
      })
      .on("error", (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
  });
}

function runCmd(cmd, args) {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(`${cmd} ${args.join(" ")} a échoué : ${stderr || err.message}`));
        return;
      }
      resolve(stdout);
    });
  });
}

// Télécharge le .dmg, le monte, et retourne le chemin du .app trouvé dedans.
// (Le point de montage reste monté : replaceInstalledApp() le démonte après copie.)
async function downloadAndMountDmg(dmgUrl) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "fonte-update-"));
  const dmgPath = path.join(tmpDir, "Fonte-update.dmg");
  const mountPoint = path.join(tmpDir, "mnt");
  fs.mkdirSync(mountPoint, { recursive: true });

  await downloadFile(dmgUrl, dmgPath);
  await runCmd("hdiutil", ["attach", dmgPath, "-nobrowse", "-mountpoint", mountPoint]);

  const entries = fs.readdirSync(mountPoint);
  const appName = entries.find((e) => e.endsWith(".app"));
  if (!appName) {
    await runCmd("hdiutil", ["detach", mountPoint]).catch(() => {});
    throw new Error("Aucune application .app trouvée dans l'image téléchargée.");
  }

  return { sourceApp: path.join(mountPoint, appName), mountPoint, appName, tmpDir };
}

async function replaceInstalledApp({ sourceApp, mountPoint, appName, tmpDir }) {
  const currentAppPath = getCurrentAppPath();
  const targetDir = path.dirname(currentAppPath);
  const backupApp = path.join(targetDir, `${appName}.old-${Date.now()}`);

  try {
    // L'app en cours d'exécution peut être renommée sans planter le
    // processus déjà lancé (le descripteur de fichier ouvert reste valide) :
    // c'est la technique standard utilisée par les mises à jour d'apps Mac.
    if (fs.existsSync(currentAppPath)) {
      fs.renameSync(currentAppPath, backupApp);
    }
    await runCmd("cp", ["-R", sourceApp, targetDir]);
    await runCmd("rm", ["-rf", backupApp]);
  } finally {
    await runCmd("hdiutil", ["detach", mountPoint]).catch(() => {});
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function getCurrentAppPath() {
  // app.getAppPath() renvoie .../Fonte.app/Contents/Resources/app.asar
  // (ou .../app selon le mode) : on remonte jusqu'au dossier .app.
  let p = app.getAppPath();
  while (p && path.dirname(p) !== p && !p.endsWith(".app")) {
    p = path.dirname(p);
  }
  if (!p.endsWith(".app")) {
    throw new Error("Impossible de localiser le bundle .app installé.");
  }
  return p;
}

function relaunchApp() {
  app.relaunch();
  app.exit(0);
}

module.exports = { initAutoUpdate };
