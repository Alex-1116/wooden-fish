<script setup lang="ts">
import { computed } from 'vue'
import { useMeritStore } from '../stores/merit'
import { useSettingsStore } from '../stores/settings'

const meritStore = useMeritStore()
const settingsStore = useSettingsStore()

const todayMerit = computed(() => meritStore.todayMerit)
const totalMerit = computed(() => meritStore.totalMerit)

const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}
</script>

<template>
  <div class="merit-stats" :class="{ 'dark-mode': settingsStore.darkMode }">
    <div class="stat-item">
      <span class="stat-label">今日功德</span>
      <span class="stat-value">{{ formatNumber(todayMerit) }}</span>
    </div>
    <div class="divider"></div>
    <div class="stat-item">
      <span class="stat-label">累计功德</span>
      <span class="stat-value">{{ formatNumber(totalMerit) }}</span>
    </div>
  </div>
</template>

<style scoped>
.merit-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 15px 25px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.merit-stats.dark-mode {
  background: rgba(0, 0, 0, 0.3);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-label {
  font-size: 12px;
  color: #888;
}

.dark-mode .stat-label {
  color: #aaa;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #d4a574;
}

.dark-mode .stat-value {
  color: #e8c49a;
}

.divider {
  width: 1px;
  height: 40px;
  background: rgba(0, 0, 0, 0.1);
}

.dark-mode .divider {
  background: rgba(255, 255, 255, 0.1);
}
</style>
