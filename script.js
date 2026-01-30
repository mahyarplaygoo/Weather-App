const API_KEY = "Your_Api_Key"
// https://openweathermap.org/api get this website and earn your api key

async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city)
        return alert("Enter Your city !");

    const url = 'https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en';

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.cod !== 200) {
            alert("City not found !");
            return
        }
        document.getElementById('cityName').innerText = data.name;

        document.getElementById('weatherDesc').innerText = data.weather[0].description;


        document.getElementById('temp').innerText = Math.round(data.main.temp) + "C";









        const reuslt = document.getElementById('weather-card');
        reuslt.classList.add("show")








    }
    catch (err) {
        alert("Error !")
    }

}
const btn = document.getElementById('search');

btn.addEventListener('click', () =>{
    getWeather();
})











// const btn = document.getElementById('search');

// btn.addEventListener('click', () => {



//     const reuslt = document.getElementById('weather-card');
//     reuslt.classList.add("show")

// })







