import { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage, globalShortcut } from 'electron'
import path from 'path'

const isDev = process.env.NODE_ENV === 'development'

let isQuitting = false
let mainWindow: BrowserWindow | null = null
let tray: Tray | null = null
let isAlwaysOnTop = false

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 500,
    resizable: false,
    frame: false,
    transparent: true,
    alwaysOnTop: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      mainWindow?.hide()
    }
  })

  createTray()
  registerGlobalShortcut()
}

function createTray() {
  const iconPath = isDev 
    ? path.join(process.cwd(), 'public/icon.png')
    : path.join(__dirname, '../renderer/icon.png')
  
  const icon = nativeImage.createFromPath(iconPath)
  const resizedIcon = icon.resize({ width: 16, height: 16 })
  tray = new Tray(resizedIcon)

  const contextMenu = Menu.buildFromTemplate([
    { 
      label: '显示窗口', 
      click: () => {
        mainWindow?.show()
        mainWindow?.focus()
      }
    },
    { 
      label: '置顶', 
      type: 'checkbox',
      checked: isAlwaysOnTop,
      click: (menuItem) => {
        isAlwaysOnTop = menuItem.checked
        mainWindow?.setAlwaysOnTop(isAlwaysOnTop)
        mainWindow?.webContents.send('always-on-top-changed', isAlwaysOnTop)
      }
    },
    { type: 'separator' },
    { 
      label: '退出', 
      click: () => {
        isQuitting = true
        app.quit()
      }
    }
  ])

  tray.setToolTip('木鱼')
  tray.setContextMenu(contextMenu)

  tray.on('double-click', () => {
    mainWindow?.show()
    mainWindow?.focus()
  })
}

function registerGlobalShortcut() {
  globalShortcut.register('Space', () => {
    mainWindow?.webContents.send('knock-wooden-fish')
  })
}

app.whenReady().then(() => {
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.on('before-quit', () => {
  isQuitting = true
  globalShortcut.unregisterAll()
})

ipcMain.on('set-always-on-top', (_event, value: boolean) => {
  isAlwaysOnTop = value
  mainWindow?.setAlwaysOnTop(value)
})

ipcMain.on('minimize-window', () => {
  mainWindow?.hide()
})

ipcMain.on('close-window', () => {
  isQuitting = true
  app.quit()
})
