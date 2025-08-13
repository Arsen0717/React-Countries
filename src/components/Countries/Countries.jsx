import React from 'react'
import { NavLink } from 'react-router-dom'
import './Countries.css'

export default function Countries({flag, name, population, region, capital, cca3}) {
  return (
    <section className='element'>
        <NavLink to={`/country/${cca3}`}>
            <img src={flag} className='responsive-image' />
        </NavLink>
        <div className='card-info'>
            <h1 className='element'>{name}</h1>
            <p><span>Population : </span>{population}</p>
            <p><span>Region : </span>{region}</p>
            <p><span>Capital :</span> {capital}</p>
        </div>
    </section>
  )
}
