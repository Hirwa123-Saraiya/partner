import { useEffect, useState } from "react";
import api from "../api/axios";

export default function SoftwareList() {
  const [software, setSoftware] = useState([]);

  useEffect(() => {
    api.get("/software")
      .then(res => setSoftware(res.data));
  }, []);

  return (
    <>
      <h2>Available Software</h2>

      {software.map(s => (
        <div key={s.id} className="card">
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <strong>₹{s.price}</strong>
        </div>
      ))}
    </>
  );
}