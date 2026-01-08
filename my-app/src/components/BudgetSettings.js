// src/components/BudgetSettings.js
import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';

const BudgetSettings = ({ totalExpense = 0 }) => {
  const [budget, setBudget] = useState('');
  const [savedBudget, setSavedBudget] = useState(null);
  const [alertMessage, setAlertMessage] = useState('');

  // Load the saved budget from localStorage on mount
  useEffect(() => {
    const storedBudget = localStorage.getItem('budget');
    if (storedBudget) {
      setSavedBudget(parseFloat(storedBudget));
    }
  }, []);

  // Save the budget when the form is submitted
  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    const budgetValue = parseFloat(budget);
    if (!isNaN(budgetValue)) {
      localStorage.setItem('budget', budgetValue);
      setSavedBudget(budgetValue);
      setBudget('');
    }
  };

  // Check if the spending is close to or exceeds the budget
  useEffect(() => {
    if (savedBudget && totalExpense) {
      const ratio = totalExpense / savedBudget;
      if (ratio >= 1) {
        setAlertMessage('Alert: You have exceeded your budget!');
      } else if (ratio >= 0.8) {
        setAlertMessage('Warning: You have reached 80% of your budget!');
      } else {
        setAlertMessage('');
      }
    }
  }, [savedBudget, totalExpense]);

  return (
    <Container className="mt-4">
      <h3>Budget Settings</h3>
      <Form onSubmit={handleBudgetSubmit}>
        <Form.Group controlId="budgetInput">
          <Form.Label>Set Monthly Budget (₹)</Form.Label>
          <Form.Control
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Enter your monthly budget"
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="mt-2">
          Save Budget
        </Button>
      </Form>
      {savedBudget && (
        <div className="mt-3">
          <p>Your saved monthly budget is: ₹{savedBudget}</p>
          {alertMessage && <Alert variant="warning">{alertMessage}</Alert>}
        </div>
      )}
    </Container>
  );
};

export default BudgetSettings;