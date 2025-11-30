import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    try {
      await api.post("/register", form);
      alert("Registered!");
      navigate("/");
    } catch {
      alert("User already exists");
    }
  };

  return (
    <div style={{ width: "400px", margin: "100px auto", textAlign: "center" }}>
      <h2>Create Account</h2>

      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />
      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      />

      <button
        onClick={handleRegister}
        style={{ width: "100%", padding: "12px", background: "green", color: "white" }}
      >
        REGISTER
      </button>

      <p style={{ marginTop: "10px" }}>
        <a href="/">Back to Login</a>
      </p>
    </div>
  );
}
