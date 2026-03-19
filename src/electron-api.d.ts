export interface ElectronAPI {
  toggleAlwaysOnTop: () => Promise<boolean>;
  minimizeToTray: () => Promise<void>;
  getAlwaysOnTopStatus: () => Promise<boolean>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}
