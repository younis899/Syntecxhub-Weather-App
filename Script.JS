const apiKey = "249cd57078353dfc8b3e7a0a15170783"

async function getWeather(){

const city = document.getElementById("cityInput").value

if(city === "") return

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`

try{

const response = await fetch(url)

const data = await response.json()

document.getElementById("city").innerText = data.name

document.getElementById("temp").innerText = data.main.temp + "°C"

document.getElementById("humidity").innerText =
"Humidity: " + data.main.humidity + "%"

const icon = data.weather[0].icon

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`

}

catch{

alert("City not found")

}

}
