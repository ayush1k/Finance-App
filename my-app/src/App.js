import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./components/Landing";
import Auth from "./components/Auth";
import Home from "./components/home";
import ExpenseTracker from "./components/ExpenseTracker";
import Reports from "./components/Reports";
import TaxFiling from "./components/TaxFiling";
import ChatbotPage from "./components/ChatbotPage";
import StockDashboard from "./components/StockDashboard"; // ← new import
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./components/firebaseConfig";

function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/home" />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/auth" />} />
        <Route path="/expenses" element={user ? <ExpenseTracker /> : <Navigate to="/auth" />} />
        <Route path="/reports" element={user ? <Reports /> : <Navigate to="/auth" />} />
        <Route path="/tax" element={user ? <TaxFiling /> : <Navigate to="/auth" />} />
        <Route path="/chatbot" element={user ? <ChatbotPage /> : <Navigate to="/auth" />} />
        <Route path="/stocks" element={user ? <StockDashboard /> : <Navigate to="/auth" />} /> {/* ← new route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
