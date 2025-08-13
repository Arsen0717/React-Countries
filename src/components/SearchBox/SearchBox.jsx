import React from 'react'
import { SearchCountries, IoCloseCircleOutline } from "../index"
import searchThunk from '../../store/actions/search/searchThunk'
import './SearchBox.css'
export default function SearchBox({ countries, dispatch }) {
    return (
        <section className='search-container'>
            <div className='scroll-container'>
                {
                    countries?.map((country, i) => {
                        return <SearchCountries key={i} country={country} dispatch={dispatch} />
                    })
                }
            </div>
            <div className='divider'></div>
            <button
                className='button-style'
                onClick={() => dispatch(searchThunk(""))}
            >
               <h5 className='close'>Close</h5> 
            </button>
        </section>
    )
}
