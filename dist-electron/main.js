import { ipcMain, app, BrowserWindow, nativeImage, Tray, Menu } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
createRequire(import.meta.url);
const __dirname$1 = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname$1, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
let win;
let tray;
let isQuiting = false;
function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 540,
    minWidth: 380,
    minHeight: 480,
    maxWidth: 500,
    maxHeight: 650,
    resizable: true,
    title: "电子木鱼",
    icon: path.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      preload: path.join(__dirname$1, "preload.mjs")
    },
    // 窗口样式 - 使用标准窗口框架避免偏移
    titleBarStyle: "default",
    transparent: false,
    frame: true,
    backgroundColor: "#f8f6f3",
    // 窗口居中显示
    center: true,
    // 禁止调整大小时出现偏移
    useContentSize: true
  });
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, "index.html"));
  }
  createTray();
  win.on("close", (event) => {
    if (!isQuiting) {
      event.preventDefault();
      win == null ? void 0 : win.hide();
    }
  });
}
function createTray() {
  const iconPath = path.join(process.env.VITE_PUBLIC, "electron-vite.svg");
  let trayIcon;
  try {
    trayIcon = nativeImage.createFromPath(iconPath);
  } catch {
    trayIcon = nativeImage.createEmpty();
  }
  tray = new Tray(trayIcon);
  tray.setToolTip("电子木鱼");
  const contextMenu = Menu.buildFromTemplate([
    {
      label: "显示",
      click: () => {
        win == null ? void 0 : win.show();
        win == null ? void 0 : win.focus();
      }
    },
    {
      label: "退出",
      click: () => {
        isQuiting = true;
        app.quit();
      }
    }
  ]);
  tray.setContextMenu(contextMenu);
  tray.on("click", () => {
    if (win == null ? void 0 : win.isVisible()) {
      win.hide();
    } else {
      win == null ? void 0 : win.show();
      win == null ? void 0 : win.focus();
    }
  });
}
ipcMain.on("set-always-on-top", (_, value) => {
  win == null ? void 0 : win.setAlwaysOnTop(value);
});
ipcMain.on("minimize-to-tray", () => {
  win == null ? void 0 : win.hide();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  } else {
    win == null ? void 0 : win.show();
  }
});
app.whenReady().then(createWindow);
export {
  MAIN_DIST,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
