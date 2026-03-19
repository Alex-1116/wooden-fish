import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  setAlwaysOnTop: (value: boolean) => ipcRenderer.send('set-always-on-top', value),
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),
  onAlwaysOnTopChanged: (callback: (value: boolean) => void) => {
    ipcRenderer.on('always-on-top-changed', (_event, value) => callback(value))
  },
  onKnockWoodenFish: (callback: () => void) => {
    ipcRenderer.on('knock-wooden-fish', () => callback())
  }
})
