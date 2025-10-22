// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSignUpRedirect = () => navigate("/register");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form refresh
    setErrorMessage("");

    try {
      const res = await axios.post("http://localhost:5500/api/users/login", {
        email,
        password,
      });

      console.log("Login response:", res.data); // Debug response

      if (res.data && res.data.token) {
        // Save token to localStorage
        localStorage.setItem("token", res.data.token);
        // Navigate to Home page
        navigate("/");
      } else if (res.data && res.data.message) {
        setErrorMessage(res.data.message);
      } else {
        setErrorMessage("Invalid response from server.");
      }
    } catch (err) {
      console.error("Login error:", err);
      if (err.response?.data?.message) {
        setErrorMessage(err.response.data.message);
      } else {
        setErrorMessage("Login failed: Network or server error.");
      }
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.mainTitle}>Login to your account</h1>

        <form style={styles.formSection} onSubmit={handleSubmit}>
          {errorMessage && <p style={styles.errorMessage}>{errorMessage}</p>}

          <h2 style={styles.sectionTitle}>Your Email</h2>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={styles.fullWidthInput}
            required
          />

          <h2 style={styles.sectionTitle}>Your Password</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={styles.fullWidthInput}
            required
          />

          <button type="submit" style={styles.joinButton}>
            Submit
          </button>

          <p style={styles.loginPrompt}>
            Don't have an account?{" "}
            <span style={styles.loginLink} onClick={handleSignUpRedirect}>
              Create a new account
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: "90vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
    border: "2px solid #0073b1",
    borderRadius: "5px",
    padding: "40px 50px",
    width: "400px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  },
  mainTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#0073b1",
    textAlign: "center",
  },
  formSection: {
    width: "100%",
  },
  sectionTitle: {
    fontSize: "15px",
    fontWeight: "bold",
    margin: "15px 0 8px 0",
    color: "#333",
  },
  fullWidthInput: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "14px",
    marginBottom: "15px",
  },
  joinButton: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#0073b1",
    color: "white",
    border: "none",
    borderRadius: "24px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },
  loginPrompt: {
    fontSize: "14px",
    color: "#666",
    marginTop: "20px",
    textAlign: "center",
  },
  loginLink: {
    color: "#0073b1",
    cursor: "pointer",
    textDecoration: "underline",
  },
  errorMessage: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
    textAlign: "center",
  },
};

export default Login;
