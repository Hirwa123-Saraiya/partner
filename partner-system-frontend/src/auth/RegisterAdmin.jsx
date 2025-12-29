import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function RegisterAdmin() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/register/admin", {
        name,
        email,
        passwordHash: password,
        role: "Admin",
      });

      alert("Admin registered successfully");
      navigate("/");
    } catch (err) {
      // 🔴 SHOW REAL BACKEND MESSAGE
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Admin Registration</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button disabled={!name || !email || !password}>
        Register Admin
      </button>
    </form>
  );
}