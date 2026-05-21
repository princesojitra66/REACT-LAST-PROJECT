import React from "react";

import { useSelector } from "react-redux";

import MovieCard from "../components/MovieCard";

import { Container, Row, Col } from "react-bootstrap";

const Favorites = () => {
  const { favorites } = useSelector(
    (state) => state.movies
  );

  return (
    <Container className="mt-4">
      <h2>Favorite Movies</h2>

      <Row>
        {favorites.map((movie) => (
          <Col md={3} className="mb-4" key={movie.id}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Favorites;