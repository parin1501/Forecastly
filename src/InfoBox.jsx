import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import FoggyIcon from "@mui/icons-material/Foggy";

import "./InfoBox.css";

export default function InfoBox({ info }) {
    if (!info) return null;

    const weather = info.weather.toLowerCase();

    let weatherIcon;
    let imageURL;

    // Thunderstorm
    if (weather.includes("thunderstorm")) {
        weatherIcon = <ThunderstormIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=1000&q=80";
    }

    // Rain and drizzle
    else if (
        weather.includes("rain") ||
        weather.includes("drizzle")
    ) {
        weatherIcon = <WaterDropIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=1000&q=80";
    }

    // Snow
    else if (weather.includes("snow")) {
        weatherIcon = <AcUnitIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=80";
    }

    // Smoke, dust, sand and ash
    else if (
        weather.includes("smoke") ||
        weather.includes("dust") ||
        weather.includes("sand") ||
        weather.includes("ash")
    ) {
        weatherIcon = <FoggyIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1754388297848-058b77278371?auto=format&fit=crop&w=1000&q=80";
    }

    // Fog, mist and haze
    else if (
        weather.includes("mist") ||
        weather.includes("fog") ||
        weather.includes("haze")
    ) {
        weatherIcon = <FoggyIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?auto=format&fit=crop&w=1000&q=80";
    }

    // Clouds
    else if (weather.includes("cloud")) {
        weatherIcon = <CloudIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1000&q=80";
    }

    // Clear weather
    else {
        weatherIcon = <WbSunnyIcon />;
        imageURL =
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=80";
    }

    // Display temperatures to one decimal place
    const temperature = Number(info.temp).toFixed(1);
    const feelsLike = Number(info.feelsLike).toFixed(1);
    const minTemp = Number(info.tempMin).toFixed(1);
    const maxTemp = Number(info.tempMax).toFixed(1);

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card className="weatherCard">
                    <div className="weatherImageContainer">
                        <CardMedia
                            className="weatherImage"
                            image={imageURL}
                            title={info.weather}
                        />

                        <div className="weatherImageOverlay">
                            <div className="weatherCity">
                                <Typography
                                    variant="h5"
                                    component="div"
                                    className="cityTitle"
                                >
                                    {info.city}
                                </Typography>

                                <span className="cityWeatherIcon">
                                    {weatherIcon}
                                </span>
                            </div>

                            <div className="imageWeatherText">
                                {info.weather}
                            </div>
                        </div>
                    </div>

                    <CardContent className="weatherContent">
                        <div className="temperatureRow">
                            <div className="mainTemperature">
                                {temperature}
                                <span>&deg;C</span>
                            </div>

                            <div className="temperatureCaption">
                                Current temperature
                            </div>
                        </div>

                        <div className="weatherStats">
                            <div className="weatherStat">
                                <span>Humidity</span>
                                <strong>{info.humidity}%</strong>
                            </div>

                            <div className="weatherStat">
                                <span>Feels like</span>
                                <strong>{feelsLike}&deg;C</strong>
                            </div>

                            <div className="weatherStat">
                                <span>Min. temp</span>
                                <strong>{minTemp}&deg;C</strong>
                            </div>

                            <div className="weatherStat">
                                <span>Max. temp</span>
                                <strong>{maxTemp}&deg;C</strong>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}