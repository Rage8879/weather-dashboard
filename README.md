# Weather Dashboard

A responsive React application that fetches and displays weather data from the OpenWeatherMap API based on user input.

## Features

- **Real-time Weather Data**: Get current weather information for any city worldwide
- **5-Day Forecast**: View upcoming weather predictions
- **Geolocation Support**: Automatically detects your location for instant weather info
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern, clean interface with weather-based dynamic backgrounds
- **Comprehensive Weather Details**: Temperature, humidity, wind speed, pressure, visibility, sunrise/sunset times

## Technologies Used

- **React**: Frontend framework
- **Axios**: HTTP client for API requests
- **OpenWeatherMap API**: Weather data source
- **CSS3**: Styling with modern features like Grid, Flexbox, and animations
- **HTML5 Geolocation API**: Location detection

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd weather-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. **Set up your API key**:
   - Sign up for a free account at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your API key from the dashboard
   - Open `src/App.js` and replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## API Configuration

The application uses the OpenWeatherMap API with the following endpoints:

- **Current Weather**: `https://api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast**: `https://api.openweathermap.org/data/2.5/forecast`

**To get your API key:**
1. Visit [OpenWeatherMap API](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key and replace `'YOUR_API_KEY_HERE'` in `src/App.js`

**Note:** The free tier includes up to 1,000 API calls per day, which is sufficient for development and testing.

## Features in Detail

### Search Functionality
- Search by city name
- Real-time validation and error handling
- Loading states with spinner animations

### Weather Display
- Current temperature with "feels like" temperature
- Weather condition with appropriate icons
- Detailed weather metrics in an organized grid layout
- Dynamic background colors based on weather conditions

### 5-Day Forecast
- Daily weather predictions
- High and low temperatures
- Weather icons and conditions
- Wind speed and humidity for each day

### Responsive Design
- Mobile-first approach
- Breakpoints for tablets and desktop
- Touch-friendly interface
- Optimized for various screen sizes

## File Structure

```
src/
├── components/
│   ├── SearchBar.js          # Search input component
│   ├── SearchBar.css         # Search bar styles
│   ├── WeatherCard.js        # Main weather display
│   ├── WeatherCard.css       # Weather card styles
│   ├── ForecastCard.js       # Individual forecast item
│   └── ForecastCard.css      # Forecast card styles
├── App.js                    # Main application component
├── App.css                   # Global app styles
├── index.js                  # React entry point
└── index.css                 # Global CSS styles
```

## Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- **Weather Maps**: Integration with weather maps
- **Weather Alerts**: Notifications for severe weather
- **Historical Data**: Past weather information
- **Multiple Locations**: Save and switch between favorite cities
- **Dark Mode**: Toggle between light and dark themes
- **Weather Charts**: Graphical representation of weather trends

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
