import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom' 
import './App.css'

function App() {
  const [countries, setCountries] = useState([])
  // 1. Estado para armazenar o texto digitado pelo usuário
  const [busca, setBusca] = useState('')

  useEffect(() => {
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

  // 2. Lógica de filtragem: Criamos uma lista filtrada baseada na busca
  const paisesFiltrados = countries.filter((country) =>
    country.name.common.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="app-container">
      <h1>Países do Mundo</h1>

      {/* 3. Input de Pesquisa */}
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Pesquise um país pelo nome..." 
          className="search-input"
          value={busca}
          onChange={(e) => setBusca(e.target.value)} // Atualiza o estado ao digitar
        />
      </div>
      
      <section className="countries-grid">
        {/* 4. Renderizamos a lista filtrada em vez da lista completa */}
        {paisesFiltrados.map((country) => (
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