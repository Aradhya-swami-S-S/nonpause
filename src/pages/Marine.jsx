import { useState } from 'react';
import { getMarineWeather } from '../services/weatherApi';

function Marine() {
  const [location, setLocation] = useState('48.8567,2.3508');
  const [marine, setMarine] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMarine = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMarineWeather(location);
      setMarine(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch marine weather');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page glass">
      <h1>Marine Weather</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter coordinates (lat,lon) or location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && fetchMarine()}
        />
      </div>
      <button onClick={fetchMarine}>Get Marine Weather</button>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {marine && (
        <div>
          <div className="weather-card">
            <h2>{marine.locationName || 'Marine Location'}, {marine.country}</h2>
            <p>Coordinates: {marine.lat}, {marine.lon}</p>
          </div>
          <div className="weather-card glass" style={{ marginTop: '20px' }}>
            <h3>Current Marine Conditions</h3>
            <div className="weather-info">
              <div className="info-item">
                <h3>Temperature</h3>
                <p>{marine.main.temp}°C</p>
              </div>
              <div className="info-item">
                <h3>Feels Like</h3>
                <p>{marine.main.feels_like}°C</p>
              </div>
              <div className="info-item">
                <h3>Condition</h3>
                <p>{marine.weather[0].description}</p>
              </div>
              <div className="info-item">
                <h3>Wind Speed</h3>
                <p>{marine.wind.speed} m/s ({(marine.wind.speed * 3.6).toFixed(1)} km/h)</p>
              </div>
              <div className="info-item">
                <h3>Wind Direction</h3>
                <p>{marine.wind.deg}°</p>
              </div>
              <div className="info-item">
                <h3>Humidity</h3>
                <p>{marine.main.humidity}%</p>
              </div>
              <div className="info-item">
                <h3>Pressure</h3>
                <p>{marine.main.pressure} hPa</p>
              </div>
              <div className="info-item">
                <h3>Visibility</h3>
                <p>{(marine.visibility / 1000).toFixed(1)} km</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marine;
