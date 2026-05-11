async function getdata(e) {
    e.preventDefault();

    let loadingEle = document.getElementById("loading");
    let textboxEle = document.getElementById("textbox");
    let city = textboxEle.value.trim();

    if (city == "") {
        alert("please enter the city name");
        return;
    }

    loadingEle.style.display = "block";

    let api = `https://api.weatherapi.com/v1/forecast.json?key=8a0407f9c9ca44bb81d95642260205&q=${city}&days=3`;

    try {
        let res = await fetch(api);
        let data = await res.json();

        display(data);

    } catch (err) {
        alert("city not found");
    } finally {
        loadingEle.style.display = "none";
        textboxEle.value = "";
    }
}


function display(data) {

    // CURRENT WEATHER 
    let htmlcode = `
    <div class="col-6">
        <h2>${data.location.name}</h2>
        <p>${data.current.condition.text}</p>
        <h3>${data.current.temp_c}°C</h3>
    </div>
    <div class="col-6 text-center">
        <img src="${data.current.condition.icon}" width="100">
    </div>
    `;

    document.getElementById("ref").innerHTML = htmlcode;


    // TODAY FORECAST 
    let hours = data.forecast.forecastday[0].hour;
    let todayHTML = "";

    for (let i = 6; i <= 21; i += 3) {

        let h = hours[i];

        let time = new Date(h.time).toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true
        });

        todayHTML += `
        <div class="text-center">
            <p>${time}</p>
            <img src="${h.condition.icon}" width="40">
            <p>${h.temp_c}°</p>
        </div>
        `;
    }

    document.getElementById("todayForecast").innerHTML = todayHTML;


    // AIR CONDITIONS
    document.getElementById("realFeel").innerText = data.current.feelslike_c + "°C";
    document.getElementById("wind").innerText = data.current.wind_kph + " km/h";
    document.getElementById("humidity").innerText = data.current.humidity + "%";
    document.getElementById("uv").innerText = data.current.uv;


    // 3 DAY FORECAST 
    let forecastHTML = "";

    data.forecast.forecastday.forEach((day) => {

        let dayName = new Date(day.date).toLocaleDateString("en-US", {
            weekday: "short"
        });

        forecastHTML += `
        <div class="d-flex justify-content-between align-items-center border-bottom py-2">
            <span>${dayName}</span>
            <img src="${day.day.condition.icon}" width="35">
            <span>${day.day.condition.text}</span>
            <span>${day.day.maxtemp_c}/${day.day.mintemp_c}</span>
        </div>
        `;
    });

    document.getElementById("forecast").innerHTML = forecastHTML;
}