import React, { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchMovieDetails } from "../features/movies/movieSlice";

import { useParams } from "react-router-dom";

import { Container, Row, Col, Badge } from "react-bootstrap";

const MovieDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { selectedMovie } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [dispatch, id]);

  if (!selectedMovie) return <h2>Loading...</h2>;

  return (
    <Container className="mt-4">
      <Row>
        <Col md={4}>
          <img
            className="img-fluid rounded"
            src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
          />
        </Col>

        <Col md={8}>
          <h1>{selectedMovie.title}</h1>

          <p>{selectedMovie.overview}</p>

          <h5>Release Date:</h5>
          <p>{selectedMovie.release_date}</p>

          <h5>Genres:</h5>

          {selectedMovie.genres.map((genre) => (
            <Badge
              bg="primary"
              className="me-2"
              key={genre.id}
            >
              {genre.name}
            </Badge>
          ))}

          <h5 className="mt-4">Top Cast:</h5>

          <ul>
            {selectedMovie.credits.cast
              .slice(0, 5)
              .map((actor) => (
                <li key={actor.id}>{actor.name}</li>
              ))}
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetails;