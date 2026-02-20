import './App.css';
import Search from './components/search/search';
import Forcast from './components/forcast/forcast';
import CurrentWeather from './components/current-weather/current-weather';
import { WEATHER_API_URL, WEATHER_API_KEY } from './api';
import { useState } from 'react';

function App() {

  const [currentweather, setCurrentWeather] = useState(null);
  const [forecast, setforecast] = useState(null);
  const handleOnSearchChange =(searchData)=>{
  const [lat, lon] = searchData.value.split(",");

  const CurrentWeatherfetch = fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
   const forecastfetch = fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);

       Promise.all([CurrentWeatherfetch,forecastfetch])
       .then(async(response)=> {
          const currentResponse = await response[0].json();
          const forecastResponse = await response[1].json();

          setCurrentWeather ({ city: searchData.label, ...currentResponse});
          setforecast({ city: searchData.label, ...forecastResponse});

       })
       .catch((err)=> console.log(err));

  }
  console.log(currentweather);
  console.log(forecast);


  return (
    <div className="container">
      <Search onSearchChange={handleOnSearchChange}/>
      {currentweather && <CurrentWeather data={currentweather}/>}
      {forecast && <Forcast data={forecast}/>}
    </div>
  );
}

export default App;
