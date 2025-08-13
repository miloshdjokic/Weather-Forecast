async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherDiv = document.getElementById("weather");

  if (!city) {
    alert("Unesi naziv grada!");
    return;
  }

  weatherDiv.innerHTML = `<p>⏳ Učitavanje...</p>`;

  try {
    // Geokodiranje grada
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=sr&format=json`);
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      weatherDiv.innerHTML = `<p>⚠️ Grad nije pronađen.</p>`;
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Vremenska prognoza
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`);
    const weatherData = await weatherRes.json();

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;
    const code = weatherData.current_weather.weathercode;

    const descriptions = {
      0: "Vedro nebo",
      1: "Pretežno vedro",
      2: "Delimično oblačno",
      3: "Oblačno",
      45: "Magla",
      48: "Magla sa injem",
      51: "Slaba kiša",
      61: "Kiša",
      71: "Sneg",
      80: "Pljuskovi",
      95: "Grmljavina"
    };

    const desc = descriptions[code] || "Nepoznat uslov";

    weatherDiv.innerHTML = `
      <h2>${name}, ${country}</h2>
      <div class="temp">${temp}°C</div>
      <div class="desc">${desc}</div>
      <div class="wind">💨 Vetar: ${wind} km/h</div>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p>❌ Greška pri učitavanju podataka.</p>`;
  }
}