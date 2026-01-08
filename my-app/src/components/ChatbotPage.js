import React from "react";
import { Container } from "react-bootstrap";
import NavbarComponent from "./NavbarComponent";
import Chatbot from "./Chatbot";

const ChatbotPage = () => (
  <>
    <NavbarComponent />
    <Container style={{ marginTop: "70px" }} className="py-4">
      <h2>Finance Assistant Chatbot</h2>
      <Chatbot />
    </Container>
  </>
);

export default ChatbotPage;
