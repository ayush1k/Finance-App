// src/components/ExpenseTracker.js
import React from "react";
import { Container } from "react-bootstrap";
import ExpenseForm from "./ExpenseForm"; // Ensure the correct path
import NavbarComponent from "./NavbarComponent";

const ExpenseTracker = () => {
  return (
    <>
      <NavbarComponent />
      <div style={{ marginTop: "70px" }}>
        <Container>
          <ExpenseForm />
        </Container>
      </div>
    </>
  );
};

export default ExpenseTracker;
