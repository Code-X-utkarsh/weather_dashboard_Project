import axios from 'axios';

// API Configuration
const apiClient = axios.create({
    baseURL: 'https://api.jsonbin.io/v3/b',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Endpoint IDs from the PDF Requirement [cite: 33, 34, 35]
const ENDPOINTS = {
    CURRENT_WEATHER: '/6981949143b1c97be9616e06',
    FORECAST: '/698194e3d0ea881f409cdb34',
    ERROR_TEST: '/69819517ae596e708f0d49ff'
};

export default {
    // Fetch Current Weather [cite: 5]
    async getCurrentWeather(city) {
        // Note: Since the API is static JSON, 'city' arg is just for simulation
        // In a real app, we would append ?q=${city}
        const response = await apiClient.get(ENDPOINTS.CURRENT_WEATHER);
        return response.data.record; // JSONBin wraps data in a "record" property
    },

    // Fetch 5-Day Forecast [cite: 13]
    async getForecast(city) {
        const response = await apiClient.get(ENDPOINTS.FORECAST);
        return response.data.record;
    },

    // Helper to simulate error for testing
    async getError() {
        return apiClient.get(ENDPOINTS.ERROR_TEST);
    }
};