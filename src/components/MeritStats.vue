<script setup lang="ts">
defineProps<{
  todayMerit: number
  totalMerit: number
}>()
</script>

<template>
  <div class="merit-stats">
    <div class="stat-item">
      <div class="stat-icon">📿</div>
      <div class="stat-content">
        <div class="stat-label">今日功德</div>
        <div class="stat-value today">{{ todayMerit.toLocaleString() }}</div>
      </div>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <div class="stat-icon">🙏</div>
      <div class="stat-content">
        <div class="stat-label">累计功德</div>
        <div class="stat-value total">{{ totalMerit.toLocaleString() }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.merit-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 16px 28px;
  background: var(--card-bg);
  border-radius: 20px;
  box-shadow: 0 4px 20px var(--shadow-color);
  border: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 120px;
}

.stat-icon {
  font-size: 24px;
  opacity: 0.9;
}

.stat-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.stat-value {
  font-size: 26px;
  font-weight: 700;
  font-family: 'SF Mono', 'Courier New', monospace;
  line-height: 1.2;
}

.stat-value.today {
  color: var(--primary-color);
}

.stat-value.total {
  color: var(--accent-color);
}

.stat-divider {
  width: 1px;
  height: 44px;
  background: linear-gradient(to bottom, transparent, var(--border-color), transparent);
}
</style>
