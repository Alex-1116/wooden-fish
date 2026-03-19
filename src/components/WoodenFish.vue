<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  soundEnabled: boolean
  volume: number
  isDarkMode: boolean
}>()

const emit = defineEmits<{
  (e: 'merit', count: number): void
}>()

const isPressed = ref(false)
const showMerit = ref(false)
const meritY = ref(0)
const meritX = ref(0)
const audioContext = ref<AudioContext | null>(null)
const containerRef = ref<HTMLDivElement | null>(null)

// 初始化音频上下文
const initAudioContext = () => {
  if (!audioContext.value) {
    audioContext.value = new (window.AudioContext || (window as any).webkitAudioContext)()
  }
}

// 播放木鱼音效
const playWoodenFishSound = () => {
  if (!props.soundEnabled || !audioContext.value) return
  
  const ctx = audioContext.value
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)
  
  // 木鱼音色模拟
  oscillator.frequency.setValueAtTime(800, ctx.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1)
  
  const volume = props.volume / 100
  gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15)
  
  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + 0.15)
}

// 敲击木鱼
const tapWoodenFish = (event?: MouseEvent) => {
  initAudioContext()
  
  isPressed.value = true
  setTimeout(() => {
    isPressed.value = false
  }, 100)
  
  // 播放音效
  playWoodenFishSound()
  
  // 显示功德+1动画 - 相对于容器中心
  if (containerRef.value) {
    const rect = containerRef.value.getBoundingClientRect()
    meritX.value = rect.width / 2
    meritY.value = rect.height / 2 - 60
  }
  
  showMerit.value = true
  setTimeout(() => {
    showMerit.value = false
  }, 700)
  
  // 发送功德事件
  emit('merit', 1)
}

// 键盘事件处理
const handleKeydown = (event: KeyboardEvent) => {
  if (event.code === 'Space') {
    event.preventDefault()
    tapWoodenFish()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

defineExpose({
  tapWoodenFish
})
</script>

<template>
  <div ref="containerRef" class="wooden-fish-wrapper">
    <!-- 木鱼容器 -->
    <div
      class="wooden-fish-container"
      :class="{ pressed: isPressed }"
      @click="tapWoodenFish"
    >
      <!-- 功德+1 浮动文字 -->
      <Transition name="merit-float">
        <div
          v-if="showMerit"
          class="merit-text"
          :style="{
            left: meritX + 'px',
            top: meritY + 'px'
          }"
        >
          功德 +1
        </div>
      </Transition>
      
      <!-- 木鱼 SVG -->
      <svg
        class="wooden-fish-svg"
        viewBox="0 0 200 160"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- 木鱼主体 -->
        <ellipse
          cx="100"
          cy="90"
          rx="80"
          ry="55"
          :fill="isDarkMode ? '#6b5a4a' : '#d4a574'"
          stroke="#8b6914"
          stroke-width="3"
        />
        <!-- 木鱼嘴 -->
        <ellipse
          cx="100"
          cy="55"
          rx="25"
          ry="15"
          :fill="isDarkMode ? '#5a4a3a' : '#c49464'"
          stroke="#8b6914"
          stroke-width="2"
        />
        <!-- 木鱼尾部装饰 -->
        <path
          d="M 20 90 Q 10 85 15 75 Q 20 85 25 90"
          :fill="isDarkMode ? '#5a4a3a' : '#c49464'"
          stroke="#8b6914"
          stroke-width="2"
        />
        <!-- 木鱼纹理线条 -->
        <path
          d="M 40 70 Q 100 60 160 70"
          fill="none"
          stroke="#8b6914"
          stroke-width="2"
          opacity="0.5"
        />
        <path
          d="M 35 90 Q 100 80 165 90"
          fill="none"
          stroke="#8b6914"
          stroke-width="2"
          opacity="0.5"
        />
        <path
          d="M 40 110 Q 100 100 160 110"
          fill="none"
          stroke="#8b6914"
          stroke-width="2"
          opacity="0.5"
        />
      </svg>
      
      <!-- 敲击提示 -->
      <div class="tap-hint">
        <span class="hint-icon">👆</span>
        <span>点击或按空格键</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wooden-fish-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.wooden-fish-container {
  position: relative;
  cursor: pointer;
  user-select: none;
  transition: transform 0.1s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 20px;
}

.wooden-fish-container.pressed {
  transform: scale(0.92);
}

.wooden-fish-container:hover .wooden-fish-svg {
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.25));
}

.wooden-fish-svg {
  width: 180px;
  height: 144px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2));
  transition: filter 0.2s ease;
}

.tap-hint {
  font-size: 13px;
  color: var(--text-secondary);
  opacity: 0.7;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: opacity 0.2s ease;
}

.wooden-fish-container:hover .tap-hint {
  opacity: 1;
}

.hint-icon {
  font-size: 14px;
}

/* 功德+1 浮动动画 */
.merit-text {
  position: absolute;
  font-size: 22px;
  font-weight: 800;
  color: #e74c3c;
  pointer-events: none;
  z-index: 100;
  transform: translate(-50%, -50%);
  text-shadow: 0 2px 8px rgba(231, 76, 60, 0.4);
  white-space: nowrap;
}

.merit-float-enter-active {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.merit-float-leave-active {
  transition: all 0.3s ease-in;
}

.merit-float-enter-from {
  opacity: 0;
  transform: translate(-50%, -50%) translateY(10px) scale(0.8);
}

.merit-float-enter-to {
  opacity: 1;
  transform: translate(-50%, -50%) translateY(-40px) scale(1);
}

.merit-float-leave-from {
  opacity: 1;
  transform: translate(-50%, -50%) translateY(-40px) scale(1);
}

.merit-float-leave-to {
  opacity: 0;
  transform: translate(-50%, -50%) translateY(-60px) scale(0.9);
}
</style>
