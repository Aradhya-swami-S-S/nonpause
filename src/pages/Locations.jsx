import { useState } from 'react';
import { searchLocations } from '../services/weatherApi';

function Locations() {
  const [query, setQuery] = useState('');
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (query.length < 3) {
      setError('Please enter at least 3 characters');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await searchLocations(query);
      setLocations(data);
    } catch (err) {
      setError(err.message || 'Failed to search locations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page glass">
      <h1>Location Search</h1>
      <p style={{ marginBottom: '20px', opacity: 0.9 }}>
        Search for cities, regions, IPs, or zip codes
      </p>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city, region, IP, or zip code..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
      </div>
      <button onClick={handleSearch}>Search</button>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {locations.length > 0 && (
        <div className="weather-info" style={{ marginTop: '30px' }}>
          {locations.map((loc, idx) => (
            <div key={idx} className="info-item">
              <h3>{loc.name}</h3>
              <p>{loc.state || ''}</p>
              <p>{loc.country}</p>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                Lat: {loc.lat}, Lon: {loc.lon}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Locations;
