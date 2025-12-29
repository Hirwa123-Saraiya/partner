import { useEffect, useState } from "react";
import api from "../api/axios";
import AddSeller from "./AddSeller";

export default function Sellers() {
  const [sellers, setSellers] = useState([]);

  const load = () => {
    api.get("/partner/sellers")
      .then(res => setSellers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(load, []);

  const toggleBlock = (id) => {
    api.put(`/partner/toggle-block/${id}`)
      .then(load);
  };

  return (
    <>
      <AddSeller onAdded={load} />

      <h2>My Sellers</h2>
      <ul>
        {sellers.map(s => (
          <li
            key={s.id}
            style={{ color: s.isBlocked ? "red" : "green" }}
          >
            {s.name} – {s.isBlocked ? "Blocked" : "Active"}

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => toggleBlock(s.id)}
            >
              Toggle
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}