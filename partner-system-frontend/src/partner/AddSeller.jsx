import { useState } from "react";
import api from "../api/axios";

export default function AddSeller({ onAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [commissionRate, setCommissionRate] = useState("");

  const partner = JSON.parse(localStorage.getItem("user"));

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/partner/add-seller", {
        name,
        email,
        passwordHash: password,
        role: "Seller",
        parentUserId: partner.id,
        commissionRate,
      });

      onAdded();
      setName("");
      setEmail("");
      setPassword("");
      setCommissionRate("");
    } catch (err) {
      alert(err.response?.data || "Failed to add seller");
    }
  };

  return (
    <>
    <div>
    <form onSubmit={submit}>
      <h3>Add Seller</h3>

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

      <input
        placeholder="Commission Rate"
        value={commissionRate}
        onChange={(e) => setCommissionRate(e.target.value)}
      />

      <button disabled={!name || !email || !password}>
        Add Seller
      </button>
    </form>
    </div>
    </>
  );
}