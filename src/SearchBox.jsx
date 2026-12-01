import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    console.log("API key loaded:", Boolean(API_KEY));

    const getWeatherInfo = async (city) => {
        const response = await fetch(
            `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const jsonResponse = await response.json();

        if (!response.ok) {
            throw new Error(jsonResponse.message || "Weather data not found");
        }

        return {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
        setError("");
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();

        setError("");
        setLoading(true);

        try {
            const newInfo = await getWeatherInfo(city);
            updateInfo(newInfo);
            setCity("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="searchBox">
            <form className="searchForm" onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="Enter City"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />

                <Button
                    variant="contained"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Search"}
                </Button>
            </form>

            {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                    {error}
                </Alert>
            )}
        </div>
    );
}