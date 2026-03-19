export interface ElectronAPI {
  setAlwaysOnTop: (value: boolean) => void
  minimizeWindow: () => void
  closeWindow: () => void
  onAlwaysOnTopChanged: (callback: (value: boolean) => void) => void
  onKnockWoodenFish: (callback: () => void) => void
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}

export {}
