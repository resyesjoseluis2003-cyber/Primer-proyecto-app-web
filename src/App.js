import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ShowList from './components/ShowList';
import ShowDetails from './components/ShowDetails';
import Pagination from './components/Pagination';
import { getMostPopular, searchShows } from './services/api';
import './App.css';

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedShowId, setSelectedShowId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPopularShows(1);
  }, []);

  const loadPopularShows = async (page) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMostPopular(page);
      setShows(data.tv_shows);
      setCurrentPage(page);
      setTotalPages(data.pages || 1);
      setIsSearching(false);
      setSearchQuery('');
    } catch (err) {
      setError('Error al cargar las series. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      setError(null);
      const data = await searchShows(query);
      setShows(data.tv_shows || []);
      setIsSearching(true);
      setSearchQuery(query);
      setCurrentPage(1);
      setTotalPages(1);
    } catch (err) {
      setError('Error al buscar series. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    loadPopularShows(page);
    window.scrollTo(0, 0);
  };

  const handleShowClick = (showId) => {
    setSelectedShowId(showId);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedShowId(null);
    if (isSearching) {
      handleSearch(searchQuery);
    } else {
      loadPopularShows(currentPage);
    }
  };

  if (selectedShowId) {
    return (
      <div className="App">
        <ShowDetails showId={selectedShowId} onBack={handleBack} />
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>📺 TV Shows App</h1>
        <p>Descubre las mejores series de televisión</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <div className="loading">Cargando series...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && !error && (
        <>
          {isSearching && (
            <div className="search-info">
              <p>Resultados para: <strong>{searchQuery}</strong></p>
              <button 
                className="clear-search" 
                onClick={() => loadPopularShows(1)}
              >
                Ver series populares
              </button>
            </div>
          )}

          <ShowList shows={shows} onShowClick={handleShowClick} />

          {!isSearching && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;