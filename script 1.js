
const apiKey = "your api key";


// Input Box
const cityInput = document.getElementById("city");

// Search Button
const searchBtn = document.getElementById("searchBtn");
// Location Button
const locationBtn = document.getElementById("locationBtn");

// City Name
const cityName = document.getElementById("cityName");

// Temperature
const temperature = document.getElementById("temperature");

// Weather Description
const description = document.getElementById("description");

// Humidity
const humidity = document.getElementById("humidity");

// Wind Speed
const wind = document.getElementById("wind");

// Weather Icon
const weatherIcon = document.getElementById("weatherIcon");



// Search Button Event

// Jab button par click hoga
searchBtn.addEventListener("click", function () {

    // Input box ki value lo
    const city = cityInput.value;

    // Agar user ne kuch nahi likha
    if (city === "") {

        alert("Please Enter City Name");

        // Function yahi stop
        return;
    }

    // Weather function call
    getWeather(city);

});

// Current Location Weather

locationBtn.addEventListener("click", function () {

    navigator.geolocation.getCurrentPosition(showPosition);

});

// Enter Key Press Event

// Jab user keyboard par key dabaye
cityInput.addEventListener("keypress", function (event) {

    // Agar Enter key dabai hai
    if (event.key === "Enter") {

        // Search button jaisa hi function call
        searchBtn.click();

    }

});
// Weather Function
async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        cityName.innerText = data.name;
        temperature.innerText = data.main.temp + "°C";
        description.innerText = data.weather[0].description;
        humidity.innerText = "Humidity : " + data.main.humidity + "%";
        wind.innerText = "Wind : " + data.wind.speed + " km/h";

    } catch (error) {

        alert("Something went wrong");

        console.log(error);
    }

}

// Show Current Location Weather


async function showPosition(position) {

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    cityName.innerHTML = data.name;

    temperature.innerHTML = data.main.temp + " °C";

    description.innerHTML = data.weather[0].main;

    humidity.innerHTML =
    "Humidity : " + data.main.humidity + "%";

    wind.innerHTML =
    "Wind : " + data.wind.speed + " Km/h";

    weatherIcon.src =
    "https://openweathermap.org/img/wn/" +
    data.weather[0].icon +
    "@2x.png";

}