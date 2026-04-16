async function getWeather() {
  const city = document.getElementById("city").value;

  const apiKey = "4cc74a18d664c39e0ae26c03786917d0";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data); // debug

    if (data.cod === 404) {
      document.getElementById("weatherResult").innerHTML = "City not found!";
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.name}</h2>
      <p>Temperature: ${data.main.temp}°C</p>
      <p>Weather: ${data.weather[0].main}</p>
    `;
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = "Error fetching data!";
  }
}