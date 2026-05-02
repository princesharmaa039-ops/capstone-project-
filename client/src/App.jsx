import { useState, useEffect } from 'react'
import axios from 'axios'
import WeatherCard from './components/WeatherCard'
import CitySearch from './components/CitySearch'
import './App.css'

function App() {
  const [selectedCity, setSelectedCity] = useState('Delhi')
  const [weatherData, setWeatherData] = useState(null)
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_URL = 'http://localhost:5000/api'

  useEffect(() => {
    fetchCities()
    fetchWeatherData('Delhi')
  }, [])

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${API_URL}/cities`)
      setCities(response.data)
    } catch (err) {
      console.error('Error fetching cities:', err)
    }
  }

  const fetchWeatherData = async (city) => {
    try {
      setLoading(true)
      setError(null)
      console.log(`Fetching data for city: ${city}`)
      console.log(`API URL: ${API_URL}/city/${city}`)
      
      const response = await axios.get(`${API_URL}/city/${city}`, {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      console.log('Response received:', response.data)
      setWeatherData(response.data)
      setSelectedCity(city)
    } catch (err) {
      console.error('Error details:', err)
      console.error('Error response:', err.response?.data)
      console.error('Error status:', err.response?.status)
      setError(`Failed to fetch data for ${city}. ${err.response?.data?.error || err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleCitySearch = (city) => {
    fetchWeatherData(city)
  }

  const handleCitySelect = (city) => {
    fetchWeatherData(city)
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>
            <div className="logo">⚡</div>
            EcoMonitor
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', marginTop: '5px' }}>
            Smart City Environmental Dashboard
          </p>
        </div>
        <CitySearch onSearch={handleCitySearch} />
      </header>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading environmental data...</div>
      ) : weatherData ? (
        <>
          <div className="dashboard">
            <WeatherCard data={weatherData} />
          </div>

          <div className="cities-list">
            {cities.map((city) => (
              <button
                key={city}
                className={`city-btn ${selectedCity === city ? 'active' : ''}`}
                onClick={() => handleCitySelect(city)}
              >
                 {city}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="loading">No data available</div>
      )}
    </div>
  )
}

export default App
