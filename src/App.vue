<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import WoodenFish from './components/WoodenFish.vue'
import MeritStats from './components/MeritStats.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import { useMeritStats } from './composables/useMeritStats'
import { useSettings } from './composables/useSettings'

const { todayMerit, totalMerit, addMerit } = useMeritStats()
const { soundEnabled, volume, isDarkMode, alwaysOnTop } = useSettings()

const woodenFishRef = ref<InstanceType<typeof WoodenFish> | null>(null)

// 处理功德增加
const handleMerit = (count: number) => {
  addMerit(count)
}

// 监听主题变化
watch(isDarkMode, (value) => {
  if (value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}, { immediate: true })

// 监听置顶变化
watch(alwaysOnTop, (value) => {
  if (window.electronAPI) {
    window.electronAPI.setAlwaysOnTop(value)
  }
})

onMounted(() => {
  // 初始化主题
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
  }
})
</script>

<template>
  <div class="app-container" :class="{ dark: isDarkMode }">
    <!-- 顶部：功德统计 -->
    <header class="app-header">
      <MeritStats
        :today-merit="todayMerit"
        :total-merit="totalMerit"
      />
    </header>

    <!-- 中部：木鱼 -->
    <main class="app-main">
      <WoodenFish
        ref="woodenFishRef"
        :sound-enabled="soundEnabled"
        :volume="volume"
        :is-dark-mode="isDarkMode"
        @merit="handleMerit"
      />
    </main>

    <!-- 底部：设置 -->
    <footer class="app-footer">
      <SettingsPanel
        v-model:sound-enabled="soundEnabled"
        v-model:volume="volume"
        v-model:is-dark-mode="isDarkMode"
        v-model:always-on-top="alwaysOnTop"
      />
    </footer>
  </div>
</template>

<style>
/* CSS Variables */
:root {
  --bg-color: #f8f6f3;
  --card-bg: #ffffff;
  --text-primary: #3d3d3d;
  --text-secondary: #888888;
  --border-color: #e8e4df;
  --primary-color: #c9a86c;
  --shadow-color: rgba(0, 0, 0, 0.08);
  --accent-color: #e74c3c;
}

:root.dark {
  --bg-color: #1a1a2e;
  --card-bg: #252542;
  --text-primary: #eaeaea;
  --text-secondary: #a0a0a0;
  --border-color: #3a3a5c;
  --primary-color: #c9a86c;
  --shadow-color: rgba(0, 0, 0, 0.3);
  --accent-color: #e74c3c;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  overflow: hidden;
}
</style>

<style scoped>
.app-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-color);
  transition: background 0.3s ease;
}

.app-header {
  padding: 24px 20px 16px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-shrink: 0;
}

.app-main {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 0;
  padding: 10px 0;
}

.app-footer {
  padding: 12px 20px 20px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  flex-shrink: 0;
  position: relative;
}
</style>
