import React, { useState } from "react";

import { Container, Form, Button } from "react-bootstrap";

import { useDispatch } from "react-redux";

import { login } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(login({ name }));

    navigate("/");
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4">Login</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Name</Form.Label>

          <Form.Control
            type="text"
            required
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Button className="mt-3" type="submit">
          Login
        </Button>
      </Form>
    </Container>
  );
};

export default Login;