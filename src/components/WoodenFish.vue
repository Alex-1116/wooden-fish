<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '../stores/settings'

defineProps<{
  isKnocking: boolean
}>()

const emit = defineEmits<{
  knock: []
}>()

const settingsStore = useSettingsStore()
const showMeritAnimation = ref(false)

const handleClick = () => {
  showMeritAnimation.value = true
  emit('knock')
  setTimeout(() => {
    showMeritAnimation.value = false
  }, 800)
}
</script>

<template>
  <div class="wooden-fish-container">
    <div 
      class="wooden-fish" 
      :class="{ 
        'knocking': isKnocking,
        'dark-mode': settingsStore.darkMode 
      }"
      @click="handleClick"
    >
      <div class="fish-image">
        <svg viewBox="0 0 200 200" class="fish-svg">
          <ellipse cx="100" cy="100" rx="85" ry="70" fill="#8B4513"/>
          <ellipse cx="100" cy="100" rx="75" ry="60" fill="#A0522D"/>
          <ellipse cx="100" cy="100" rx="65" ry="50" fill="#CD853F"/>
          <ellipse cx="100" cy="100" rx="55" ry="40" fill="#DEB887"/>
          <circle cx="100" cy="100" r="25" fill="#8B4513"/>
          <circle cx="100" cy="100" r="18" fill="#A0522D"/>
          <path d="M 60 100 Q 80 80, 100 100 Q 120 120, 140 100" stroke="#8B4513" stroke-width="3" fill="none"/>
          <path d="M 70 90 Q 90 75, 110 90" stroke="#8B4513" stroke-width="2" fill="none"/>
          <path d="M 70 110 Q 90 125, 110 110" stroke="#8B4513" stroke-width="2" fill="none"/>
        </svg>
      </div>
      <div class="knock-text">敲击</div>
    </div>
    <div class="merit-popup" :class="{ 'show': showMeritAnimation }">
      功德 +1
    </div>
  </div>
</template>

<style scoped>
.wooden-fish-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wooden-fish {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.15s ease;
  background: radial-gradient(circle at 30% 30%, #f5e6d3, #d4b896);
  box-shadow: 
    0 8px 24px rgba(139, 69, 19, 0.3),
    inset 0 -4px 12px rgba(0, 0, 0, 0.1),
    inset 0 4px 12px rgba(255, 255, 255, 0.3);
  user-select: none;
}

.wooden-fish.dark-mode {
  background: radial-gradient(circle at 30% 30%, #5a4a3a, #3d2d1d);
  box-shadow: 
    0 8px 24px rgba(0, 0, 0, 0.5),
    inset 0 -4px 12px rgba(0, 0, 0, 0.3),
    inset 0 4px 12px rgba(255, 255, 255, 0.1);
}

.wooden-fish:hover {
  transform: scale(1.02);
}

.wooden-fish.knocking {
  transform: scale(0.95);
}

.fish-image {
  width: 120px;
  height: 120px;
}

.fish-svg {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.knock-text {
  margin-top: 8px;
  font-size: 14px;
  color: #8B4513;
  font-weight: 500;
}

.dark-mode .knock-text {
  color: #d4a574;
}

.merit-popup {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%) translateY(0);
  font-size: 18px;
  font-weight: 600;
  color: #d4a574;
  opacity: 0;
  pointer-events: none;
  transition: all 0.8s ease;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.merit-popup.show {
  opacity: 1;
  transform: translateX(-50%) translateY(-30px);
}
</style>
