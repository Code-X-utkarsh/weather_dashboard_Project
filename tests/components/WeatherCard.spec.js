import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import WeatherCard from '../../src/components/WeatherCard.vue';
import { useWeatherStore } from '../../src/stores/weatherStore';

describe('WeatherCard.vue', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it('renders weather details when store has data', async () => {
        const store = useWeatherStore();

        // Mock data
        store.currentWeather = {
            city: 'Test City',
            country: 'TC',
            temperatureC: 25,
            condition: 'Sunny',
            humidityPercent: 50,
            windKmph: 15
        };
        store.lastUpdated = '10:00 AM';

        const wrapper = mount(WeatherCard);

        // Assert text content exists
        expect(wrapper.text()).toContain('Test City');
        expect(wrapper.text()).toContain('25'); // Checks for temp number
        expect(wrapper.text()).toContain('Sunny');
    });

    it('does not render if store data is null', () => {
        const wrapper = mount(WeatherCard);
        // Updated to check for the new class name '.weather-header'
        expect(wrapper.find('.weather-header').exists()).toBe(false);
    });
});