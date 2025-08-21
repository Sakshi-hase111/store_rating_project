import React, { useEffect, useState } from "react";
import axios from "axios";

function StoreList() {
  const [stores, setStores] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [rating, setRating] = useState({});

  // Fetch stores on page load
  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("/api/stores");
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores", err);
    }
  };

  // Add new store
  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/stores", { name, email, address });
      setName("");
      setEmail("");
      setAddress("");
      fetchStores();
    } catch (err) {
      alert("Error adding store");
      console.error(err);
    }
  };

  // Give rating
  const handleRate = async (storeId) => {
    const token = localStorage.getItem("token"); // Login ke time save karna hai
    if (!token) {
      alert("Please login first");
      return;
    }
    try {
      await axios.post(
        `/api/stores/${storeId}/rate`,
        { rating: Number(rating[storeId]) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRating({ ...rating, [storeId]: "" });
      fetchStores();
    } catch (err) {
      alert("Error giving rating");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Stores</h2>
      <ul>
        {stores.map((store) => (
          <li key={store.id} style={{ marginBottom: "15px" }}>
            <b>{store.name}</b> ({store.email}) - {store.address}
            <br />
            <b>Rating: {store.overallRating}</b>
            <br />
            <input
              type="number"
              placeholder="Give rating 1-5"
              value={rating[store.id] || ""}
              onChange={(e) =>
                setRating({ ...rating, [store.id]: e.target.value })
              }
            />
            <button onClick={() => handleRate(store.id)}>Rate</button>
            <hr />
          </li>
        ))}
      </ul>

      <h3>Add New Store</h3>
      <form onSubmit={handleAddStore}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <br />
        <button type="submit">Add Store</button>
      </form>
    </div>
  );
}

export default StoreList;