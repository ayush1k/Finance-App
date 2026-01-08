// src/components/GetStarted.js
import React from "react";
import { Container, Button } from "react-bootstrap";

const GetStarted = () => {
  return (
    <Container className="mt-5">
      <h1>Welcome to Your Finance Dashboard</h1>
      <p>Here you can track expenses, view reports, and manage your finances.</p>
      {/* Example navigation button */}
      <Button variant="primary" href="/expenses">Go to Expense Tracker</Button>
    </Container>
  );
};

export default GetStarted;
