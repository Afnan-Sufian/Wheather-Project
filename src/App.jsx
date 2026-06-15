import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loading from "./components/Loading";
import Error from "./components/Error";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="container">
      <h1>Weather App</h1>

      <SearchBar
        setWeather={setWeather}
        setLoading={setLoading}
        setError={setError}
      />

      {loading && <Loading />}

      {error && <Error message={error} />}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;