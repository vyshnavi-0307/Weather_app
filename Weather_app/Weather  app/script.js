// OpenWeather API Key
const API_KEY = "OpenWheatherMap_API_KEY";

const cityInput = document.querySelector("#city");

const searchBtn = document.querySelector("#searchBtn");

const loading = document.querySelector("#loading");

const weatherResult = document.querySelector("#weatherResult");

const cityName = document.querySelector("#cityName");

const temperature = document.querySelector("#temperature");

const description = document.querySelector("#description");

const humidity = document.querySelector("#humidity");

const wind = document.querySelector("#wind");

const feels = document.querySelector("#feels");

const pressure = document.querySelector("#pressure");

const icon = document.querySelector("#icon");


searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress",(event)=>{

    if(event.key==="Enter"){

        getWeather();

    }
    
});



async function getWeather(){

    const city = cityInput.value.trim();

    if(city===""){

        alert("Please enter a city.");

        return;

    }

    loading.style.display="block";

    weatherResult.style.display="none";

    try{

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

        );

        if(!response.ok){

            throw new Error("City not found");

        }
        const data = await response.json();
        console.log(data);

        displayWeather(data);

    }

    catch(error){

        alert(error.message);

    }

    finally{

        loading.style.display="none";

    }

}



function displayWeather(data){

    const{

        name,

        main,

        weather,

        wind

    }=data;

    cityName.innerHTML=name;

    temperature.innerHTML=`${main.temp}°C`;

    description.innerHTML=weather[0].description;

    humidity.innerHTML=`${main.humidity}%`;

    feels.innerHTML=`${main.feels_like}°C`;

    pressure.innerHTML=`${main.pressure} hPa`;

    document.querySelector("#wind").innerHTML=`${wind.speed} km/h`;

    icon.src=`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

    weatherResult.style.display="block";

}