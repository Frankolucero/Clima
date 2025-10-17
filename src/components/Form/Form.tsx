import { useState, type ChangeEvent } from 'react'
import Styles from './Form.module.css'
import { countries } from "../../data/countries"
import type { SearchType } from '../../types'
import Alert from '../../Alert/Alert'

type formProps = {
    fetchWeather: (search: SearchType) => Promise<void>
}

export default function Form({fetchWeather}: formProps) {

    const [search, setSearch] = useState<SearchType>({
        city:'',
        country:''
    })

    const [alert, setAlert] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) =>{
        setSearch({
            ...search,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        if(Object.values(search).includes('')){
            setAlert('Todos los campos son obligatorios')
            return
        }
        fetchWeather(search)
    }

  return (
    <form 
        className={Styles.form}
        onSubmit={handleSubmit}
    >

        {alert && <Alert>{alert}</Alert>}

        <div className={Styles.field}>
            <label htmlFor="city">Ciudad</label>
            <input 
                type="text" 
                name="city" 
                id="city" 
                placeholder="Ciudad" 
                value={search.city}
                onChange={handleChange}/>
        </div>

        <div className={Styles.field}>
            <label htmlFor="country">Pais</label>
            <select
                id='country'
                value={search.country}
                name='country'
                onChange={handleChange}
            >
                <option value="">--Seleccione un pais--</option>
                    {countries.map(country => (
                        <option
                        key={country.code}
                        value={country.code}
                        >{country.name}</option>
                    ))}
            </select>
        </div>

        <input className={Styles.submit} type="submit" value="Consultar clima" />
    </form>
  )
}
