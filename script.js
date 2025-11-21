async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "YOUR_API_KEY";   // <-- Yaha apna API key daalo

    if (city.trim() === "") {
        alert("Please enter a city name!");
        return;
    }

    const url = 'https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric';

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod == "404") {
            document.getElementById("weatherResult").innerHTML = "<p>City not found!</p>";
            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p><b>Temperature:</b> ${data.main.temp}°C</p>
            <p><b>Feels Like:</b> ${data.main.feels_like}°C</p>
            <p><b>Weather:</b> ${data.weather[0].description}</p>
            <p><b>Humidity:</b> ${data.main.humidity}%</p>
        `;
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "<p>Error fetching data!</p>";
        console.log("Error:", error);
    }
}