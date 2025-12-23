import { useState } from "react";
import { addContact } from "../services/api";

function ContactForm({ refresh }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addContact(form);
    setForm({ name: "", email: "", phone: "" });
    refresh();
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add Contact</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <button>Add</button>
    </form>
  );
}

export default ContactForm;
