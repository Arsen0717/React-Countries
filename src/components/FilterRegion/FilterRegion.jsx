import React from 'react'
import { useDispatch } from 'react-redux'
import { getRegionThunk } from '../../store/actions/countries/countriesThunk';
import './Filter.css'


export default function FilterRegion() {
    const dispatch = useDispatch();

    const filter = (e) => {
        dispatch(getRegionThunk(e))
    }

    return (
        <select 
            onClick={(e) => filter(e.target.value)}
            className='all'
        >
            <option>All</option>
            <option>Asia</option>
            <option>Africa</option>
            <option>Antarctic</option>
            <option>Europe</option>
            <option>Oceania</option>
            <option>North America</option>
            <option>South America</option>
        </select>
    )
}
