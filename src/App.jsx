import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom' 
import './App.css'

function App() {
  const [countries, setCountries] = useState([])

  useEffect(() => {
    // MUDANÇA 1: Adicionamos o filtro '?fields=' para garantir que 'flags' e 'cca3' venham na resposta
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,cca3')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Erro na requisição: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          const sortedData = data.sort((a, b) => 
            a.name.common.localeCompare(b.name.common)
          );
          setCountries(sortedData);
        }
      })
      .catch((error) => console.error("Erro ao carregar países:", error));
  }, []);

  return (
    <div className="app-container">
      <h1>Países do Mundo</h1>
      
      <section className="countries-grid">
        {countries.map((country) => (
          /* MUDANÇA 2: Envolvemos o card com o Link para a rota de detalhes */
          <Link key={country.cca3} to={`/pais/${country.name.common}`} className="country-link">
            <div className="country-card">
              <img 
                src={country.flags.svg} 
                alt={`Bandeira de ${country.name.common}`} 
              />
              <div className="country-info">
                <h3>{country.name.common}</h3>
                <p>Região: {country.region}</p>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}

export default App