import React, { useState, useEffect } from 'react';
import './App.css';

function App() {

  const API_KEY = 'c4080c678b1a4975b3d150322251909';

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState({});
  const [loading, setLoading] = useState(true);

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(city);
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=no&alerts=no`)
      .then(response => response.json())
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(error => console.error('Error fetching city weather data:', error));
  };

  return (
    <>
      <img src="/weather.webp" width={250} height={300}/>
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <div className="card">
          <hr />
          <label>
            City: <input name="City" value={city} onChange={handleCityChange}/>
          </label>
          <button type="submit">Check Weather</button>
        </div>
      </form>

      {loading
        ? <div>Enter a city...</div>
        : ( 
          <> 
            <div>{weather.location.name}, {weather.location.region}, {weather.location.country}</div>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Low temp.</th>
                  <th>Avg. temp.</th>
                  <th>High temp.</th>
                  <th>Chance of rain</th>
                  <th>Current condition</th>
                </tr>
              </thead>
              <tbody>
                {weather.forecast && weather.forecast.forecastday.map(day => (
                  <tr key={day.date}>
                    <td>{day.date}</td>
                    <td>{day.day.mintemp_f}</td>
                    <td>{day.day.avgtemp_f}</td>
                    <td>{day.day.maxtemp_f}</td>
                    <td>{day.day.daily_chance_of_rain}</td>
                    <td>{day.day.condition.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )
      }
    </>
  )
}

export default App;