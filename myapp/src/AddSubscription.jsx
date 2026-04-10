import { useState } from "react";

function AddSubscription({ subscriptions, setSubscriptions }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = () => {

    if (name.trim() === "" || price === "" || date === "") {
      alert("Please fill all fields");
      return;
    }

    if (price <= 0) {
      alert("Price must be greater than 0");
      return;
    }

    const newSub = { 
      id: crypto.randomUUID(), 
      name, 
      price: Number(price), 
      date 
    };

    const updated = [...subscriptions, newSub];

    setSubscriptions(updated);
    localStorage.setItem("subscriptions", JSON.stringify(updated));

    alert("Subscription added successfully!");

    setName("");
    setPrice("");
    setDate("");
  };

  return (
    <div className="subscription-card card">
      <h3 className="card-header">Add Subscription</h3>

      <input
        className="input-field"
        placeholder="Service Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="input-field"
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        className="input-field"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={handleAdd}>Add Subscription</button>
    </div>
  );
}

export default AddSubscription;