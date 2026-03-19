import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const soundEnabled = ref(loadFromStorage('soundEnabled', true))
  const volume = ref(loadFromStorage('volume', 50))
  const darkMode = ref(loadFromStorage('darkMode', false))
  const alwaysOnTop = ref(loadFromStorage('alwaysOnTop', false))

  function loadFromStorage(key: string, defaultValue: any) {
    const stored = localStorage.getItem(key)
    return stored !== null ? JSON.parse(stored) : defaultValue
  }

  function saveToStorage(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value))
  }

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
    saveToStorage('soundEnabled', soundEnabled.value)
  }

  function setVolume(value: number) {
    volume.value = value
    saveToStorage('volume', value)
  }

  function toggleTheme() {
    darkMode.value = !darkMode.value
    saveToStorage('darkMode', darkMode.value)
  }

  function setAlwaysOnTop(value: boolean) {
    alwaysOnTop.value = value
    saveToStorage('alwaysOnTop', value)
  }

  return {
    soundEnabled,
    volume,
    darkMode,
    alwaysOnTop,
    toggleSound,
    setVolume,
    toggleTheme,
    setAlwaysOnTop
  }
})
