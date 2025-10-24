import React from 'react';
import '../styles/ShowCard.css';

function ShowCard({ show, onClick }) {
  return (
    <div className="show-card" onClick={onClick}>
      <img
        src={show.image_thumbnail_path}
        alt={show.name}
        className="show-image"
      />
      <div className="show-info">
        <h3 className="show-title">{show.name}</h3>
        <p className="show-network">{show.network}</p>
      </div>
    </div>
  );
}

export default ShowCard;