import axios from 'axios';

const TMDB_API_KEY = 'e9e9d8da18ae29fc430845952232787c'; // Demo key or Placeholder
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export const searchMovies = async (query: string) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        query: query,
        language: 'vi-VN' // Get Vietnamese results if possible
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching TMDB:', error);
    return [];
  }
};

export const getMovieDetails = async (id: number) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: 'vi-VN',
        append_to_response: 'credits,videos'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error getting TMDB details:', error);
    return null;
  }
};

export const getFullImageUrl = (path: string) => {
  return path ? `${TMDB_IMAGE_BASE}${path}` : '';
};
