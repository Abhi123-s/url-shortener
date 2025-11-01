import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RedirectPage from "./pages/RedirectPage";
import PrivateRoute from "./components/PrivateRoute";
import { useSelector } from "react-redux";

export default function App() {
  const user = useSelector((state) => state.auth.user);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        {/* Route to handle short URLs */}
        <Route path="/:shortId" element={<RedirectPage />} />
      </Routes>
    </Router>
  );
}
