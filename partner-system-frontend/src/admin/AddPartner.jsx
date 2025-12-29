import { useState } from "react";
import api from "../api/axios";

export default function AddPartner({ onAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [commissionRate, setCommissionRate] = useState("");

  const admin = JSON.parse(localStorage.getItem("user"));

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admin/add-partner", {
        name,
        email,
        passwordHash: password,
        role: "Partner",
        parentUserId: admin.id,
        commissionRate: Number(commissionRate) || 0
      });

      alert("Partner added successfully");
      onAdded();

      setName("");
      setEmail("");
      setPassword("");
      setCommissionRate("");
    } catch (err) {
      alert(
        typeof err.response?.data === "string"
          ? err.response.data
          : JSON.stringify(err.response?.data)
      );
    }

  };

  return (
    <form onSubmit={submit}>
      <h3>Add Partner</h3>

      <input placeholder="Name" value={name}
        onChange={e => setName(e.target.value)} />

      <input placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)} />

      <input type="password" placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)} />

      <input
        type="number"
        placeholder="Commission"
        value={commissionRate}
        onChange={e => setCommissionRate(e.target.value)}
      />

      <button disabled={!name || !email || !password}>
        Add Partner
      </button>
    </form>
  );
}