# Weather App

A comprehensive web-based weather application that allows users to check current weather conditions for any location worldwide.

## 🌟 Features

- **Real-time Weather Data**: Get current weather conditions from OpenWeatherMap API
- **User-friendly Interface**: Clean, modern design with responsive layout
- **Temperature Units**: Switch between Celsius and Fahrenheit
- **Detailed Information**: Temperature, humidity, wind speed, pressure, and more
- **Recent Searches**: Quick access to previously searched locations
- **Error Handling**: Comprehensive error handling with helpful messages
- **Mobile Responsive**: Works perfectly on all device sizes

## 🚀 Quick Start

### 1. Get API Key
- Visit [OpenWeatherMap](https://openweathermap.org/api)
- Sign up for a free account
- Get your API key from the dashboard

### 2. Configure API Key
- Open `config.js`
- Replace `YOUR_API_KEY_HERE` with your actual API key:
```javascript
KEY: 'your_actual_api_key_here',
```

### 3. Run the App
- **Option 1**: Open `index.html` directly in your browser
- **Option 2**: Serve via web server for best results:
  ```bash
  # Using Python
  python -m http.server 8080
  
  # Using Node.js (if installed)
  npx http-server -p 8080
  
  # Using PHP
  php -S localhost:8080
  ```

## 📁 Project Files

- **`index.html`** - Main HTML structure
- **`style.css`** - All styling and responsive design
- **`script.js`** - JavaScript functionality and API integration
- **`config.js`** - Configuration settings (API key, preferences)
- **`favicon.svg`** - App icon
- **`manifest.json`** - PWA manifest for mobile installation
- **`README.md`** - This documentation

## 🎯 How to Use

1. Enter a city name in the search field (e.g., "London", "New York")
2. Click "Get Weather" or press Enter
3. View comprehensive weather information
4. Toggle between °C and °F using the unit buttons
5. Click recent searches for quick access

## � Configuration

Edit `config.js` to customize:
- API settings
- Default temperature unit
- UI preferences
- Error message timeouts

---

**Weather App** - Built with HTML, CSS, and JavaScript. Data provided by OpenWeatherMap API.---

**Note**: This weather app is designed as a learning project and demonstrates best practices for web development, API integration, and responsive design.
