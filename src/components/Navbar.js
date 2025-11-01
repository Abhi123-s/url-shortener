
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../redux/authSlice";
import "./Navbar.css";

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");
  
  if (confirmLogout) {
    dispatch(removeUser());
    try {
      localStorage.removeItem("urls");
    } catch (e) {}

    alert("You have been logged out successfully!");
    navigate("/login");
  }
};


  return (
    <nav className="navbar">
      <h2 className="logo">URL Shortener</h2>

      <div className="nav-links">
        {!user ? (
          
          <>
            
            {location.pathname !== "/register" && <Link to="/register">Signup</Link>}
            {location.pathname !== "/login" && <Link to="/login">Login</Link>}
          </>
        ) : (
          
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
