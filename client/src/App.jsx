import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Questions from "./pages/Questions"; // ✅ Added Questions page
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(null); // null = still checking

  // ✅ Check if user is authenticated
  async function checkUser() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setIsAuthenticated(false);
        navigate("/login");
        return;
      }

      const res = await axios.get("http://localhost:5500/api/users/check", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 200) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        navigate("/login");
      }
    } catch (error) {
      console.log("Auth check failed:", error.response?.data || error.message);
      setIsAuthenticated(false);
      navigate("/login");
    }
  }

  useEffect(() => {
    checkUser();
  }, []);

  if (isAuthenticated === null) {
    // Show loading spinner while checking
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Checking authentication...
      </p>
    );
  }

  return (
    <div>
      {/* ✅ Simple Navbar */}
      <nav style={{ textAlign: "center", margin: "20px" }}>
        <Link to="/">Home</Link> {" | "}
        <Link to="/login">Login</Link> {" | "}
        <Link to="/register">Register</Link> {" | "}
        <Link to="/questions">Questions</Link>
      </nav>

      {/* ✅ App Routes */}
      <Routes>
        {/* Protected routes */}
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/questions"
          element={isAuthenticated ? <Questions /> : <Navigate to="/login" />}
        />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Fallback for invalid routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
