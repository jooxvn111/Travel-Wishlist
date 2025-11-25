"use client";

import { useState, useEffect } from 'react';

export default function ExplorePage() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,population')
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredCountries = countries.filter((country: any) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
        <h2>Explore World</h2>
        
        <input 
          type="text" 
          className="form-control w-25" 
          placeholder="Cari negara (ex: Japan)..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Mengambil data ratusan negara...</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
          {filteredCountries.map((country: any, index: number) => (
            <div className="col" key={index}>
              <div className="card h-100 shadow-sm border-0 hover-effect">
                <img 
                  src={country.flags.png} 
                  className="card-img-top shadow-sm" 
                  alt={country.name.common} 
                  style={{ height: '140px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h6 className="card-title fw-bold text-primary">{country.name.common}</h6>
                  <p className="card-text small text-muted mb-1">🌍 {country.region}</p>
                  <p className="card-text small">👥 {country.population.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!loading && filteredCountries.length === 0 && (
        <div className="text-center mt-5 text-muted">
          <h4>Negara "{search}" tidak ditemukan.</h4>
        </div>
      )}
    </div>
  );
}