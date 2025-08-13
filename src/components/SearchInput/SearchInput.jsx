import React from 'react'
import { FaSearchLocation } from "react-icons/fa";
import './Search.css'

export default function SearchInput({text, handleSearch, }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); handleSearch() }}>
            <div >
                <input
                    type="text"
                    value={text}
                    placeholder='Search by country'
                    onChange={(e) =>  handleSearch(e)}
                    className="input"
                />
                <FaSearchLocation onClick={handleSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-white cursor-pointer" />
            </div>
        </form>
    )
}
