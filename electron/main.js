// Fonte — coquille de bureau (Electron). Charge exactement le même
// index.html/catalog.js que la version Capacitor/PWA (dossier www/) : le
// moteur de séances, la bibliothèque, l'historique etc. sont strictement
// identiques, seule l'enveloppe change. L'app tourne entièrement hors-ligne
// (fichiers locaux + stockage IndexedDB local, voir LocalDb dans index.html)
// — aucun service, aucun compte, aucun coût.
const { app, BrowserWindow } = require("electron");
const path = require("path");
const { initAutoUpdate } = require("./updater");

let mainWindow = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 860,
    minWidth: 380,
    minHeight: 600,
    title: "Fonte Ops",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "www", "index.html"));
  mainWindow = win;
  win.on("closed", () => {
    if (mainWindow === win) mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  // Mise à jour en place : jamais besoin de désinstaller puis réinstaller
  // (voir updater.js pour le détail selon la plateforme).
  initAutoUpdate(() => mainWindow);
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
