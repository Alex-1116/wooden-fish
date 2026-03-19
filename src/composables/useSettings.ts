import { ref, computed, onMounted, watch } from 'vue'

const STORAGE_KEY = 'wooden-fish-settings'

interface Settings {
  soundEnabled: boolean
  volume: number
  isDarkMode: boolean
  alwaysOnTop: boolean
}

const defaultSettings: Settings = {
  soundEnabled: true,
  volume: 50,
  isDarkMode: false,
  alwaysOnTop: false
}

export function useSettings() {
  const settings = ref<Settings>({ ...defaultSettings })

  // 从本地存储加载设置
  const loadSettings = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        settings.value = { ...defaultSettings, ...parsed }
      }
    } catch (e) {
      console.error('Failed to load settings:', e)
    }
  }

  // 保存到本地存储
  const saveSettings = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value))
    } catch (e) {
      console.error('Failed to save settings:', e)
    }
  }

  // 监听设置变化自动保存
  watch(settings, saveSettings, { deep: true })

  onMounted(() => {
    loadSettings()
  })

  return {
    soundEnabled: computed({
      get: () => settings.value.soundEnabled,
      set: (value: boolean) => { settings.value.soundEnabled = value }
    }),
    volume: computed({
      get: () => settings.value.volume,
      set: (value: number) => { settings.value.volume = value }
    }),
    isDarkMode: computed({
      get: () => settings.value.isDarkMode,
      set: (value: boolean) => { settings.value.isDarkMode = value }
    }),
    alwaysOnTop: computed({
      get: () => settings.value.alwaysOnTop,
      set: (value: boolean) => { settings.value.alwaysOnTop = value }
    }),
    settings
  }
}
