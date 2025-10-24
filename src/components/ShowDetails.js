import React, { useState, useEffect } from 'react';
import { getShowDetails } from '../services/api';
import '../styles/ShowDetails.css';

function ShowDetails({ showId, onBack }) {
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getShowDetails(showId);
        setShow(data.tvShow);
        setError(null);
      } catch (err) {
        setError('Error al cargar los detalles de la serie');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [showId]);

  if (loading) {
    return <div className="loading">Cargando detalles...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!show) {
    return <div className="error">No se encontró la serie</div>;
  }

  return (
    <div className="show-details">
      <button className="back-button" onClick={onBack}>
        ← Volver
      </button>

      <div className="details-content">
        <img
          src={show.image_path}
          alt={show.name}
          className="details-image"
        />

        <div className="details-info">
          <h1 className="details-title">{show.name}</h1>

          <div className="details-meta">
            <span><strong>Red:</strong> {show.network}</span>
            <span><strong>Estado:</strong> {show.status}</span>
            <span><strong>Fecha de inicio:</strong> {show.start_date}</span>
          </div>

          {show.genres && show.genres.length > 0 && (
            <div className="details-genres">
              <strong>Géneros:</strong>
              <div className="genre-tags">
                {show.genres.map((genre, index) => (
                  <span key={index} className="genre-tag">{genre}</span>
                ))}
              </div>
            </div>
          )}

          <div className="details-description">
            <h3>Descripción</h3>
            <p dangerouslySetInnerHTML={{ __html: show.description }}></p>
          </div>

          {show.episodes && show.episodes.length > 0 && (
            <div className="details-episodes">
              <h3>Últimos Episodios</h3>
              <ul>
                {show.episodes.slice(0, 5).map((episode) => (
                  <li key={episode.episode}>
                    <strong>{episode.name}</strong> - 
                    Temporada {episode.season}, Episodio {episode.episode}
                    <br />
                    <small>{episode.air_date}</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShowDetails;