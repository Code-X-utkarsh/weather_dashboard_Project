import { Sun, CloudSun, Cloud, CloudRain, Wind } from 'lucide-vue-next';

// Map API condition strings to Lucide icon components
export const getWeatherIcon = (condition) => {
    if (!condition) return Sun; // Default icon

    const lowerCondition = condition.toLowerCase();

    if (lowerCondition.includes('sunny') || lowerCondition.includes('clear')) {
        return Sun;
    } else if (lowerCondition.includes('partly cloudy')) {
        return CloudSun;
    } else if (lowerCondition.includes('cloudy')) {
        return Cloud;
    } else if (lowerCondition.includes('rain') || lowerCondition.includes('shower')) {
        return CloudRain;
    } else if (lowerCondition.includes('wind') || lowerCondition.includes('breeze')) {
        return Wind;
    }

    return Sun; // Fallback default
};