<script setup>
import { ref } from 'vue';
import { useWeatherStore } from '../stores/weatherStore';
import { Search } from 'lucide-vue-next'; // Import the search icon

const store = useWeatherStore();
const cityInput = ref('');
const isFocused = ref(false); // State to track if user is typing

const searchCity = () => {
  if (cityInput.value.trim() !== '') {
    store.fetchWeatherData(cityInput.value);
    // Optional: Blur input after search to hide mobile keyboard
    document.activeElement.blur();
  }
};
</script>

<template>
  <div class="search-container">
    <div
        class="search-bar"
        :class="{ 'focused': isFocused, 'loading': store.isLoading }"
    >
      <Search class="search-icon" :size="20" />

      <input
          v-model="cityInput"
          @keyup.enter="searchCity"
          @focus="isFocused = true"
          @blur="isFocused = false"
          type="text"
          placeholder="Search city..."
          :disabled="store.isLoading"
      />

      <button
          @click="searchCity"
          :disabled="store.isLoading"
          class="search-btn"
      >
        Search
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.search-bar {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 600px;
  background-color: var(--card-bg); /* Dark grey background */
  border-radius: 50px; /* Full pill shape */
  padding: 5px 5px 5px 20px; /* Padding for the icon */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3); /* Subtle drop shadow */
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

/* Glow effect when typing */
.search-bar.focused {
  background-color: #303134;
  border-color: var(--accent-color); /* Light blue border */
  box-shadow: 0 4px 12px rgba(138, 180, 248, 0.2);
}

.search-icon {
  color: var(--text-muted);
  margin-right: 10px;
}

input {
  flex-grow: 1;
  background: transparent;
  border: none;
  color: var(--text-light);
  font-size: 1.1rem;
  outline: none;
  padding: 10px 0;
}

input::placeholder {
  color: var(--text-muted);
}

.search-btn {
  background-color: var(--accent-color);
  color: #202124; /* Dark text on light button for contrast */
  border: none;
  padding: 10px 24px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
  margin-left: 10px;
}

.search-btn:hover {
  background-color: #aecbfa; /* Lighter blue on hover */
}

.search-btn:active {
  transform: scale(0.96);
}

.search-btn:disabled {
  background-color: #5f6368;
  color: #80868b;
  cursor: not-allowed;
}
</style>