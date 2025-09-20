import React, { use, useState } from "react";
import "./Countries.css";
import Country from "../Country/Country";

const Countries = ({ fetchCountries }) => {
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedContryFlags, setVisitedContryFlags] = useState([])
    const handleVisitedCountryFlags = (country) =>{
      console.log("Visited add flag btn")
      const newFlag = [...visitedContryFlags,country];
      setVisitedContryFlags(newFlag)
    }
    const handleVisitedCountries = (country) =>{
        console.log("visited country clicked",country.name.common)
     const newCountry = [...visitedCountries, country];
     setVisitedCountries(newCountry)
    }
  const countriesData = use(fetchCountries);
  const countries = countriesData.countries;

  return (
    <div >
      <h1>In The world countries: {countries.length} </h1>
      <h2>visitedCount: {visitedCountries.length}</h2>
      <h2>Total Flag Count: {visitedContryFlags.length}</h2>
      <div >
        {
          visitedContryFlags.map(country => <img style={{width:'30px', marginRight:'10px'}} src={country.flags.flags.png} alt={country.flags.flags.alt}></img>)
        }
      </div>
      <ol>
        {
            visitedCountries.map(country => <li>{country.name.common}</li>)
        }
      </ol>
      <div className="countries">
        {countries.map((country) => (
          <Country country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedCountryFlags={handleVisitedCountryFlags}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
