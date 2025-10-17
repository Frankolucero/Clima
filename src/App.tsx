import Alert from './Alert/Alert'
import styles from './App.module.css'
import Form from './components/Form/Form'
import Spinner from './components/spinner/Spinner'
import WeatherDetail from './components/WeatherDetail/WeatherDetail'
import useWheather from './hooks/useWheater'



function App() {

  const {weather, loading, noEncontrado,fetchWeather, hasWeather} = useWheather()



  return (
    <>
      <h1 className={styles.title}>Buscador de clima</h1>

      <div className={styles.container}>
        

          <Form 
            fetchWeather =  {fetchWeather}
          />
          {loading && <Spinner/>}
          {hasWeather &&<WeatherDetail weather={weather}/>}
          {noEncontrado&& <Alert>No Encontrado</Alert>}
      </div>
      
    </>
  )
}

export default App
