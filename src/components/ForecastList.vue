<script setup>
import { useWeatherStore } from '../stores/weatherStore';
import { getWeatherIcon } from '../utils/weatherIcons';

const store = useWeatherStore();

// Helper to get just the day name (e.g., "Wed")
const getDayName = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
};
</script>

<template>
  <div v-if="store.forecast.length > 0" class="forecast-container">
    <div class="forecast-row">
      <div v-for="(day, index) in store.forecast" :key="index" class="forecast-item" :class="{ 'today': index === 0 }">
        <p class="day-name">{{ getDayName(day.dateIso) }}</p>

        <component :is="getWeatherIcon(day.condition)" :size="32" class="day-icon" />

        <div class="day-temps">
          <span class="max">{{ day.maxTempC }}°</span>
          <span class="min">{{ day.minTempC }}°</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.forecast-container {
  margin-top: 20px;
}

.forecast-row {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 10px; /* Space for scrollbar */
}

.forecast-item {
  background-color: var(--card-bg);
  padding: 20px 15px;
  border-radius: 16px;
  text-align: center;
  min-width: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  transition: background-color 0.2s;
}

/* Highlight the first item as "Today" */
.forecast-item.today {
  background-color: #353a3f;
  border: 1px solid #5f6368;
}

.day-name {
  margin: 0;
  font-weight: 500;
  font-size: 1.1rem;
}

.day-icon {
  color: var(--text-light);
  margin: 5px 0;
}

/* Make the "today" icon colored */
.forecast-item.today .day-icon {
  color: #fdb813;
}

.day-temps {
  display: flex;
  gap: 8px;
  font-weight: 500;
}

.max {
  color: var(--text-light);
}

.min {
  color: var(--text-muted);
}
</style>