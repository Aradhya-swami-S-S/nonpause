import { useState, useEffect } from 'react';
import { getForecast } from '../services/weatherApi';

function Forecast() {
  const [location, setLocation] = useState('London');
  const [days, setDays] = useState(7);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchForecast('London', 7);
  }, []);

  const fetchForecast = async (loc, numDays) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getForecast(loc, numDays);
      // Group forecasts by day
      const dailyForecasts = {};
      data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        if (!dailyForecasts[date]) {
          dailyForecasts[date] = [];
        }
        dailyForecasts[date].push(item);
      });
      setForecast({ ...data, dailyForecasts });
    } catch (err) {
      setError(err.message || 'Failed to fetch forecast');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page glass">
      <h1>Weather Forecast</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && fetchForecast(location, days)}
        />
      </div>
      <div className="date-inputs">
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          style={{
            padding: '10px 15px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.2)',
            color: '#fff',
            border: 'none',
            outline: 'none'
          }}
        >
          <option value={1}>1 Day</option>
          <option value={3}>3 Days</option>
          <option value={5}>5 Days</option>
        </select>
        <button onClick={() => fetchForecast(location, days)}>Get Forecast</button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {forecast && (
        <div>
          <div className="weather-card">
            <h2>{forecast.locationName}, {forecast.country}</h2>
            <p>Forecast for next {days} days</p>
          </div>
          <div className="forecast-grid">
            {Object.entries(forecast.dailyForecasts).map(([date, items]) => {
              const dayData = items[0];
              const temps = items.map(i => i.main.temp);
              const maxTemp = Math.max(...temps);
              const minTemp = Math.min(...temps);
              
              return (
                <div key={date} className="forecast-item glass">
                  <h3>{new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</h3>
                  <img src={`https://openweathermap.org/img/wn/${dayData.weather[0].icon}@2x.png`} alt={dayData.weather[0].description} />
                  <p>{dayData.weather[0].description}</p>
                  <p><strong>{maxTemp.toFixed(1)}°C</strong> / {minTemp.toFixed(1)}°C</p>
                  <p>Humidity: {dayData.main.humidity}%</p>
                  <p>Wind: {dayData.wind.speed} m/s</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Forecast;
