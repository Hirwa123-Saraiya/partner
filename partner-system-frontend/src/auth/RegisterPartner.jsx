import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function RegisterPartner() {
  const [admins, setAdmins] = useState([]);
  const [adminId, setAdminId] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/register/admins")
      .then(res => setAdmins(res.data))
      .catch(err => console.error(err));
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/register/partner", {
        name,
        email,
        passwordHash: password,
        role: "Partner",
        parentUserId: adminId
      });

      alert("Partner registered successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data || "Partner registration failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Partner Registration</h2>

      <select value={adminId} onChange={e => setAdminId(e.target.value)}>
        <option value="">Select Admin</option>
        {admins.map(a => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button disabled={!name || !email || !password || !adminId}>
        Register Partner
      </button>
    </form>
  );
}