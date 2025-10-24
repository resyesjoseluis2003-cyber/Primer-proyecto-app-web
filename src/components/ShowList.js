import React from 'react';
import ShowCard from './ShowCard';
import '../styles/ShowList.css';

function ShowList({ shows, onShowClick }) {
  if (!shows || shows.length === 0) {
    return <p className="no-results">No se encontraron resultados</p>;
  }

  return (
    <div className="show-list">
      {shows.map((show) => (
        <ShowCard
          key={show.id}
          show={show}
          onClick={() => onShowClick(show.id)}
        />
      ))}
    </div>
  );
}

export default ShowList;