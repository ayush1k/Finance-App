import React, { useState, useEffect } from "react";
import { Form, Button, Container, Row, Col, Table } from "react-bootstrap";
import Dashboard from "./Dashboard";
import { auth, db } from "./firebaseConfig"; // Ensure firebaseConfig exports both auth and db
import { collection, addDoc, getDocs, query, deleteDoc, doc } from "firebase/firestore";

const ExpenseForm = () => {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [category, setCategory] = useState("");
  const [transactions, setTransactions] = useState([]);

  // Load previous transactions from localStorage (for non-authenticated use)
  useEffect(() => {
    const savedTransactions = JSON.parse(localStorage.getItem("transactions"));
    if (savedTransactions) {
      setTransactions(savedTransactions);
    }
  }, []);

  // Save transactions to localStorage whenever the list updates
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Load transactions from Firestore for the logged-in user
  useEffect(() => {
    const loadFirestoreTransactions = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const q = query(collection(db, "users", user.uid, "transactions"));
          const querySnapshot = await getDocs(q);
          const firestoreTransactions = [];
          querySnapshot.forEach((docSnapshot) => {
            firestoreTransactions.push({ id: docSnapshot.id, ...docSnapshot.data() });
          });
          setTransactions(firestoreTransactions);
        } catch (error) {
          console.error("Error loading transactions from Firestore: ", error);
        }
      }
    };
    loadFirestoreTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!income && !expense) return;

    const newTransaction = {
      id: transactions.length + 1, // This local ID is for local state fallback
      income: income ? parseFloat(income) : 0,
      expense: expense ? parseFloat(expense) : 0,
      category,
      date: new Date().toLocaleDateString(),
    };

    setTransactions([...transactions, newTransaction]);

    // If a user is logged in, save the transaction to Firestore
    if (auth.currentUser) {
      try {
        await addDoc(collection(db, "users", auth.currentUser.uid, "transactions"), {
          income: newTransaction.income,
          expense: newTransaction.expense,
          category: newTransaction.category,
          date: newTransaction.date,
        });
      } catch (error) {
        console.error("Error saving transaction to Firestore: ", error);
      }
    }

    setIncome("");
    setExpense("");
    setCategory("");
  };

  // New: Delete transaction function
  const handleDelete = async (id) => {
    // Delete from Firestore if the user is logged in
    if (auth.currentUser) {
      try {
        await deleteDoc(doc(db, "users", auth.currentUser.uid, "transactions", id));
      } catch (error) {
        console.error("Error deleting transaction from Firestore: ", error);
      }
    }
    // Update local state
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <Container className="mt-5">
      <h3 className="text-center mb-4">Track Your Expenses</h3>
      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Income</Form.Label>
              <Form.Control
                type="number"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                placeholder="Enter income amount"
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Expense</Form.Label>
              <Form.Control
                type="number"
                value={expense}
                onChange={(e) => setExpense(e.target.value)}
                placeholder="Enter expense amount"
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Expense Category (Food, Rent, etc.)"
              />
            </Form.Group>
          </Col>
        </Row>
        <Button variant="primary" type="submit">Add Transaction</Button>
      </Form>

      {/* Display Transactions */}
      <h4 className="mt-5">Transaction History</h4>
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Income</th>
            <th>Expense</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.date}</td>
              <td>{tx.category}</td>
              <td className="text-success">{tx.income ? `+₹${tx.income}` : "-"}</td>
              <td className="text-danger">{tx.expense ? `-₹${tx.expense}` : "-"}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete(tx.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Expense Breakdown Dashboard */}
      {transactions.length > 0 && <Dashboard transactions={transactions} />}
    </Container>
  );
};

export default ExpenseForm;
