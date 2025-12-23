const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Contact = require("./models/Contact");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/contactdb")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ADD CONTACT
app.post("/contact", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.send(contact);
});

// GET ALL CONTACTS
app.get("/contact", async (req, res) => {
  const contacts = await Contact.find();
  res.send(contacts);
});

// UPDATE CONTACT (EDIT)
app.put("/contact/:id", async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(updated);
});

// DELETE CONTACT
app.delete("/contact/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.send({ message: "Contact deleted" });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
