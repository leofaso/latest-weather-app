import "./forcast.css";

const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const Forcast = ({ data }) => {
  const dayInAWeek = new Date().getDay();

  // Map unique dates (YYYY-MM-DD) to one item per day
  const uniqueDays = [];
  const dailyData = [];

  data.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0]; // get YYYY-MM-DD
    if (!uniqueDays.includes(date)) {
      uniqueDays.push(date);
      dailyData.push(item);
    }
  });

  // Build weekday labels starting from today
  const forecastDays = WEEK_DAYS
    .slice(dayInAWeek)
    .concat(WEEK_DAYS.slice(0, dayInAWeek));

  return (
    <div className="forecast-wrapper">
      <h2 className="title">7-Day Forecast</h2>

      <div className="forecast-grid">
        {dailyData.slice(0, 7).map((item, index) => (
          <div className="forecast-card" key={index}>
            <h3>{forecastDays[index]}</h3>

            <img
              src={`icons/${item.weather[0].icon}.png`}
              alt={item.weather[0].description}
              className="icon-small"
            />

            <p className="desc">{item.weather[0].description}</p>

            <p className="temp">
              {Math.round(item.main.temp_min)}° / {Math.round(item.main.temp_max)}°
            </p>

            <div className="mini-details">
              <span>💧 {item.main.humidity}%</span>
              <span>🌬 {Math.round(item.wind.speed)} m/s</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forcast;