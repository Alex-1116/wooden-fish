<script setup lang="ts">import { ref, onMounted, watch } from 'vue';
// 状态管理
const todayMerit = ref(0);
const totalMerit = ref(0);
const isDarkMode = ref(false);
const soundEnabled = ref(true);
const volume = ref(50);
const isAlwaysOnTop = ref(false);
const showSettings = ref(false)
const isElectron = ref(!!window.electronAPI)
const meritAnimations = ref<{
  id: number
  x: number
  y: number
}[]>([]);
let animationId = 0;
// 从本地存储加载数据
const loadData = () => {
 const savedToday = localStorage.getItem('todayMerit');
 const savedTotal = localStorage.getItem('totalMerit');
 const savedDate = localStorage.getItem('lastDate');
 const savedDarkMode = localStorage.getItem('darkMode');
 const savedSoundEnabled = localStorage.getItem('soundEnabled');
 const savedVolume = localStorage.getItem('volume');
 const today = new Date().toDateString();
 // 检查是否是新的一天
 if (savedDate !== today) {
 todayMerit.value = 0;
 localStorage.setItem('lastDate', today);
 }
 else {
 todayMerit.value = savedToday ? parseInt(savedToday) : 0;
 }
 totalMerit.value = savedTotal ? parseInt(savedTotal) : 0;
 isDarkMode.value = savedDarkMode === 'true';
 soundEnabled.value = savedSoundEnabled !== 'false';
 volume.value = savedVolume ? parseInt(savedVolume) : 50;
};
// 保存数据到本地存储
const saveData = () => {
 localStorage.setItem('todayMerit', todayMerit.value.toString());
 localStorage.setItem('totalMerit', totalMerit.value.toString());
 localStorage.setItem('darkMode', isDarkMode.value.toString());
 localStorage.setItem('soundEnabled', soundEnabled.value.toString());
 localStorage.setItem('volume', volume.value.toString());
};
// 播放敲击音效
const playSound = () => {
 if (!soundEnabled.value)
 return;
 try {
 const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
 const oscillator = audioContext.createOscillator();
 const gainNode = audioContext.createGain();
 oscillator.connect(gainNode);
 gainNode.connect(audioContext.destination);
 oscillator.type = 'sine';
 oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
 oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
 gainNode.gain.setValueAtTime(volume.value / 100 * 0.3, audioContext.currentTime);
 gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
 oscillator.start(audioContext.currentTime);
 oscillator.stop(audioContext.currentTime + 0.2);
 }
 catch (e) {
 console.log('Audio not supported');
 }
};
// 增加功德
const addMerit = (event?: MouseEvent) => {
 todayMerit.value++;
 totalMerit.value++;
 playSound();
 saveData();
 // 创建浮动动画
 if (event) {
 const rect = (event.target as HTMLElement).getBoundingClientRect();
 const x = event.clientX - rect.left;
 const y = event.clientY - rect.top;
 meritAnimations.value.push({ id: animationId++, x, y });
 // 移除动画
 setTimeout(() => {
 meritAnimations.value = meritAnimations.value.filter(a => a.id !== animationId - 1);
 }, 1000);
 }
};
// 切换深色模式
const toggleDarkMode = () => {
 isDarkMode.value = !isDarkMode.value;
 saveData();
};
// 切换音效
const toggleSound = () => {
 soundEnabled.value = !soundEnabled.value;
 saveData();
};
// 更新音量
const updateVolume = (e: Event) => {
 volume.value = parseInt((e.target as HTMLInputElement).value);
 saveData();
};
// 切换窗口置顶
const toggleAlwaysOnTop = async () => {
 if (window.electronAPI) {
 isAlwaysOnTop.value = await window.electronAPI.toggleAlwaysOnTop();
 }
};
// 最小化到托盘
const minimizeToTray = async () => {
 if (window.electronAPI) {
 await window.electronAPI.minimizeToTray();
 }
};
// 键盘事件监听
const handleKeydown = (e: KeyboardEvent) => {
 if (e.code === 'Space') {
 e.preventDefault();
 addMerit();
 }
};
onMounted(() => {
 loadData();
 window.addEventListener('keydown', handleKeydown);
 // 加载置顶状态
 if (window.electronAPI) {
 window.electronAPI.getAlwaysOnTopStatus().then((status: boolean) => {
 isAlwaysOnTop.value = status;
 });
 }
});
// 监听音量变化，更新滑块样式
watch(volume, () => {
 const slider = document.querySelector('.slider') as HTMLElement;
 if (slider) {
 slider.style.background = `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${volume.value}%, #e5e7eb ${volume.value}%, #e5e7eb 100%)`;
 }
});
</script>

<template>
  <div
    class="min-h-screen flex flex-col transition-colors duration-300"
    :class="isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-amber-50 text-gray-800'"
  >
    <!-- 顶部: 功德统计 -->
    <div class="p-6 text-center">
      <div class="flex justify-around mb-4">
        <div class="text-center">
          <div class="text-sm opacity-70">今日功德</div>
          <div class="text-3xl font-bold text-amber-500">{{ todayMerit }}</div>
        </div>
        <div class="text-center">
          <div class="text-sm opacity-70">累计功德</div>
          <div class="text-3xl font-bold text-amber-600">{{ totalMerit }}</div>
        </div>
      </div>
    </div>

    <!-- 中部: 木鱼图片 -->
    <div class="flex-1 flex items-center justify-center relative">
      <div
        class="wooden-fish cursor-pointer relative"
        @click="addMerit"
      >
        <!-- 木鱼 SVG -->
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          class="drop-shadow-lg"
        >
          <!-- 木鱼身体 -->
          <ellipse
            cx="100"
            cy="110"
            rx="80"
            ry="60"
            :fill="isDarkMode ? '#92400e' : '#b45309'"
          />
          <!-- 木鱼内部 -->
          <ellipse
            cx="100"
            cy="105"
            rx="60"
            ry="45"
            :fill="isDarkMode ? '#78350f' : '#92400e'"
          />
          <!-- 木鱼嘴巴 -->
          <ellipse
            cx="100"
            cy="100"
            rx="30"
            ry="20"
            :fill="isDarkMode ? '#451a03' : '#78350f'"
          />
          <!-- 木鱼眼睛 -->
          <circle cx="70" cy="85" r="8" :fill="isDarkMode ? '#1f2937' : '#1f2937'" />
          <circle cx="130" cy="85" r="8" :fill="isDarkMode ? '#1f2937' : '#1f2937'" />
          <circle cx="68" cy="83" r="3" fill="white" />
          <circle cx="128" cy="83" r="3" fill="white" />
          <!-- 木鱼顶部装饰 -->
          <path
            d="M80 55 Q100 30 120 55"
            stroke="#92400e"
            stroke-width="8"
            fill="none"
            stroke-linecap="round"
          />
        </svg>

        <!-- 浮动功德数字 -->
        <div
          v-for="anim in meritAnimations"
          :key="anim.id"
          class="merit-animation absolute text-2xl font-bold text-amber-500 pointer-events-none"
          :style="{ left: anim.x + 'px', top: anim.y + 'px' }"
        >
          +1
        </div>
      </div>
    </div>

    <!-- 提示文字 -->
    <div class="text-center pb-4 text-sm opacity-60">
      点击木鱼或按空格键敲击
    </div>

    <!-- 底部: 设置按钮 -->
    <div class="p-4" :class="isDarkMode ? 'bg-gray-800/50' : 'bg-amber-100/50'">
      <div class="flex justify-center items-center gap-2">
        <!-- 音效开关 -->
        <button
          @click="toggleSound"
          class="p-3 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
          :class="[
            isDarkMode 
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
              : 'bg-white hover:bg-amber-50 text-gray-700 shadow-sm',
            soundEnabled ? 'text-amber-500' : ''
          ]"
          :title="soundEnabled ? '关闭音效' : '开启音效'"
        >
          <svg v-if="soundEnabled" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        </button>

        <!-- 主题切换 -->
        <button
          @click="toggleDarkMode"
          class="p-3 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
          :class="isDarkMode 
            ? 'bg-gray-700 hover:bg-gray-600 text-amber-400' 
            : 'bg-white hover:bg-amber-50 text-gray-700 shadow-sm'"
          :title="isDarkMode ? '浅色模式' : '深色模式'"
        >
          <svg v-if="isDarkMode" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>

        <!-- 窗口置顶 -->
        <button
          @click="toggleAlwaysOnTop"
          class="p-3 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
          :class="[
            isDarkMode 
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
              : 'bg-white hover:bg-amber-50 text-gray-700 shadow-sm',
            isAlwaysOnTop ? 'text-amber-500' : ''
          ]"
          :title="isAlwaysOnTop ? '取消置顶' : '窗口置顶'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>

        <!-- 设置菜单 -->
        <button
          @click="showSettings = !showSettings"
          class="p-3 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
          :class="[
            isDarkMode 
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
              : 'bg-white hover:bg-amber-50 text-gray-700 shadow-sm',
            showSettings ? 'text-amber-500' : ''
          ]"
          title="设置"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

        <!-- 最小化到托盘 (仅在Electron环境显示) -->
        <button
          v-if="isElectron"
          @click="minimizeToTray"
          class="p-3 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
          :class="isDarkMode 
            ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
            : 'bg-white hover:bg-amber-50 text-gray-700 shadow-sm'"
          title="最小化到托盘"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
          </svg>
        </button>
      </div>

      <!-- 设置面板 -->
      <transition name="fade">
        <div
          v-if="showSettings"
          class="mt-4 p-5 rounded-2xl"
          :class="isDarkMode ? 'bg-gray-700/80 backdrop-blur' : 'bg-white/80 backdrop-blur shadow-lg'"
        >
          <div class="space-y-5">
            <!-- 音量调节 -->
            <div>
              <div class="flex justify-between mb-3">
                <span class="text-sm font-medium flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  音量
                </span>
                <span class="text-sm font-bold text-amber-500">{{ volume }}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                :value="volume"
                @input="updateVolume"
                class="slider w-full"
              />
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
