// In Landing.js
import React from "react";
import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <Container className="mt-5 text-center">
      <h1>Welcome to Finance Dashboard</h1>
      <p>Please choose an option below to continue:</p>
      <div className="d-grid gap-2 col-6 mx-auto">
        <Button variant="primary" onClick={() => navigate("/auth?mode=login")}>
          Login
        </Button>
        <Button variant="secondary" onClick={() => navigate("/auth?mode=signup")}>
          Sign Up
        </Button>
      </div>
    </Container>
  );
};

export default Landing;
