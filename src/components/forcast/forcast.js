import { Accordion, AccordionItem, AccordionItemButton, AccordionItemHeading, AccordionItemPanel } from "react-accessible-accordion";
import './forcast.css'

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednsaday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const Forcast = ({data})=>{
    const dayInAWeek = new Date().getDay();
    const forcastdays = WEEK_DAYS.slice(dayInAWeek, WEEK_DAYS.length).concat(WEEK_DAYS.slice(0, dayInAWeek));
    


return (
    <>
    <label className="title">Daily Weather Forcast</label>
    <Accordion allowZeroExpanded>
        {data.list.splice(0, 7).map((item, index) =>(
            <AccordionItem key={index}>
                <AccordionItemHeading>
                    <AccordionItemButton>
                        <div className="daily-item">
                            <img alt="wearther" className="icon-small" src={`icons/${item.weather[0].icon}.png`}/>
                            <label className="days">{forcastdays[index]}</label>
                             <label className="description">{item.weather[0].description}</label>
                              <label className="min_max">{Math.round(item.main.temp_min)}°C / {Math.round(item.main.temp_max)}°C</label>
                        </div>
                    </AccordionItemButton>
                </AccordionItemHeading>
                <AccordionItemPanel>
                    <div className="daily-details-grid">
                       <div className="daily-details-grid-item">
                           <label>pressure: </label>
                           <label className="leo">{item.main.pressure} hPa</label>
                       </div>
                        <div className="daily-details-grid-item">
                           <label className="leoneal">Humidity: </label>
                           <label>{item.main.humidity}%</label>
                       </div>
                        <div className="daily-details-grid-item">
                           <label>clouds: </label>
                           <label className="leo">{item.clouds.all}%</label>
                       </div>
                        <div className="daily-details-grid-item">
                           <label className="leoneal">Feels like: </label>
                           <label>{Math.round(item.main.feels_like)}°C</label>
                       </div>
                       <div className="daily-details-grid-item">
                           <label>sea level: </label>
                           <label  className="leo">{item.main.sea_level} hPa</label>
                       </div>
                        <div className="daily-details-grid-item">
                           <label className="leoneal">wind speed: </label>
                           <label>{Math.round(item.wind.speed)} m/s</label>
                       </div>
                       
                    </div>
                </AccordionItemPanel>
            </AccordionItem>
        )) }

    </Accordion>
    </>
)
}
export default Forcast;