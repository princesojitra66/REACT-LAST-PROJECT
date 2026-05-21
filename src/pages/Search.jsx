import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { searchMovies } from "../features/movies/movieSlice";

import MovieCard from "../components/MovieCard";

import { Container, Form, Row, Col } from "react-bootstrap";

const Search = () => {
  const [query, setQuery] = useState("");

  const dispatch = useDispatch();

  const { movies } = useSelector((state) => state.movies);

  const handleSearch = (e) => {
    const value = e.target.value;

    setQuery(value);

    if (value.trim() !== "") {
      dispatch(searchMovies(value));
    }
  };

  return (
    <Container className="mt-4">
      <h2>Search Movies</h2>

      <Form.Control
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={handleSearch}
      />

      <Row className="mt-4">
        {movies.map((movie) => (
          <Col md={3} className="mb-4" key={movie.id}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Search;