import React, { use,useState } from 'react';
import Country from '../Country/country.jsx';
import './countries.css';

const Countries = ({ contriesPromise }) => {
  const countriesData = use(contriesPromise);

  const [visitedFlags, setVisitedFlags] = useState([]);
    const handleAddVisitedFlag = (flag) => {
      const newVisitedFlags = [...visitedFlags, flag];
      setVisitedFlags(newVisitedFlags);
    }

  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountry = (country) => {
    visitedCountries.push(country);
    setVisitedCountries([...visitedCountries]);
  }


  
  
  
  // Check if response has data property instead of countries
  const countries = countriesData.data || countriesData.countries || [];
  
  return (
    
    <div>
      <h1>Total Countries: {countries.length}</h1>

      <h3>Total Country Visited: {visitedCountries.length} </h3>
      <ol>
        {
          visitedCountries.map(country=><li key={country.cca3.cca3}>{country.name.common}</li>)
        }
      </ol>
      <h3>Total Flags I Visited: {visitedFlags.length} </h3>
      <div className='visited-flags'>
        {visitedFlags.map((flag,index)=><img key={index} src={flag} alt="visited flag" />)}
      </div>
      
      <div id='countries'>
        {
        countries.map((country) => (
          <Country  key={country.cca3.cca3} country={country} handleVisitedCountry={handleVisitedCountry} handleAddVisitedFlag={handleAddVisitedFlag}></Country>
        ))
      }
      </div>
    </div>
  );
};

export default Countries;