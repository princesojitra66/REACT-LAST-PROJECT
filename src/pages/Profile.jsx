import React from "react";

import { useSelector } from "react-redux";

import { Container } from "react-bootstrap";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <Container className="mt-4">
      <h2>User Profile</h2>

      <h4>Name: {user?.name}</h4>
    </Container>
  );
};

export default Profile;