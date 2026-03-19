<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '../stores/settings'

const settingsStore = useSettingsStore()
const showSettings = ref(false)

const toggleSound = () => {
  settingsStore.toggleSound()
}

const toggleTheme = () => {
  settingsStore.toggleTheme()
}

const toggleAlwaysOnTop = () => {
  settingsStore.setAlwaysOnTop(!settingsStore.alwaysOnTop)
  window.electronAPI.setAlwaysOnTop(settingsStore.alwaysOnTop)
}

const handleVolumeChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  settingsStore.setVolume(parseInt(target.value))
}
</script>

<template>
  <div class="settings" :class="{ 'dark-mode': settingsStore.darkMode }">
    <button class="settings-toggle" @click="showSettings = !showSettings">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    </button>
    
    <div class="settings-panel" v-if="showSettings">
      <div class="setting-item">
        <span class="setting-label">音效</span>
        <button 
          class="toggle-btn" 
          :class="{ active: settingsStore.soundEnabled }"
          @click="toggleSound"
        >
          {{ settingsStore.soundEnabled ? '开' : '关' }}
        </button>
      </div>
      
      <div class="setting-item" v-if="settingsStore.soundEnabled">
        <span class="setting-label">音量</span>
        <div class="volume-control">
          <input 
            type="range" 
            min="0" 
            max="100" 
            :value="settingsStore.volume"
            @input="handleVolumeChange"
            class="volume-slider"
          />
          <span class="volume-value">{{ settingsStore.volume }}%</span>
        </div>
      </div>
      
      <div class="setting-item">
        <span class="setting-label">深色模式</span>
        <button 
          class="toggle-btn" 
          :class="{ active: settingsStore.darkMode }"
          @click="toggleTheme"
        >
          {{ settingsStore.darkMode ? '开' : '关' }}
        </button>
      </div>
      
      <div class="setting-item">
        <span class="setting-label">窗口置顶</span>
        <button 
          class="toggle-btn" 
          :class="{ active: settingsStore.alwaysOnTop }"
          @click="toggleAlwaysOnTop"
        >
          {{ settingsStore.alwaysOnTop ? '开' : '关' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings {
  position: relative;
}

.settings-toggle {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.dark-mode .settings-toggle {
  background: rgba(0, 0, 0, 0.3);
  color: #aaa;
}

.settings-toggle:hover {
  background: rgba(255, 255, 255, 0.8);
  transform: rotate(30deg);
}

.dark-mode .settings-toggle:hover {
  background: rgba(0, 0, 0, 0.5);
}

.settings-panel {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 10px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  z-index: 100;
}

.dark-mode .settings-panel {
  background: rgba(40, 40, 40, 0.95);
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
}

.setting-item:not(:last-child) {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.dark-mode .setting-item:not(:last-child) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.setting-label {
  font-size: 14px;
  color: #333;
}

.dark-mode .setting-label {
  color: #ddd;
}

.toggle-btn {
  padding: 4px 12px;
  border: none;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.1);
  color: #666;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dark-mode .toggle-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #aaa;
}

.toggle-btn.active {
  background: #d4a574;
  color: #fff;
}

.volume-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.volume-slider {
  width: 80px;
  height: 4px;
  -webkit-appearance: none;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 2px;
  outline: none;
}

.dark-mode .volume-slider {
  background: rgba(255, 255, 255, 0.2);
}

.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  background: #d4a574;
  border-radius: 50%;
  cursor: pointer;
}

.volume-value {
  font-size: 12px;
  color: #888;
  min-width: 35px;
}

.dark-mode .volume-value {
  color: #aaa;
}
</style>
