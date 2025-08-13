import React from 'react'
import './Map.css'

export default function Map({ name }) {
    return (
        <section className='Map'>
            <iframe
                src={`https://www.google.com/maps?q=${name}&z=6&output=embed`}
                loading="lazy"
                className='Map'
            >
            </iframe>
        </section>
    )
}
