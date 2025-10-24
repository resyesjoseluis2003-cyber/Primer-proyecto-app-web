const BASE_URL = 'https://www.episodate.com/api';

// Obtener los shows más populares
export const getMostPopular = async (page = 1) => {
  try {
    const response = await fetch(`${BASE_URL}/most-popular?page=${page}`);
    if (!response.ok) {
      throw new Error('Error al cargar los shows populares');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// Buscar shows
export const searchShows = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/search?q=${query}`);
    if (!response.ok) {
      throw new Error('Error al buscar shows');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// Obtener detalles de un show
export const getShowDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/show-details?q=${id}`);
    if (!response.ok) {
      throw new Error('Error al cargar los detalles');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};