import { app, BrowserWindow, ipcMain, Tray, Menu } from 'electron'
import path from 'path'

let isQuiting = false

let mainWindow: BrowserWindow | null = null
let tray: Tray | null = null
let isAlwaysOnTop = false

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    resizable: false,
    frame: true,
    titleBarStyle: 'default',
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.on('close', (e) => {
    if (!isQuiting) {
      e.preventDefault()
      mainWindow?.hide()
    }
    return false
  })

  createTray()
}

function createTray() {
  const iconPath = path.join(__dirname, '../public/icon.svg')
  tray = new Tray(iconPath)
  
  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      click: () => {
        mainWindow?.show()
      },
    },
    {
      label: '退出',
      click: () => {
        isQuiting = true
        app.quit()
      },
    },
  ])
  
  tray.setToolTip('木鱼')
  tray.setContextMenu(contextMenu)
  
  tray.on('click', () => {
    mainWindow?.show()
  })
}

app.whenReady().then(() => {
  createWindow()

  // 设置 Dock 图标
  if (process.platform === 'darwin') {
    app.dock.setIcon(path.join(__dirname, '../public/icon.svg'))
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    } else {
      // 如果窗口存在但被隐藏了，显示它
      mainWindow?.show()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// macOS 上处理应用退出
app.on('before-quit', () => {
  isQuiting = true
})

ipcMain.handle('toggle-always-on-top', () => {
  isAlwaysOnTop = !isAlwaysOnTop
  mainWindow?.setAlwaysOnTop(isAlwaysOnTop)
  return isAlwaysOnTop
})

ipcMain.handle('minimize-to-tray', () => {
  mainWindow?.hide()
})

ipcMain.handle('get-always-on-top-status', () => {
  return isAlwaysOnTop
})
