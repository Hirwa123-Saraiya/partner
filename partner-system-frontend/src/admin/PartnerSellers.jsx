import { useEffect, useState } from "react";
import api from "../api/axios";

export default function PartnerSellers({ partnerId }) {
  const [sellers, setSellers] = useState([]);
  const [commission, setCommission] = useState(0);

  useEffect(() => {
    api.get(`/admin/sellers/${partnerId}`)
      .then(res => setSellers(res.data))
      .catch(err => console.error(err));

    api.get(`/admin/commission/${partnerId}`)
      .then(res => setCommission(res.data.totalCommission))
      .catch(err => console.error(err));
  }, [partnerId]);

  return (
    <>
      <h4>Sellers</h4>
      <p>Total Commission: ₹{commission}</p>

      <ul>
        {sellers.map(s => (
          <li key={s.id}>
            {s.name} – {s.isBlocked ? "Blocked" : "Active"}
          </li>
        ))}
      </ul>
    </>
  );
}