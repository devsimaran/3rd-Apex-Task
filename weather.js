const apiKey = "YOUR_API_KEY";

window.onload = function () {
    let lastCity = localStorage.getItem("city");

    if(lastCity){
        document.getElementById("city").value = lastCity;
        getWeather();
    }
}

async function getWeather(){

let city=document.getElementById("city").value;

localStorage.setItem("city",city);

let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response=await fetch(url);

if(!response.ok){
throw new Error("City not found");
}

let data=await response.json();

document.getElementById("result").innerHTML=`

<h2>${data.name}</h2>

<p>🌡 Temperature : ${data.main.temp} °C</p>

<p>💧 Humidity : ${data.main.humidity}%</p>

<p>🌬 Wind : ${data.wind.speed} m/s</p>

<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

`;

}

catch(error){

document.getElementById("result").innerHTML="<h3>Invalid City</h3>";

}

}