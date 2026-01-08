import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { auth } from "./firebaseConfig";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const NavbarComponent = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/"); // Redirect to Landing.js (signup/login page)
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <Navbar bg="primary" variant="dark" fixed="top">
      <Container>
        <Navbar.Brand href="/home">Finance Dashboard</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="/expenses">Expenses</Nav.Link>
          <Nav.Link href="/reports">Reports</Nav.Link>
          <Nav.Link href="/tax">Tax Filing</Nav.Link>
          <Nav.Link href="/chatbot">Chatbot</Nav.Link> {/* ← Added Chatbot */}
          <Nav.Link href="/stocks">Stocks</Nav.Link>   {/* ← Added Stocks */}
          <Nav.Link href="#contact">Contact</Nav.Link>
          <Button variant="outline-light" onClick={handleLogout} className="ms-2">
            Logout
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
