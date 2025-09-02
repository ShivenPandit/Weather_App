// Weather App JavaScript
class WeatherApp {
    constructor() {
        // Use configuration from config.js
        this.API_KEY = CONFIG.API.KEY;
        this.BASE_URL = CONFIG.API.BASE_URL;
        this.ICON_URL = CONFIG.API.ICON_URL;
        
        // Current weather data
        this.currentWeatherData = null;
        this.currentUnit = CONFIG.SETTINGS.DEFAULT_UNIT;
        
        // DOM elements
        this.locationInput = document.getElementById('locationInput');
        this.searchButton = document.getElementById('searchButton');
        this.loading = document.getElementById('loading');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.dismissError = document.getElementById('dismissError');
        this.weatherContainer = document.getElementById('weatherContainer');
        this.recentSearches = document.getElementById('recentSearches');
        this.recentList = document.getElementById('recentList');
        
        // Weather display elements
        this.locationName = document.getElementById('locationName');
        this.dateTime = document.getElementById('dateTime');
        this.temperature = document.getElementById('temperature');
        this.feelsLike = document.getElementById('feelsLike');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.weatherDescription = document.getElementById('weatherDescription');
        this.visibility = document.getElementById('visibility');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.pressure = document.getElementById('pressure');
        this.uvIndex = document.getElementById('uvIndex');
        this.windDirection = document.getElementById('windDirection');
        
        // Unit toggle buttons
        this.celsiusBtn = document.getElementById('celsiusBtn');
        this.fahrenheitBtn = document.getElementById('fahrenheitBtn');
        
        // Initialize the app
        this.init();
    }
    
    init() {
        // Event listeners
        this.searchButton.addEventListener('click', () => this.handleSearch());
        this.locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        this.dismissError.addEventListener('click', () => this.hideError());
        this.celsiusBtn.addEventListener('click', () => this.switchUnit('celsius'));
        this.fahrenheitBtn.addEventListener('click', () => this.switchUnit('fahrenheit'));
        
        // Load recent searches
        this.loadRecentSearches();
        
        // Update date/time
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 60000); // Update every minute
        
        // Check if API key is set
        this.checkApiKey();
    }
    
    checkApiKey() {
        if (!this.API_KEY || this.API_KEY === 'YOUR_API_KEY_HERE' || this.API_KEY.length < 10) {
            this.showError('Please set your OpenWeatherMap API key in the config.js file. Get your free API key from https://openweathermap.org/api');
            return false;
        }
        return true;
    }
    
    async handleSearch() {
        const location = this.locationInput.value.trim();
        
        if (!location) {
            this.showError('Please enter a city name');
            this.locationInput.classList.add('shake');
            setTimeout(() => this.locationInput.classList.remove('shake'), 500);
            return;
        }
        
        if (!this.checkApiKey()) {
            return;
        }
        
        await this.fetchWeatherData(location);
    }
    
    async fetchWeatherData(location) {
        try {
            this.showLoading();
            this.hideError();
            this.hideWeatherContainer();
            
            const url = `${this.BASE_URL}?q=${encodeURIComponent(location)}&appid=${this.API_KEY}&units=metric`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(await this.getErrorMessage(response.status));
            }
            
            const data = await response.json();
            this.currentWeatherData = data;
            
            this.displayWeatherData(data);
            this.addToRecentSearches(location);
            this.locationInput.value = '';
            
        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.showError(error.message);
        } finally {
            this.hideLoading();
        }
    }
    
    async getErrorMessage(status) {
        switch (status) {
            case 401:
                return 'Invalid API key. Please check your OpenWeatherMap API key.';
            case 404:
                return 'City not found. Please check the spelling and try again.';
            case 429:
                return 'Too many requests. Please wait a moment and try again.';
            case 500:
                return 'Weather service is temporarily unavailable. Please try again later.';
            default:
                return 'Unable to fetch weather data. Please check your internet connection and try again.';
        }
    }
    
    displayWeatherData(data) {
        // Location and date
        this.locationName.textContent = `${data.name}, ${data.sys.country}`;
        this.updateDateTime();
        
        // Main weather info
        this.updateTemperatureDisplay(data.main.temp, data.main.feels_like);
        this.weatherDescription.textContent = data.weather[0].description;
        this.weatherIcon.src = `${this.ICON_URL}${data.weather[0].icon}@2x.png`;
        this.weatherIcon.alt = data.weather[0].description;
        
        // Weather details
        this.visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
        this.humidity.textContent = `${data.main.humidity}%`;
        this.windSpeed.textContent = `${data.wind.speed} m/s`;
        this.pressure.textContent = `${data.main.pressure} hPa`;
        this.windDirection.textContent = this.getWindDirection(data.wind.deg);
        
        // UV Index (Note: not available in current weather endpoint, would need separate call)
        this.uvIndex.textContent = 'N/A';
        
        this.showWeatherContainer();
    }
    
    updateTemperatureDisplay(temp, feelsLike) {
        if (this.currentUnit === 'celsius') {
            this.temperature.textContent = Math.round(temp);
            this.feelsLike.textContent = Math.round(feelsLike);
        } else {
            const tempF = this.celsiusToFahrenheit(temp);
            const feelsLikeF = this.celsiusToFahrenheit(feelsLike);
            this.temperature.textContent = Math.round(tempF);
            this.feelsLike.textContent = Math.round(feelsLikeF);
        }
    }
    
    switchUnit(unit) {
        this.currentUnit = unit;
        
        // Update button states
        this.celsiusBtn.classList.toggle('active', unit === 'celsius');
        this.fahrenheitBtn.classList.toggle('active', unit === 'fahrenheit');
        
        // Update unit display
        const unitSymbol = unit === 'celsius' ? '°C' : '°F';
        document.querySelector('.unit').textContent = unitSymbol;
        document.querySelectorAll('.feels-like').forEach(el => {
            el.innerHTML = el.innerHTML.replace(/°[CF]/, unitSymbol);
        });
        
        // Update temperatures if we have current data
        if (this.currentWeatherData) {
            this.updateTemperatureDisplay(
                this.currentWeatherData.main.temp,
                this.currentWeatherData.main.feels_like
            );
        }
    }
    
    celsiusToFahrenheit(celsius) {
        return (celsius * 9/5) + 32;
    }
    
    getWindDirection(degrees) {
        const directions = [
            'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
            'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
        ];
        const index = Math.round(degrees / 22.5) % 16;
        return `${directions[index]} (${degrees}°)`;
    }
    
    updateDateTime() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        this.dateTime.textContent = now.toLocaleDateString('en-US', options);
    }
    
    addToRecentSearches(location) {
        let recentSearches = this.getRecentSearches();
        
        // Remove if already exists and add to beginning
        recentSearches = recentSearches.filter(search => 
            search.toLowerCase() !== location.toLowerCase()
        );
        recentSearches.unshift(location);
        
        // Keep only last 5 searches
        recentSearches = recentSearches.slice(0, 5);
        
        localStorage.setItem('weatherAppRecentSearches', JSON.stringify(recentSearches));
        this.displayRecentSearches();
    }
    
    getRecentSearches() {
        const stored = localStorage.getItem('weatherAppRecentSearches');
        return stored ? JSON.parse(stored) : [];
    }
    
    loadRecentSearches() {
        this.displayRecentSearches();
    }
    
    displayRecentSearches() {
        const recentSearches = this.getRecentSearches();
        
        if (recentSearches.length === 0) {
            this.recentSearches.style.display = 'none';
            return;
        }
        
        this.recentSearches.style.display = 'block';
        this.recentList.innerHTML = '';
        
        recentSearches.forEach(search => {
            const item = document.createElement('div');
            item.className = 'recent-item';
            item.textContent = search;
            item.addEventListener('click', () => {
                this.locationInput.value = search;
                this.handleSearch();
            });
            this.recentList.appendChild(item);
        });
    }
    
    showLoading() {
        this.loading.style.display = 'block';
        this.searchButton.disabled = true;
    }
    
    hideLoading() {
        this.loading.style.display = 'none';
        this.searchButton.disabled = false;
    }
    
    showError(message) {
        this.errorText.textContent = message;
        this.errorMessage.style.display = 'block';
        this.errorMessage.classList.add('fade-in');
    }
    
    hideError() {
        this.errorMessage.style.display = 'none';
        this.errorMessage.classList.remove('fade-in');
    }
    
    showWeatherContainer() {
        this.weatherContainer.style.display = 'block';
        this.weatherContainer.classList.add('fade-in');
    }
    
    hideWeatherContainer() {
        this.weatherContainer.style.display = 'none';
        this.weatherContainer.classList.remove('fade-in');
    }
}

// Demo mode for testing without API key
class DemoWeatherApp extends WeatherApp {
    constructor() {
        super();
        this.demoData = {
            "coord": {"lon": -0.1257, "lat": 51.5085},
            "weather": [{"id": 800, "main": "Clear", "description": "clear sky", "icon": "01d"}],
            "base": "stations",
            "main": {"temp": 22, "feels_like": 24, "temp_min": 20, "temp_max": 25, "pressure": 1013, "humidity": 65},
            "visibility": 10000,
            "wind": {"speed": 3.5, "deg": 230},
            "clouds": {"all": 0},
            "dt": 1693737600,
            "sys": {"type": 2, "id": 2075535, "country": "GB", "sunrise": 1693719180, "sunset": 1693769740},
            "timezone": 3600,
            "id": 2643743,
            "name": "London",
            "cod": 200
        };
    }
    
    checkApiKey() {
        // Override to show demo message
        if (!this.API_KEY || this.API_KEY === 'YOUR_API_KEY_HERE' || this.API_KEY.length < 10) {
            this.showError('Demo mode: Enter any city name to see sample weather data. Get your API key from https://openweathermap.org/api');
            return false;
        }
        return true;
    }
    
    async fetchWeatherData(location) {
        if (!this.API_KEY || this.API_KEY === 'YOUR_API_KEY_HERE' || this.API_KEY.length < 10) {
            // Demo mode
            this.showLoading();
            this.hideError();
            this.hideWeatherContainer();
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Customize demo data with entered location
            const demoData = { ...this.demoData };
            demoData.name = location;
            demoData.main.temp = Math.round(Math.random() * 30 + 5); // Random temp 5-35°C
            demoData.main.feels_like = demoData.main.temp + Math.round(Math.random() * 6 - 3);
            demoData.main.humidity = Math.round(Math.random() * 60 + 30); // 30-90%
            demoData.wind.speed = Math.round(Math.random() * 15 + 1); // 1-16 m/s
            
            const weatherTypes = [
                {main: "Clear", description: "clear sky", icon: "01d"},
                {main: "Clouds", description: "scattered clouds", icon: "03d"},
                {main: "Rain", description: "light rain", icon: "10d"},
                {main: "Snow", description: "light snow", icon: "13d"}
            ];
            demoData.weather[0] = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
            
            this.currentWeatherData = demoData;
            this.displayWeatherData(demoData);
            this.addToRecentSearches(location);
            this.locationInput.value = '';
            this.hideLoading();
        } else {
            // Use real API
            await super.fetchWeatherData(location);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if we have a valid API key and use appropriate class
    if (CONFIG.API.KEY && CONFIG.API.KEY !== 'YOUR_API_KEY_HERE' && CONFIG.API.KEY.length >= 10) {
        // Use the real WeatherApp with API integration
        new WeatherApp();
    } else {
        // Use DemoWeatherApp for demonstration purposes
        new DemoWeatherApp();
    }
});
