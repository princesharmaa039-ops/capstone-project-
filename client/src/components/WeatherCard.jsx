import '../styles/WeatherCard.css'

function WeatherCard({ data }) {
  if (!data) return <div>No data available</div>

  const getAirQualityClass = (quality) => {
    const q = quality.toLowerCase()
    if (q.includes('good')) return 'good'
    if (q.includes('moderate')) return 'moderate'
    return 'poor'
  }

  return (
    <div className="weather-card">
      <div className="city-header">
        <span>📍</span>
        <span>{data.city}</span>
      </div>

      <div className="weather-main">
        <div className="temp-display">
          <div>
            <div className="temp-value">{data.temperature}°</div>
            <div className="temp-details">
              <div>{data.airQuality}</div>
              <div style={{ fontSize: '0.9rem' }}>Feels like {data.feelsLike}°C</div>
            </div>
          </div>
        </div>
        <div className="weather-icon">☁️</div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <div className="stat-label">Max Temp</div>
          <div className="stat-value">{data.maxTemp}°C</div>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '5px' }}>
            Min: {data.minTemp}°C
          </div>
        </div>

        <div className="stat">
          <div className="stat-label">Humidity</div>
          <div className="stat-value">{data.humidity}%</div>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '5px' }}>
            Optimal range
          </div>
        </div>

        <div className="stat">
          <div className="stat-label">Wind Speed</div>
          <div className="stat-value">{data.windSpeed} m/s</div>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '5px' }}>
            Direction: {data.windDirection}°
          </div>
        </div>

        <div className="stat">
          <div className="stat-label">Pressure</div>
          <div className="stat-value">{data.pressure} hPa</div>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '5px' }}>
            Atmospheric
          </div>
        </div>
      </div>

      <div className="air-quality-badge" style={{
        background: getAirQualityClass(data.airQuality) === 'good' 
          ? 'linear-gradient(135deg, #00d84d, #4ade80)'
          : getAirQualityClass(data.airQuality) === 'moderate'
          ? 'linear-gradient(135deg, #ff6b00, #ff9500)'
          : 'linear-gradient(135deg, #ff0000, #dc2626)'
      }}>
        Air Quality Index: {data.airQualityIndex}
      </div>

      <div className="forecast-section">
        <div className="forecast-title">
          <span>PM2.5 Forecast</span>
          <span>Fine particulate matter (next 24h)</span>
        </div>
        <div className="forecast-bar">
          <div 
            className="forecast-bar-fill"
            style={{ width: `${(data.pm25 / 100) * 100}%` }}
          ></div>
        </div>
        <div style={{ marginTop: '8px', fontSize: '0.9rem' }}>
          {data.pm25} μg/m³
        </div>
      </div>

      <div className="forecast-section">
        <div className="forecast-title">
          <span>NO2 Forecast</span>
          <span>Nitrogen dioxide (next 24h)</span>
        </div>
        <div className="forecast-bar">
          <div 
            className="forecast-bar-fill"
            style={{ width: `${(data.no2 / 20) * 100}%` }}
          ></div>
        </div>
        <div style={{ marginTop: '8px', fontSize: '0.9rem' }}>
          {data.no2} μg/m³
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
