import React, { useState, useEffect } from "react";
import { Container, Button, Table } from "react-bootstrap";
import NavbarComponent from "./NavbarComponent";
import { auth, db } from "./firebaseConfig";
import { collection, getDocs, query } from "firebase/firestore";

const TaxFiling = () => {
  const [transactions, setTransactions] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [netIncome, setNetIncome] = useState(0);
  const [taxLiability, setTaxLiability] = useState(null);
  const taxRate = 0.1; // 10% tax rate

  // Load transactions from Firestore for the logged-in user, or from localStorage as fallback
  useEffect(() => {
    const loadTransactions = async () => {
      if (auth.currentUser) {
        try {
          const q = query(collection(db, "users", auth.currentUser.uid, "transactions"));
          const querySnapshot = await getDocs(q);
          const firestoreTransactions = [];
          querySnapshot.forEach((docSnapshot) => {
            firestoreTransactions.push({ id: docSnapshot.id, ...docSnapshot.data() });
          });
          setTransactions(firestoreTransactions);
        } catch (error) {
          console.error("Error loading transactions from Firestore: ", error);
        }
      } else {
        const savedTransactions = JSON.parse(localStorage.getItem("transactions"));
        if (savedTransactions) {
          setTransactions(savedTransactions);
        }
      }
    };
    loadTransactions();
  }, []);

  // Calculate totals and tax liability
  const calculateTax = () => {
    const incomeSum = transactions.reduce((sum, tx) => sum + (tx.income || 0), 0);
    const expenseSum = transactions.reduce((sum, tx) => sum + (tx.expense || 0), 0);
    const net = incomeSum - expenseSum;
    setTotalIncome(incomeSum);
    setTotalExpense(expenseSum);
    setNetIncome(net);
    const liability = net > 0 ? net * taxRate : 0;
    setTaxLiability(liability);
  };

  return (
    <>
      <NavbarComponent />
      <Container className="py-5" style={{ marginTop: "70px" }}>
        <h2>Tax Filing</h2>
        <p>
          Calculate your tax liability based on your financial transactions. The tax rate applied is {(taxRate * 100).toFixed(0)}% on your net income.
        </p>
        <Button variant="primary" onClick={calculateTax}>
          Calculate Tax Liability
        </Button>
        {taxLiability !== null && (
          <Table striped bordered hover className="mt-4">
            <tbody>
              <tr>
                <td><strong>Total Income</strong></td>
                <td>₹{totalIncome.toFixed(2)}</td>
              </tr>
              <tr>
                <td><strong>Total Expenses</strong></td>
                <td>₹{totalExpense.toFixed(2)}</td>
              </tr>
              <tr>
                <td><strong>Net Income</strong></td>
                <td>₹{netIncome.toFixed(2)}</td>
              </tr>
              <tr>
                <td><strong>Tax Rate</strong></td>
                <td>{(taxRate * 100).toFixed(0)}%</td>
              </tr>
              <tr>
                <td><strong>Tax Liability</strong></td>
                <td>₹{taxLiability.toFixed(2)}</td>
              </tr>
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
};

export default TaxFiling;
