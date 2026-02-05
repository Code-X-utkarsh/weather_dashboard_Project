import { defineStore } from 'pinia';
import weatherApi from '../api/weatherApi';

export const useWeatherStore = defineStore('weather', {
    state: () => ({
        city: '',
        currentWeather: null,
        forecast: [],
        isLoading: false,
        error: null,
        lastUpdated: null
    }),

    actions: {
        async fetchWeatherData(cityName) {
            this.isLoading = true;
            this.error = null;
            this.city = cityName;

            try {
                const [weatherResponse, forecastResponse] = await Promise.all([
                    weatherApi.getCurrentWeather(cityName),
                    weatherApi.getForecast(cityName)
                ]);

                // FIX: Access the '.data' property from the API response
                this.currentWeather = weatherResponse.data;
                this.forecast = forecastResponse.data.days;

                this.lastUpdated = new Date().toLocaleTimeString();

            } catch (err) {
                this.error = "Failed to load weather data. Please try again.";
                console.error(err);
            } finally {
                this.isLoading = false;
            }
        },

        clearError() {
            this.error = null;
        }
    }
});