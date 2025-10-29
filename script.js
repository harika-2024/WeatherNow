const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherBox = document.getElementById("weather");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temperature");
const windEl = document.getElementById("wind");
const conditionEl = document.getElementById("condition");

const getWeatherDescription = (code) => {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Rime fog",
    51: "Light drizzle",
    61: "Slight rain",
    71: "Snowfall",
    80: "Rain showers",
    95: "Thunderstorm",
  };
  return map[code] || `Weather code: ${code}`;
};

async function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    errorBox.textContent = "Please enter a city name.";
    return;
  }

  weatherBox.classList.add("hidden");
  errorBox.textContent = "";
  loading.classList.remove("hidden");

  try {
    // 1️⃣ Fetch coordinates
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city
    )}&count=1`;
    const geoResp = await fetch(geoUrl);
    if (!geoResp.ok) throw new Error("Failed to fetch location");
    const geoData = await geoResp.json();

    const location = geoData.results?.[0];
    if (!location) {
      throw new Error("City not found. Try another name.");
    }

    const { latitude, longitude, name, country } = location;

    // 2️⃣ Fetch weather data
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResp = await fetch(weatherUrl);
    if (!weatherResp.ok) throw new Error("Failed to fetch weather data");
    const weatherData = await weatherResp.json();

    const current = weatherData.current_weather;
    if (!current) throw new Error("Weather data not available.");

    // Display results
    cityNameEl.textContent = `${name}, ${country || ""}`;
    tempEl.textContent = `${Math.round(current.temperature)}°C`;
    windEl.textContent = `Wind: ${current.windspeed} km/h`;
    conditionEl.textContent = `Condition: ${getWeatherDescription(
      current.weathercode
    )}`;

    weatherBox.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    errorBox.textContent = err.message || "Something went wrong.";
  } finally {
    loading.classList.add("hidden");
  }
}

searchBtn.addEventListener("click", fetchWeather);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather();
});
