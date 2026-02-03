import { useState } from "react";
import Navbar from "../Components/Navbar";


export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé ! Merci " + form.name);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="pt-24 px-4">
      <Navbar cart={[]} />
      <h1 className="text-3xl font-bold mb-6 text-center">Contactez-nous</h1>
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4"
      >
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Votre nom"
          className="border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Votre email"
          className="border p-2 rounded"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Votre message"
          className="border p-2 rounded"
          rows="5"
          required
        />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
          Envoyer
        </button>
      </form>
    </div>
  );
}
