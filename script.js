const apiKey = "b9e225540c9ba2b74747ac2539333f2a";

// Current Weather
async function getWeather(city) {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("condition").innerText = data.weather[0].main;
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";

    changeBackground(data.weather[0].main);
}

// 5-Day Forecast
async function getForecast(city) {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {
        const item = data.list[i];

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <p>${new Date(item.dt_txt).toDateString()}</p>
            <p>${item.main.temp}°C</p>
            <p>${item.weather[0].main}</p>
        `;

        forecastDiv.appendChild(div);
    }
}

// Background Change
function changeBackground(condition) {
    if (condition.includes("Cloud")) {
        document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
    } else if (condition.includes("Rain")) {
        document.body.style.background = "linear-gradient(to right, #00c6fb, #005bea)";
    } else {
        document.body.style.background = "linear-gradient(to right, #f7971e, #ffd200)";
    }
}

// Search Button
document.getElementById("searchBtn").onclick = () => {
    const city = document.getElementById("cityInput").value;
    getWeather(city);
    getForecast(city);
};

// Location Button
document.getElementById("locBtn").onclick = () => {
    navigator.geolocation.getCurrentPosition(async pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await res.json();

        getWeather(data.name);
        getForecast(data.name);
    });
};