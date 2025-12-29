import { useState } from "react";
import api from "../api/axios";

export default function AddSoftware({ onAdded }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/software/add", {
        name,
        description,
        price
      });

      onAdded();
      setName("");
      setDescription("");
      setPrice("");
    } catch {
      alert("Failed to add software");
    }
  };

  return (
    <form className="form-grid" onSubmit={submit}>
      <h3>Add Software</h3>

      <input placeholder="Software Name"
        value={name}
        onChange={e => setName(e.target.value)} />

      <input placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)} />

      <input placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)} />

      <button>Add Software</button>
    </form>
  );
}