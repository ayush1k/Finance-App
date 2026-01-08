import React, { useState, useEffect } from "react";
import { auth } from "./firebaseConfig";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  setPersistence, 
  browserSessionPersistence 
} from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";

const Auth = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialMode = queryParams.get("mode") === "signup" ? false : true; // default to login if not specified

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(initialMode);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Set persistence and force sign-out on mount so the user always sees the login/signup form
  useEffect(() => {
    setPersistence(auth, browserSessionPersistence)
      .then(() => signOut(auth))
      .catch((err) => console.error("Error setting persistence/signing out:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // Clear previous message
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("Logged in successfully!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("Account created successfully!");
      }
      // After success, navigate to the Home page
      navigate("/home");
    } catch (error) {
      console.error("Authentication error:", error);
      setMessage(error.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      {message && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            style={{ width: "100%", padding: "8px" }}
            required 
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            style={{ width: "100%", padding: "8px" }}
            required 
          />
        </div>
        <button type="submit" style={{ width: "100%", padding: "10px", marginBottom: "10px" }}>
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} style={{ width: "100%", padding: "10px" }}>
        {isLogin ? "Switch to Sign Up" : "Switch to Login"}
      </button>
    </div>
  );
};

export default Auth;
