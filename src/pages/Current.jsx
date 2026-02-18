import { useState, useEffect } from 'react';
import { getCurrentWeather, searchLocations } from '../services/weatherApi';

function Current() {
  const [location, setLocation] = useState('London');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    fetchWeather('London');
  }, []);

  const fetchWeather = async (loc) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCurrentWeather(loc);
      setWeather(data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value) => {
    setLocation(value);
    if (value.length > 2) {
      try {
        const results = await searchLocations(value);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (err) {
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const selectLocation = (loc) => {
    setLocation(loc.name + ', ' + loc.country);
    setShowSuggestions(false);
    fetchWeather(loc.name + ', ' + loc.country);
  };

  return (
    <div className="page glass">
      <h1>Current Weather</h1>
      <div className="search-box" style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Search location (city, region, IP, zip code)..."
          value={location}
          onChange={(e) => handleSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && fetchWeather(location)}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map((loc, idx) => (
              <div
                key={idx}
                className="suggestion-item"
                onClick={() => selectLocation(loc)}
              >
                {loc.name}, {loc.state && `${loc.state}, `}{loc.country}
              </div>
            ))}
          </div>
        )}
      </div>
      <button onClick={() => fetchWeather(location)}>Get Weather</button>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.locationName}, {weather.country}</h2>
          <p>{new Date(weather.dt * 1000).toLocaleString()}</p>
          <div className="weather-info">
            <div className="info-item">
              <h3>Temperature</h3>
              <p>{weather.main.temp}°C / {(weather.main.temp * 9/5 + 32).toFixed(1)}°F</p>
            </div>
            <div className="info-item">
              <h3>Condition</h3>
              <p>{weather.weather[0].description}</p>
              <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" />
            </div>
            <div className="info-item">
              <h3>Feels Like</h3>
              <p>{weather.main.feels_like}°C</p>
            </div>
            <div className="info-item">
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>
            <div className="info-item">
              <h3>Wind</h3>
              <p>{weather.wind.speed} m/s ({(weather.wind.speed * 3.6).toFixed(1)} km/h)</p>
            </div>
            <div className="info-item">
              <h3>Pressure</h3>
              <p>{weather.main.pressure} hPa</p>
            </div>
            <div className="info-item">
              <h3>Visibility</h3>
              <p>{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>
            <div className="info-item">
              <h3>Cloudiness</h3>
              <p>{weather.clouds.all}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Current;
