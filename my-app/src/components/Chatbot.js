import React, { useState } from "react";
import { Button, Form, ListGroup, InputGroup } from "react-bootstrap";
import axios from "axios";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;
    // add user message
    const newMsgs = [...messages, { from: "user", text: input }];
    setMessages(newMsgs);
    setInput("");

    try {
      const resp = await axios.post("http://127.0.0.1:5001/chat", { message: input });
      const botReply = resp.data.reply;
      setMessages([...newMsgs, { from: "bot", text: botReply }]);
    } catch (err) {
      console.error("Chat error", err);
      setMessages([...newMsgs, { from: "bot", text: "Sorry, I couldn’t respond." }]);
    }
  };

  return (
    <div>
      <ListGroup style={{ maxHeight: "300px", overflowY: "auto" }}>
        {messages.map((m, i) => (
          <ListGroup.Item key={i} variant={m.from === "bot" ? "light" : "secondary"}>
            <strong>{m.from === "bot" ? "Bot" : "You"}:</strong> {m.text}
          </ListGroup.Item>
        ))}
      </ListGroup>
      <InputGroup className="mt-2">
        <Form.Control
          placeholder="Ask me about your finances..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <Button onClick={sendMessage}>Send</Button>
      </InputGroup>
    </div>
  );
};

export default Chatbot;
