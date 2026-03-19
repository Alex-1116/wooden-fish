"use strict";

// electron/preload.ts
var import_electron = require("electron");
import_electron.contextBridge.exposeInMainWorld("electronAPI", {
  setAlwaysOnTop: (value) => import_electron.ipcRenderer.send("set-always-on-top", value),
  minimizeWindow: () => import_electron.ipcRenderer.send("minimize-window"),
  closeWindow: () => import_electron.ipcRenderer.send("close-window"),
  onAlwaysOnTopChanged: (callback) => {
    import_electron.ipcRenderer.on("always-on-top-changed", (_event, value) => callback(value));
  },
  onKnockWoodenFish: (callback) => {
    import_electron.ipcRenderer.on("knock-wooden-fish", () => callback());
  }
});
