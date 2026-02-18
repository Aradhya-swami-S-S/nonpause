import { useState } from 'react';
import { getHistoricalWeather } from '../services/weatherApi';

function Historical() {
  const [location, setLocation] = useState('London');
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistorical = async () => {
    if (!date) {
      setError('Please select a date');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await getHistoricalWeather(location, date);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch historical weather. Note: Historical data requires a paid API plan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page glass">
      <h1>Historical Weather</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="date-inputs">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
        />
        <button onClick={fetchHistorical}>Get Historical Data</button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {weather && (
        <div>
          <div className="weather-card">
            <h2>{weather.locationName}, {weather.country}</h2>
            <p>Data for {date} (Note: Free API shows current data)</p>
          </div>
          <div className="weather-card glass" style={{ marginTop: '20px' }}>
            <h3>{new Date(weather.dt * 1000).toLocaleDateString()}</h3>
            <div className="weather-info">
              <div className="info-item">
                <h3>Temperature</h3>
                <p>{weather.main.temp}°C</p>
              </div>
              <div className="info-item">
                <h3>Feels Like</h3>
                <p>{weather.main.feels_like}°C</p>
              </div>
              <div className="info-item">
                <h3>Min Temperature</h3>
                <p>{weather.main.temp_min}°C</p>
              </div>
              <div className="info-item">
                <h3>Max Temperature</h3>
                <p>{weather.main.temp_max}°C</p>
              </div>
              <div className="info-item">
                <h3>Condition</h3>
                <p>{weather.weather[0].description}</p>
              </div>
              <div className="info-item">
                <h3>Wind Speed</h3>
                <p>{weather.wind.speed} m/s</p>
              </div>
              <div className="info-item">
                <h3>Humidity</h3>
                <p>{weather.main.humidity}%</p>
              </div>
              <div className="info-item">
                <h3>Pressure</h3>
                <p>{weather.main.pressure} hPa</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Historical;
