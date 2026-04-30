import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all')
      .then(res => res.json())
      .then(data => setCountries(data));
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
      {countries.map((country) => (
        <Link key={country.cca3}倾 to={`/pais/${country.name.common}`}>
          <img src={country.flags.svg} alt={country.name.common} width="150" />
          <p>{country.name.common}</p>
        </Link>
      ))}
    </div>
  );
}