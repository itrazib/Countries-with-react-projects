import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedCountryFlags}) => {
    const [visited, setVisited] = useState(false)
    
    
    const handleVisited =  () =>{
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // setVisited( visited ? false : true )

        setVisited(!visited)
        handleVisitedCountries(country);
    }
    // console.log(country.area.area)
    return (
        <div className={`country ${visited && 'country-bg'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h2>name: {country.name.common}</h2>
            <h3>Population: {country.population.population}</h3>
            <h4>Area: {country.area.area} {country.area.area > 300000? 'Big Country': 'Small Country'}</h4>
            <button onClick={handleVisited} className='btn'>{visited?'Visited':'Not Visited'}</button>
            <button className='btn' onClick={() => handleVisitedCountryFlags(country)}>Add to Flag</button>
        </div>
    );
};

export default Country;