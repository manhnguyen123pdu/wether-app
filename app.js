async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "729197cab57b4eefb6a6b8f85e1ed8de"; // 👉 Thay bằng API key OpenWeather của bạn
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    document.getElementById("cityName").textContent = data.name;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("humidity").textContent = `Độ ẩm: ${data.main.humidity}%`;
    document.getElementById("wind").textContent = `Gió: ${data.wind.speed} m/s`;
  } catch (error) {
    alert("Không tìm thấy thành phố!");
  }
}
