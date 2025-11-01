import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    let users = localStorage.getItem("users");
    if (!users) {
      alert("No users found! Please register first.");
      return;
    }

    users = JSON.parse(users);
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      alert("Invalid credentials!");
      return;
    }

    
    const token = Math.random().toString(36).substr(2, 10);
    const logged = { ...found, token };

    localStorage.setItem("user", JSON.stringify(logged));
    dispatch(setUser(logged));

    alert("Login successful!");
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
