import "./current-weather.css"

const CurrentWeather = ({data})=>{
    return(
        <div className="weather">
            <div className="top">
                <div>
                <p className="city">{data.city}</p>
                <p className="weather-description">{data.weather[0].description}</p>
                </div>           
            <img src={`icons/${data.weather[0].icon}.png`} className="weather-icon" alt="weather" />
            </div>
            <div className="bottom">
                <p className="temprature">{Math.round(data.main.temp)}°C</p>
                <div className="details">
                    <div className="parameter-row">
                        <span className="parameter-label-titlt">###  Details  ###</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">~ Feels like</span>
                        <span className="parameter-value">{Math.round(data.main.feels_like)}°C</span>
                    </div>
                     <div className="parameter-row">
                        <span className="parameter-label">~ Wind speed</span>
                        <span className="parameter-value">{Math.round(data.wind.speed)} m/s</span>
                    </div>
                    <div className="parameter-row">
                        <span className="parameter-label">~ Wind degree</span>
                        <span className="parameter-value">{Math.round(data.wind.deg)}°</span>
                    </div>
                     <div className="parameter-row">
                        <span className="parameter-label">~ Humidity</span>
                        <span className="parameter-value">{Math.round(data.main.humidity)}%</span>
                    </div>
                     <div className="parameter-row">
                        <span className="parameter-label">~ Pressure</span>
                        <span className="parameter-value">{Math.round(data.main.pressure)} hpa</span>
                    </div>
                     <div className="parameter-row">
                        <span className="parameter-label">~ Latitude</span>
                        <span className="parameter-value">{Math.round(data.coord.lon)}°</span>
                    </div>
                     <div className="parameter-row">
                        <span className="parameter-label">~ longitude</span>
                        <span className="parameter-value">{Math.round(data.coord.lat)}°</span>
                    </div>
                </div>
            </div>
    
        </div>
    )
}

export default CurrentWeather;