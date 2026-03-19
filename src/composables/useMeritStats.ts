import { ref, computed, onMounted, watch } from 'vue'

const STORAGE_KEY_TODAY = 'wooden-fish-today'
const STORAGE_KEY_TOTAL = 'wooden-fish-total'
const STORAGE_KEY_DATE = 'wooden-fish-date'

export function useMeritStats() {
  const todayMerit = ref(0)
  const totalMerit = ref(0)
  const lastDate = ref('')

  // 从本地存储加载数据
  const loadStats = () => {
    const savedToday = localStorage.getItem(STORAGE_KEY_TODAY)
    const savedTotal = localStorage.getItem(STORAGE_KEY_TOTAL)
    const savedDate = localStorage.getItem(STORAGE_KEY_DATE)
    const currentDate = new Date().toDateString()

    if (savedDate === currentDate && savedToday) {
      todayMerit.value = parseInt(savedToday, 10) || 0
    } else {
      todayMerit.value = 0
    }

    if (savedTotal) {
      totalMerit.value = parseInt(savedTotal, 10) || 0
    }

    lastDate.value = currentDate
  }

  // 保存到本地存储
  const saveStats = () => {
    localStorage.setItem(STORAGE_KEY_TODAY, todayMerit.value.toString())
    localStorage.setItem(STORAGE_KEY_TOTAL, totalMerit.value.toString())
    localStorage.setItem(STORAGE_KEY_DATE, lastDate.value)
  }

  // 检查日期变化
  const checkDateChange = () => {
    const currentDate = new Date().toDateString()
    if (lastDate.value !== currentDate) {
      todayMerit.value = 0
      lastDate.value = currentDate
      saveStats()
    }
  }

  // 添加功德
  const addMerit = (count: number) => {
    checkDateChange()
    todayMerit.value += count
    totalMerit.value += count
    saveStats()
  }

  // 监听数据变化自动保存
  watch([todayMerit, totalMerit], saveStats, { deep: true })

  onMounted(() => {
    loadStats()
    // 每分钟检查一次日期变化
    setInterval(checkDateChange, 60000)
  })

  return {
    todayMerit: computed(() => todayMerit.value),
    totalMerit: computed(() => totalMerit.value),
    addMerit
  }
}
