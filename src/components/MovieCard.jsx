import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import { useDispatch } from "react-redux";

import {
  addFavorite,
  removeFavorite,
} from "../features/movies/movieSlice";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  return (
    <Card className="h-100 shadow">
      <Card.Img
        variant="top"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>

        <p>⭐ {movie.vote_average}</p>

        <div className="mt-auto d-flex gap-2">
          <Button
            as={Link}
            to={`/movie/${movie.id}`}
            variant="primary"
          >
            Details
          </Button>

          <Button
            variant="warning"
            onClick={() => dispatch(addFavorite(movie))}
          >
            Favorite
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;