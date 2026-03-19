import { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage } from 'electron'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// ├─┬ dist-electron
// │ ├── main.js
// │ └── preload.mjs
//
process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null
let tray: Tray | null
let isQuiting = false

function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 540,
    minWidth: 380,
    minHeight: 480,
    maxWidth: 500,
    maxHeight: 650,
    resizable: true,
    title: '电子木鱼',
    icon: path.join(process.env.VITE_PUBLIC, 'electron-vite.svg'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
    },
    // 窗口样式 - 使用标准窗口框架避免偏移
    titleBarStyle: 'default',
    transparent: false,
    frame: true,
    backgroundColor: '#f8f6f3',
    // 窗口居中显示
    center: true,
    // 禁止调整大小时出现偏移
    useContentSize: true,
  })

  // Test active push message to Renderer-process.
  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', (new Date).toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }

  // 创建系统托盘
  createTray()

  // 窗口关闭时最小化到托盘而不是退出
  win.on('close', (event) => {
    if (!isQuiting) {
      event.preventDefault()
      win?.hide()
    }
  })
}

function createTray() {
  // 创建一个简单的图标（使用系统默认图标或自定义图标）
  const iconPath = path.join(process.env.VITE_PUBLIC, 'electron-vite.svg')
  let trayIcon
  
  try {
    trayIcon = nativeImage.createFromPath(iconPath)
  } catch {
    // 如果图标加载失败，创建一个空白的图标
    trayIcon = nativeImage.createEmpty()
  }

  tray = new Tray(trayIcon)
  tray.setToolTip('电子木鱼')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示',
      click: () => {
        win?.show()
        win?.focus()
      }
    },
    {
      label: '退出',
      click: () => {
        isQuiting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  // 点击托盘图标显示窗口
  tray.on('click', () => {
    if (win?.isVisible()) {
      win.hide()
    } else {
      win?.show()
      win?.focus()
    }
  })
}

// IPC 处理
// 设置窗口置顶
ipcMain.on('set-always-on-top', (_, value: boolean) => {
  win?.setAlwaysOnTop(value)
})

// 最小化到托盘
ipcMain.on('minimize-to-tray', () => {
  win?.hide()
})

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  } else {
    win?.show()
  }
})

app.whenReady().then(createWindow)
