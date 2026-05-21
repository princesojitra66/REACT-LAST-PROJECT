import axios from "axios";

const API_KEY = "d9dada44002d12350da1b7277eb11819";

const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchPopularMoviesAPI = async () => {
  try {
    const response = await api.get(
      `/movie/popular?api_key=${API_KEY}`
    );

    return response.data.results;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const searchMoviesAPI = async (query) => {
  try {
    const response = await api.get(
      `/search/movie?api_key=${API_KEY}&query=${query}`
    );

    return response.data.results;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const fetchMovieDetailsAPI = async (id) => {
  try {
    const response = await api.get(
      `/movie/${id}?api_key=${API_KEY}&append_to_response=credits`
    );

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};