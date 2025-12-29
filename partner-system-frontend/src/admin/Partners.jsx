import { useEffect, useState } from "react";
import api from "../api/axios";
import AddPartner from "./AddPartner";
import PartnerSellers from "./PartnerSellers";

export default function Partners() {
  const [partners, setPartners] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const load = () => {
    api.get(`/admin/partners/${user.id}`)
      .then(res => setPartners(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <AddPartner onAdded={load} />

      <h2>Partners</h2>
      <ul>
        {partners.map(p => (
          <li key={p.id}>
            {p.name} ({p.email})
            <PartnerSellers partnerId={p.id} />
          </li>
        ))}
      </ul>
    </>
  );
}