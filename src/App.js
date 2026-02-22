import './App.css';
import Search from './components/search/search';
import Forcast from './components/forcast/forcast';
import CurrentWeather from './components/current-weather/current-weather';
import { WEATHER_API_URL, WEATHER_API_KEY } from './api';
import { useState } from 'react';

function App() {
  const [currentweather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const handleOnSearchChange = (searchData) => {
    const [lat, lon] = searchData.value.split(",");

    const currentWeatherFetch = fetch(
      `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );

    const forecastFetch = fetch(
      `${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );

    Promise.all([currentWeatherFetch, forecastFetch])
      .then(async (response) => {
        const currentResponse = await response[0].json();
        const forecastResponse = await response[1].json();

        setCurrentWeather({ city: searchData.label, ...currentResponse });
        setForecast({ city: searchData.label, ...forecastResponse });
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="app-wrapper">
      <div className="overlay">
        <div className="container">
          <h1 className="app-title">Weather Forecast App</h1>

          <Search onSearchChange={handleOnSearchChange} />

          <div className="weather-grid">
            {currentweather && <CurrentWeather data={currentweather} />}
            {forecast && <Forcast data={forecast} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;