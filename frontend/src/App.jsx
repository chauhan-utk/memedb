import React, { useState } from 'react';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>MemeDB</h1>
        <p>Semantic search for your screenshots and memes</p>
      </header>

      <main className="main">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by meaning... (e.g., 'funny cat', 'error message')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        <div className="results-grid">
          {results.length > 0 ? (
            results.map((image, index) => (
              <div key={index} className="result-card">
                <img
                  src={`${process.env.REACT_APP_API_URL}/images/${image.filename}`}
                  alt={image.filename}
                  className="result-image"
                />
                <p className="result-score">Match: {Math.round(image.score * 100)}%</p>
              </div>
            ))
          ) : (
            <p className="no-results">{searchQuery ? 'No results found' : 'Try a semantic search'}</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
