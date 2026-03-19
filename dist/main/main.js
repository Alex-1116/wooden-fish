"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// electron/main.ts
var import_electron = require("electron");
var import_path = __toESM(require("path"));
var isDev = process.env.NODE_ENV === "development";
var isQuitting = false;
var mainWindow = null;
var tray = null;
var isAlwaysOnTop = false;
function createWindow() {
  mainWindow = new import_electron.BrowserWindow({
    width: 400,
    height: 500,
    resizable: false,
    frame: false,
    transparent: true,
    alwaysOnTop: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: import_path.default.join(__dirname, "preload.js")
    }
  });
  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(import_path.default.join(__dirname, "../renderer/index.html"));
  }
  mainWindow.on("close", (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow?.hide();
    }
  });
  createTray();
  registerGlobalShortcut();
}
function createTray() {
  const iconPath = isDev ? import_path.default.join(process.cwd(), "public/icon.png") : import_path.default.join(__dirname, "../renderer/icon.png");
  const icon = import_electron.nativeImage.createFromPath(iconPath);
  const resizedIcon = icon.resize({ width: 16, height: 16 });
  tray = new import_electron.Tray(resizedIcon);
  const contextMenu = import_electron.Menu.buildFromTemplate([
    {
      label: "\u663E\u793A\u7A97\u53E3",
      click: () => {
        mainWindow?.show();
        mainWindow?.focus();
      }
    },
    {
      label: "\u7F6E\u9876",
      type: "checkbox",
      checked: isAlwaysOnTop,
      click: (menuItem) => {
        isAlwaysOnTop = menuItem.checked;
        mainWindow?.setAlwaysOnTop(isAlwaysOnTop);
        mainWindow?.webContents.send("always-on-top-changed", isAlwaysOnTop);
      }
    },
    { type: "separator" },
    {
      label: "\u9000\u51FA",
      click: () => {
        isQuitting = true;
        import_electron.app.quit();
      }
    }
  ]);
  tray.setToolTip("\u6728\u9C7C");
  tray.setContextMenu(contextMenu);
  tray.on("double-click", () => {
    mainWindow?.show();
    mainWindow?.focus();
  });
}
function registerGlobalShortcut() {
  import_electron.globalShortcut.register("Space", () => {
    mainWindow?.webContents.send("knock-wooden-fish");
  });
}
import_electron.app.whenReady().then(() => {
  createWindow();
});
import_electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    import_electron.app.quit();
  }
});
import_electron.app.on("activate", () => {
  if (import_electron.BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
import_electron.app.on("before-quit", () => {
  isQuitting = true;
  import_electron.globalShortcut.unregisterAll();
});
import_electron.ipcMain.on("set-always-on-top", (_event, value) => {
  isAlwaysOnTop = value;
  mainWindow?.setAlwaysOnTop(value);
});
import_electron.ipcMain.on("minimize-window", () => {
  mainWindow?.hide();
});
import_electron.ipcMain.on("close-window", () => {
  isQuitting = true;
  import_electron.app.quit();
});
