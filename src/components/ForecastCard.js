import React from 'react';
import './ForecastCard.css';

const ForecastCard = ({ forecast }) => {
  const {
    dt,
    main: { temp_min, temp_max, humidity },
    weather,
    wind: { speed }
  } = forecast;

  const weatherMain = weather[0];
  
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="forecast-card">
      <div className="forecast-date">
        {formatDate(dt)}
      </div>
      
      <div className="forecast-weather">
        <img 
          src={getWeatherIcon(weatherMain.icon)} 
          alt={weatherMain.description}
          className="forecast-icon"
        />
        <p className="forecast-description">{weatherMain.main}</p>
      </div>

      <div className="forecast-temps">
        <span className="temp-max">{Math.round(temp_max)}°</span>
        <span className="temp-min">{Math.round(temp_min)}°</span>
      </div>

      <div className="forecast-details">
        <div className="forecast-detail">
          <span className="detail-icon">💧</span>
          <span>{humidity}%</span>
        </div>
        <div className="forecast-detail">
          <span className="detail-icon">🌪️</span>
          <span>{Math.round(speed)} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;
