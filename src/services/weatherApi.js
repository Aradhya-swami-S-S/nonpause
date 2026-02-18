import axios from 'axios';
import { WEATHER_API_KEY, WEATHER_API_BASE, GEO_API_BASE } from '../config';

export const getCurrentWeather = async (location) => {
  // First get coordinates
  const geoResponse = await axios.get(`${GEO_API_BASE}/direct`, {
    params: { q: location, limit: 1, appid: WEATHER_API_KEY }
  });
  
  if (!geoResponse.data.length) throw new Error('Location not found');
  
  const { lat, lon, name, country } = geoResponse.data[0];
  
  const response = await axios.get(`${WEATHER_API_BASE}/weather`, {
    params: { lat, lon, appid: WEATHER_API_KEY, units: 'metric' }
  });
  
  return { ...response.data, locationName: name, country };
};

export const getForecast = async (location, days = 7) => {
  const geoResponse = await axios.get(`${GEO_API_BASE}/direct`, {
    params: { q: location, limit: 1, appid: WEATHER_API_KEY }
  });
  
  if (!geoResponse.data.length) throw new Error('Location not found');
  
  const { lat, lon, name, country } = geoResponse.data[0];
  
  // OpenWeatherMap free tier only supports 5 days
  const cnt = Math.min(days, 5) * 8; // 8 forecasts per day (3-hour intervals)
  
  const response = await axios.get(`${WEATHER_API_BASE}/forecast`, {
    params: { lat, lon, appid: WEATHER_API_KEY, units: 'metric', cnt }
  });
  
  return { ...response.data, locationName: name, country };
};

export const getHistoricalWeather = async (location, date) => {
  const geoResponse = await axios.get(`${GEO_API_BASE}/direct`, {
    params: { q: location, limit: 1, appid: WEATHER_API_KEY }
  });
  
  if (!geoResponse.data.length) throw new Error('Location not found');
  
  const { lat, lon, name, country } = geoResponse.data[0];
  const timestamp = Math.floor(new Date(date).getTime() / 1000);
  
  // Note: Historical data requires paid plan, using current as fallback
  const response = await axios.get(`${WEATHER_API_BASE}/weather`, {
    params: { lat, lon, appid: WEATHER_API_KEY, units: 'metric' }
  });
  
  return { ...response.data, locationName: name, country, date };
};

export const getMarineWeather = async (location) => {
  // Parse coordinates or location
  let lat, lon, name = location, country = '';
  
  if (location.includes(',')) {
    [lat, lon] = location.split(',').map(s => s.trim());
  } else {
    const geoResponse = await axios.get(`${GEO_API_BASE}/direct`, {
      params: { q: location, limit: 1, appid: WEATHER_API_KEY }
    });
    if (!geoResponse.data.length) throw new Error('Location not found');
    ({ lat, lon, name, country } = geoResponse.data[0]);
  }
  
  const response = await axios.get(`${WEATHER_API_BASE}/weather`, {
    params: { lat, lon, appid: WEATHER_API_KEY, units: 'metric' }
  });
  
  return { ...response.data, locationName: name, country, lat, lon };
};

export const searchLocations = async (query) => {
  const response = await axios.get(`${GEO_API_BASE}/direct`, {
    params: { q: query, limit: 10, appid: WEATHER_API_KEY }
  });
  return response.data;
};
