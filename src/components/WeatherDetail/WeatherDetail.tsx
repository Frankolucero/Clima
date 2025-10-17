import { formatTemperature } from "../../helpers"
import type { Weather } from "../../hooks/useWheater"
import Styles from './WeatherDetail.module.css'

type WeatherDetailProps = {
  weather: Weather
}

export default function WeatherDetail({weather} : WeatherDetailProps) {
  return (

    <div className={Styles.container}>

      <h2>Clima de: {weather.name}</h2>
      <p className={Styles.current}>{formatTemperature(weather.main.temp)}&deg;C</p>
      <div className={Styles.temperatures}>

        <p>Min: <span>{formatTemperature(weather.main.temp_min)}&deg;C</span></p>
        <p>Min: <span>{formatTemperature(weather.main.temp_max)}&deg;C</span></p>
      </div>

    </div>

  )
}
