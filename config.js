// Weather App Configuration
const CONFIG = {
    // API Configuration
    API: {
        // Get your free API key from: https://openweathermap.org/api
        KEY: '3b2615ff9c4c3c7c56923b92ebe4b142',
        BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
        ICON_URL: 'https://openweathermap.org/img/wn/',
        TIMEOUT: 10000 // 10 seconds
    },
    
    // App Settings
    SETTINGS: {
        DEFAULT_UNIT: 'celsius', // 'celsius' or 'fahrenheit'
        MAX_RECENT_SEARCHES: 5,
        AUTO_UPDATE_INTERVAL: 300000, // 5 minutes in milliseconds
        ENABLE_GEOLOCATION: true,
        ENABLE_NOTIFICATIONS: false
    },
    
    // UI Configuration
    UI: {
        ANIMATION_DURATION: 500, // milliseconds
        LOADING_MIN_DISPLAY: 800, // minimum loading display time
        ERROR_AUTO_DISMISS: 5000, // auto dismiss errors after 5 seconds
        SEARCH_DEBOUNCE: 300 // debounce search input
    },
    
    // Color Themes (for future enhancement)
    THEMES: {
        DEFAULT: {
            primary: '#74b9ff',
            secondary: '#0984e3',
            accent: '#00b894',
            background: 'linear-gradient(135deg, #74b9ff, #0984e3, #a29bfe, #6c5ce7)'
        },
        DARK: {
            primary: '#2d3436',
            secondary: '#636e72',
            accent: '#00cec9',
            background: 'linear-gradient(135deg, #2d3436, #636e72, #74b9ff, #0984e3)'
        },
        SUNSET: {
            primary: '#fd79a8',
            secondary: '#e84393',
            accent: '#fdcb6e',
            background: 'linear-gradient(135deg, #fd79a8, #e84393, #fdcb6e, #e17055)'
        }
    },
    
    // Error Messages
    MESSAGES: {
        NO_API_KEY: 'Please set your OpenWeatherMap API key in config.js',
        INVALID_LOCATION: 'Please enter a valid city name',
        NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
        API_LIMIT: 'API request limit reached. Please try again later.',
        LOCATION_NOT_FOUND: 'Location not found. Please check spelling and try again.',
        GEOLOCATION_DENIED: 'Location access denied. Please enable location services.',
        TIMEOUT_ERROR: 'Request timeout. Please try again.',
        UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.'
    }
};

// Export configuration for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
