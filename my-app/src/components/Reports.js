import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import NavbarComponent from "./NavbarComponent";
import ExportReport from "./ExportReport"; // Ensure the correct path
import PredictiveAnalytics from "./PredictiveAnalytics"; // Ensure the correct path
import { auth, db } from "./firebaseConfig";
import { collection, getDocs, query } from "firebase/firestore";

const Reports = () => {
  // Load transactions from Firestore for logged-in user, fallback to localStorage
  const [transactions, setTransactions] = useState([]);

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
          console.error("Error loading transactions from Firestore:", error);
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

  return (
    <>
      <NavbarComponent />
      <Container className="py-5" style={{ marginTop: "70px" }}>
        <h2>Financial Reports</h2>
        <p>View analytics and insights on your spending.</p>
        {/* Export buttons for PDF/CSV */}
        <ExportReport transactions={transactions} />
        {/* Predictive Analytics Section */}
        <PredictiveAnalytics />
      </Container>
    </>
  );
};

export default Reports;
