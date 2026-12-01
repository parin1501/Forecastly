import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./WeatherApp.css";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(null);

    let updateInfo = (result) => {
        setWeatherInfo(result);
    };

    return (
        <div className="weatherApp">
            <h1 className="appTitle">Forecastly</h1>
            <p className="appSubtitle">
                Your weather, at a glance.
            </p>

            <SearchBox updateInfo={updateInfo} />

            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    );
}