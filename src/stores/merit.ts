import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useMeritStore = defineStore('merit', () => {
  const totalMerit = ref(loadFromStorage('totalMerit', 0))
  const todayMerit = ref(loadFromStorage('todayMerit', 0))
  const lastDate = ref(loadFromStorage('lastDate', ''))

  function loadFromStorage(key: string, defaultValue: any) {
    const stored = localStorage.getItem(key)
    return stored !== null ? JSON.parse(stored) : defaultValue
  }

  function saveToStorage(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value))
  }

  function checkAndResetDaily() {
    const today = new Date().toDateString()
    if (lastDate.value !== today) {
      todayMerit.value = 0
      lastDate.value = today
      saveToStorage('todayMerit', 0)
      saveToStorage('lastDate', today)
    }
  }

  function addMerit() {
    checkAndResetDaily()
    totalMerit.value++
    todayMerit.value++
    saveToStorage('totalMerit', totalMerit.value)
    saveToStorage('todayMerit', todayMerit.value)
  }

  checkAndResetDaily()

  return {
    totalMerit,
    todayMerit,
    addMerit
  }
})
