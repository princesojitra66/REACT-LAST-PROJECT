import React, { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchPopularMovies } from "../features/movies/movieSlice";

import MovieCard from "../components/MovieCard";

import { Container, Row, Col, Spinner } from "react-bootstrap";

const Home = () => {
  const dispatch = useDispatch();

  const { movies, loading, error } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    dispatch(fetchPopularMovies());
  }, [dispatch]);

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Popular Movies</h2>

      {loading && <Spinner animation="border" />}

      {error && <h4>{error}</h4>}

      <Row>
        {movies.map((movie) => (
          <Col md={3} className="mb-4" key={movie.id}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Home;