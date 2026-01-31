import React, { useState } from 'react';
import './country.css';


const Country = ({ country, handleVisitedCountry ,handleAddVisitedFlag}) => {
  
  
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
    handleVisitedCountry(country);
  }
  return (
    <div className={`country ${visited && 'country-visited' }`}>
     
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common} </h3>
      <h3>Population: {country.population.population}</h3>
      <p>Area:{country.area.area}{country.area.area > 30000 ? "  Big Country" : "  Small Country"}</p>
      <button onClick={handleVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
      <button onClick={()=>{ handleAddVisitedFlag(country.flags.flags.png) }}>Add Visited Flag:</button>
    </div>
  );
};

export default Country;