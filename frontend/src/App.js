import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);

  // FETCH CONTACTS
  const getContacts = async () => {
    const res = await axios.get("http://localhost:5000/contact");
    setContacts(res.data);
  };

  useEffect(() => {
    getContacts();
  }, []);

  // ADD or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/contact/${editId}`, {
        name,
        email,
        phone,
      });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/contact", {
        name,
        email,
        phone,
      });
    }

    setName("");
    setEmail("");
    setPhone("");
    getContacts();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/contact/${id}`);
    getContacts();
  };

  // EDIT
  const handleEdit = (c) => {
    setEditId(c._id);
    setName(c.name);
    setEmail(c.email);
    setPhone(c.phone);
  };

  return (
    <div className="container">
      <h2>Contact App</h2>

      <form onSubmit={handleSubmit}>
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
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button>{editId ? "Update" : "Add"}</button>
      </form>

      <hr />

      {contacts.map((c) => (
        <div key={c._id} className="item">
          <p><b>{c.name}</b></p>
          <p>{c.email}</p>
          <p>{c.phone}</p>

          <button onClick={() => handleEdit(c)}>Edit</button>
          <button onClick={() => handleDelete(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
