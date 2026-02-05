<script setup>
import SearchBar from './components/SearchBar.vue';
import WeatherCard from './components/WeatherCard.vue';
import ForecastList from './components/ForecastList.vue';
import { useWeatherStore } from './stores/weatherStore';

const store = useWeatherStore();
</script>

<template>
  <main class="dashboard-container">
    <SearchBar />

    <div v-if="store.isLoading" class="loading-state">
      Loading...
    </div>

    <div v-if="store.error" class="error-banner">
      {{ store.error }}
    </div>

    <div v-if="!store.isLoading && !store.error && store.currentWeather" class="weather-content">
      <WeatherCard />
      <ForecastList />
    </div>
  </main>
</template>

<style scoped>
.dashboard-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.loading-state {
  text-align: center;
  color: var(--text-muted);
  padding: 40px;
  font-size: 1.2rem;
}

.error-banner {
  background: #ef5350; /* Red error color */
  color: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
}

.weather-content {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>