import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {  SearchBox, SearchInput } from "../index"
import searchThunk from '../../store/actions/search/searchThunk';
import './Header.css'


export default function Header() {
    const {searchCountries} = useSelector((state) => state.searchCountries)
    const {text} = useSelector((state) => state.searchCountries)
    const dispatch = useDispatch();

    const handleSearch = (e) => {
        dispatch(searchThunk(e.target.value))
    }

    return (
        <header className='nav'>
            <section >
               
                <SearchInput text={text} handleSearch={handleSearch} />
            </section>
            {searchCountries.length > 0 && text.trim() && (
                <section >
                    <SearchBox countries={searchCountries} dispatch={dispatch} />
                </section>
            )}
        </header>
    )
}
