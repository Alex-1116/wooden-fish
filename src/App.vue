<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import WoodenFish from './components/WoodenFish.vue'
import MeritStats from './components/MeritStats.vue'
import Settings from './components/Settings.vue'
import TitleBar from './components/TitleBar.vue'
import { useMeritStore } from './stores/merit'
import { useSettingsStore } from './stores/settings'

const meritStore = useMeritStore()
const settingsStore = useSettingsStore()

const isKnocking = ref(false)

const handleKnock = () => {
  if (isKnocking.value) return
  isKnocking.value = true
  meritStore.addMerit()
  
  if (settingsStore.soundEnabled) {
    playSound()
  }
  
  setTimeout(() => {
    isKnocking.value = false
  }, 150)
}

const playSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(settingsStore.volume / 100, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.15)
  } catch (e) {
    // Audio not supported
  }
}

onMounted(() => {
  window.electronAPI.onAlwaysOnTopChanged((value) => {
    settingsStore.setAlwaysOnTop(value)
  })
  
  window.electronAPI.onKnockWoodenFish(() => {
    handleKnock()
  })
})
</script>

<template>
  <div class="app" :class="{ 'dark-mode': settingsStore.darkMode }">
    <TitleBar />
    <div class="content">
      <MeritStats />
      <WoodenFish :is-knocking="isKnocking" @knock="handleKnock" />
      <Settings />
    </div>
  </div>
</template>

<style scoped>
.app {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}

.app.dark-mode {
  background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 20px 20px;
  gap: 15px;
}
</style>
