// Clock Function
function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    document.getElementById("clock").textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();


const apiKey = "fb15db6a0ec659e870d446f66fb1a736"; //Api Key for weather from openweathermap

document.getElementById('weatherForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const city = document.getElementById('cityInput').value.trim();
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    document.getElementById('weatherResult').textContent = "Loading...";

    fetch(url)
        .then(resp => resp.json())
        .then(data => {
            if(data.cod !== 200) {
                document.getElementById('weatherResult').textContent = "City not found!";
                return;
            }
            const { main, weather } = data;
            const result = `
                <strong>${data.name}</strong><br>
                ${weather[0].main} (${weather[0].description})<br>
                Temperature: ${main.temp}°C<br>
                Humidity: ${main.humidity}%<br>
            `;
            document.getElementById('weatherResult').innerHTML = result;
        })
        .catch(() => {
            document.getElementById('weatherResult').textContent = "Error loading weather data.";
        });
});
