const apiKey = "https://api.openweathermap.org/data/2.5/weather?q=";
const apiKeyValue = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key

document.getElementById("searchBtn").addEventListener("click", getWeather);

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherInfo = document.getElementById("weatherInfo");

  if (city === "") {
    weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  fetch(`${apiKey}${city}&appid=${apiKeyValue}&units=metric`)
    .then((response) => response.json())
    .then((data) => {
      if (data.cod === "404") {
        weatherInfo.innerHTML = "<p>City not found. Try again.</p>";
        return;
      }

      const temp = data.main.temp;
      const weather = data.weather[0].description;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      weatherInfo.innerHTML = `
        <h3>${data.name}</h3>
        <p>🌡️ Temperature: ${temp} °C</p>
        <p>☁️ Weather: ${weather}</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>🌬️ Wind Speed: ${wind} m/s</p>
      `;
    })
    .catch(() => {
      weatherInfo.innerHTML = "<p>Error fetching data. Try again later.</p>";
    });
}