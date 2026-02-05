<script setup>
import { computed } from 'vue';
import { useWeatherStore } from '../stores/weatherStore';
import { getWeatherIcon } from '../utils/weatherIcons';
import { RefreshCw } from 'lucide-vue-next'; // Import refresh icon

const store = useWeatherStore();

// Get the correct icon component based on the condition
const weatherIcon = computed(() => getWeatherIcon(store.currentWeather?.condition));

// Format the last updated time nicely
const formattedTime = computed(() => {
  if (!store.lastUpdated) return '';
  // Create a date object to format it like "Wednesday, 3:00 pm"
  const date = new Date();
  const timeParts = store.lastUpdated.match(/(\d+):(\d+):(\d+)\s+(am|pm)/i);
  if (timeParts) {
    let hours = parseInt(timeParts[1]);
    const minutes = parseInt(timeParts[2]);
    const ampms = timeParts[4].toLowerCase();
    if (ampms === 'pm' && hours < 12) hours += 12;
    if (ampms === 'am' && hours === 12) hours = 0;
    date.setHours(hours, minutes);
  }

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(date);
});
</script>

<template>
  <div v-if="store.currentWeather" class="weather-header">
    <div class="main-weather-section">
      <component :is="weatherIcon" class="main-icon" :size="64" color="#fdb813" />

      <div class="temp-container">
        <span class="temp-value">{{ store.currentWeather.temperatureC }}</span>
        <span class="temp-unit">°C</span>
      </div>

      <div class="details-list">
        <p>Humidity: {{ store.currentWeather.humidityPercent }}%</p>
        <p>Wind: {{ store.currentWeather.windKmph }} km/h</p>
      </div>
    </div>

    <div class="context-section">
      <h2 class="city-name">{{ store.currentWeather.city }}</h2>
      <p class="time-context">{{ formattedTime }}</p>
      <p class="condition-text">{{ store.currentWeather.condition }}</p>

      <button @click="store.fetchWeatherData(store.city)" class="refresh-icon-btn" title="Refresh Data">
        <RefreshCw :size="20" :class="{ 'spinning': store.isLoading }" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.weather-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 0;
  margin-bottom: 30px;
}

.main-weather-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.main-icon {
  /* Use a golden/yellow color for the main sun/cloud icon */
  color: #fdb813;
  filter: drop-shadow(0 0 10px rgba(253, 184, 19, 0.3));
}

.temp-container {
  display: flex;
  align-items: flex-start;
}

.temp-value {
  font-size: 6rem;
  font-weight: 300;
  line-height: 1;
}

.temp-unit {
  font-size: 1.5rem;
  margin-top: 1rem;
  color: var(--text-muted);
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-left: 20px;
  padding-left: 20px;
  border-left: 1px solid var(--card-bg);
}

.context-section {
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.city-name {
  margin: 0;
  font-size: 2rem;
  font-weight: 400;
}

.time-context {
  color: var(--text-muted);
  margin: 5px 0 0 0;
}

.condition-text {
  font-size: 1.2rem;
  margin: 10px 0 15px 0;
}

.refresh-icon-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 5px;
  transition: color 0.2s;
}

.refresh-icon-btn:hover {
  color: var(--accent-color);
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>