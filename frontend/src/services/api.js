import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getContacts = () => API.get("/contact");
export const addContact = (data) => API.post("/contact", data);
