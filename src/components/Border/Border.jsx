import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Border({ border }) {
    return (
        <div>
            <NavLink to={`/country/${border}`}>
                {border}
            </NavLink>
        </div>
    )
}
