import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Map, CountryInfo, getCountryThunk, Loader } from "../index"
import './Country.css'

export default function Country() {
    let { name } = useParams();
    const {country} = useSelector((state) => state.country);
    const {loader} = useSelector((state) => state.loader);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getCountryThunk(name))
    }, [name])

    return (
        loader 
        ? <Loader /> 
        : <main className='container'>
            <div className="con-map">
            <section className='element'>
                <img src={country?.flags?.png} />
                <CountryInfo country={country} />
            </section>
                <div>
                <img  src={country?.coatOfArms?.png} className='el' />
                </div>
            </div>
            <section className="flex-container">
                <Map name={country?.name?.common} />
            </section>
            
          
        </main>
    )
}
