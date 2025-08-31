import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weatherData }) => {
  const {
    name,
    main: { temp, feels_like, humidity, pressure },
    weather,
    wind: { speed },
    visibility,
    sys: { country, sunrise, sunset }
  } = weatherData;

  const weatherMain = weather[0];
  
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getBackgroundClass = (weatherMain) => {
    const main = weatherMain.toLowerCase();
    if (main.includes('clear')) return 'clear';
    if (main.includes('cloud')) return 'cloudy';
    if (main.includes('rain')) return 'rainy';
    if (main.includes('snow')) return 'snowy';
    if (main.includes('thunder')) return 'stormy';
    if (main.includes('mist') || main.includes('fog')) return 'misty';
    return 'default';
  };

  return (
    <div className={`weather-card ${getBackgroundClass(weatherMain.main)}`}>
      <div className="weather-header">
        <div className="location">
          <h2>{name}, {country}</h2>
          <p className="date">{new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="temperature">
            <span className="temp-value">{Math.round(temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="weather-info">
            <img 
              src={getWeatherIcon(weatherMain.icon)} 
              alt={weatherMain.description}
              className="weather-icon"
            />
            <div>
              <p className="weather-description">{weatherMain.description}</p>
              <p className="feels-like">Feels like {Math.round(feels_like)}°C</p>
            </div>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-grid">
          <div className="detail-item">
            <div className="detail-icon">💧</div>
            <div className="detail-info">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{humidity}%</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">🌪️</div>
            <div className="detail-info">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{speed} m/s</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">🌡️</div>
            <div className="detail-info">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{pressure} hPa</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">👁️</div>
            <div className="detail-info">
              <span className="detail-label">Visibility</span>
              <span className="detail-value">{visibility / 1000} km</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">🌅</div>
            <div className="detail-info">
              <span className="detail-label">Sunrise</span>
              <span className="detail-value">{formatTime(sunrise)}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">🌇</div>
            <div className="detail-info">
              <span className="detail-label">Sunset</span>
              <span className="detail-value">{formatTime(sunset)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
