// weatherservice.js
const API_KEY = "bc4f1bc8ce3dabbb5a5fb54a126e0798";

const makeIconURL = (iconId) => `https://openweathermap.org/img/wn/${iconId}@2x.png`;

const getFormattedWeatherData = async (city, units = "metric") => {
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`;

  const data = await fetch(URL)
    .then((res) => res.json())
    .then((data) => data);

  const {
    weather,
    main: { temp, feels_like, temp_min, temp_max, pressure, humidity },
    wind: { speed },
    sys: { country },
    name,
  } = data;
  console.log(data);
  const { description, icon } = weather[0];

  return {
    description,
    iconURL: makeIconURL(icon),
    temp,
    feels_like,
    // temp_min: temp_min||0,
    temp_min,
    temp_max,
    pressure,
    humidity,
    speed,
    country,
    name,
  };
};

import { sendSlackNotification } from "./slackService";

const checkRainForecast = async (city, units = "metric") => {
  const URL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=bc4f1bc8ce3dabbb5a5fb54a126e0798&units=${units}`;

  const data = await fetch(URL)
    .then((res) => res.json())
    .then((data) => data);

  data.list.forEach(forecast => {
    if (forecast.rain && forecast.rain['3h'] > 40) {
      sendSlackNotification(`Heavy rain forecasted in ${city}: ${forecast.rain['3h']}mm at ${forecast.dt_txt}`);
    }
  });
};

export { getFormattedWeatherData, checkRainForecast };

