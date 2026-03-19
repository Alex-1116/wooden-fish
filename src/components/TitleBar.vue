<script setup lang="ts">
import { useSettingsStore } from '../stores/settings'

const settingsStore = useSettingsStore()

const handleMinimize = () => {
  window.electronAPI.minimizeWindow()
}

const handleClose = () => {
  window.electronAPI.closeWindow()
}
</script>

<template>
  <div class="title-bar" :class="{ 'dark-mode': settingsStore.darkMode }">
    <div class="title">木鱼</div>
    <div class="window-controls">
      <button class="control-btn minimize" @click="handleMinimize">
        <svg width="12" height="12" viewBox="0 0 12 12">
          <rect y="5" width="12" height="2" fill="currentColor"/>
        </svg>
      </button>
      <button class="control-btn close" @click="handleClose">
        <svg width="12" height="12" viewBox="0 0 12 12">
          <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" stroke-width="2"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.5);
  -webkit-app-region: drag;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.title-bar.dark-mode {
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.dark-mode .title {
  color: #fff;
}

.window-controls {
  display: flex;
  gap: 8px;
  -webkit-app-region: no-drag;
}

.control-btn {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.05);
  color: #666;
  transition: all 0.2s ease;
}

.dark-mode .control-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #aaa;
}

.control-btn:hover {
  background: rgba(0, 0, 0, 0.1);
}

.dark-mode .control-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.control-btn.close:hover {
  background: #ff5f57;
  color: #fff;
}
</style>
