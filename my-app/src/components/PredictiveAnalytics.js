import React, { useState, useEffect } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import axios from "axios";
import { auth } from "./firebaseConfig"; // Make sure firebaseConfig is correctly set up

const PredictiveAnalytics = () => {
  const [month, setMonth] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId("");
      }
    });
    return () => unsubscribe();
  }, []);

  const handlePredict = async (e) => {
    e.preventDefault();
    setError("");
    setPrediction(null);

    if (!userId) {
      setError("User not authenticated. Please log in.");
      return;
    }

    try {
      const response = await axios.get("http://127.0.0.1:5000/predict", {
        params: { userId, month },
      });
      setPrediction(response.data.predicted_net_income);
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Prediction failed. Please try again.");
    }
  };

  return (
    <Container className="mt-5">
      <h3>Predict Future Net Income</h3>
      <Form onSubmit={handlePredict}>
        <Form.Group controlId="monthInput">
          <Form.Label>Enter Future Month (1-12)</Form.Label>
          <Form.Control
            type="number"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            placeholder="e.g., 7"
            min="1"
            max="12"
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="mt-3">
          Predict
        </Button>
      </Form>

      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      {prediction !== null && (
        <Alert variant="success" className="mt-3">
          Predicted Net Income: ₹{prediction.toFixed(2)}
        </Alert>
      )}
    </Container>
  );
};

export default PredictiveAnalytics;
