import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  toggleAlwaysOnTop: () => ipcRenderer.invoke('toggle-always-on-top'),
  minimizeToTray: () => ipcRenderer.invoke('minimize-to-tray'),
  getAlwaysOnTopStatus: () => ipcRenderer.invoke('get-always-on-top-status'),
})
