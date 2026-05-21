import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  fetchPopularMoviesAPI,
  searchMoviesAPI,
  fetchMovieDetailsAPI,
} from "../../api/tmdb";

export const fetchPopularMovies = createAsyncThunk(
  "movies/fetchPopularMovies",
  async () => {
    return await fetchPopularMoviesAPI();
  }
);

export const searchMovies = createAsyncThunk(
  "movies/searchMovies",
  async (query) => {
    return await searchMoviesAPI(query);
  }
);

export const fetchMovieDetails = createAsyncThunk(
  "movies/fetchMovieDetails",
  async (id) => {
    return await fetchMovieDetailsAPI(id);
  }
);

const movieSlice = createSlice({
  name: "movies",

  initialState: {
    movies: [],
    selectedMovie: null,
    favorites: [],
    loading: false,
    error: null,
  },

  reducers: {
    addFavorite: (state, action) => {
      const exists = state.favorites.find(
        (movie) => movie.id === action.payload.id
      );

      if (!exists) {
        state.favorites.push(action.payload);
      }
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (movie) => movie.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })

      .addCase(fetchPopularMovies.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch movies";
      })

      .addCase(searchMovies.pending, (state) => {
        state.loading = true;
      })

      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })

      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
      });
  },
});

export const { addFavorite, removeFavorite } =
  movieSlice.actions;

export default movieSlice.reducer;