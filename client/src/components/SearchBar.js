import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchYear, setSearchYear] = useState('');

  const handleSearchClick = () => {
    // Ora passo un oggetto con le chiavi 'searchTerm' e 'year' (minuscolo).
    // Questo corrisponde esattamente a ciò che 'handleSearch' in App.js si aspetta.
    onSearch({ 
      searchTerm: searchTerm, 
      year: searchYear 
    });
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Cerca per titolo o autore..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <input
        type="number"
        placeholder="Filtra per anno..."
        value={searchYear}
        onChange={(e) => setSearchYear(e.target.value)}
      />
      <button onClick={handleSearchClick}>Cerca</button>
    </div>
  );
}

export default SearchBar;