"use client";

import { useState } from "react";
import { Send, CalendarDays } from "lucide-react";

const WHATSAPP_NUMBER = "919003107804";

export default function EnquiryForm({ service, area }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
    date: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^[0-9+\-\s()]{10,15}$/.test(form.phone)) {
      setError("Please enter a valid mobile number.");
      return;
    }

    const message = `
Hello Shivam Packers and Movers Chennai,

I would like to enquire about your service.

Service: ${service.name}
Area: ${area}

Name: ${form.name}
Mobile: ${form.phone}
Moving From: ${form.from}
Moving To: ${form.to}
Moving Date: ${form.date || "Not decided"}

Please contact me.
    `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="text"
        name="name"
        placeholder="Your name"
        value={form.name}
        onChange={handleChange}
        required
        className={inputClass}
      />

      <input
        type="tel"
        name="phone"
        placeholder="Mobile number"
        value={form.phone}
        onChange={handleChange}
        required
        className={inputClass}
      />

      <input
        type="text"
        name="from"
        placeholder="Moving from"
        value={form.from}
        onChange={handleChange}
        required
        className={inputClass}
      />

      <input
        type="text"
        name="to"
        placeholder="Moving to"
        value={form.to}
        onChange={handleChange}
        required
        className={inputClass}
      />

      <div>
        <label className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-500">
          <CalendarDays size={15} />
          Preferred moving date
        </label>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          className={inputClass}
        />
      </div>

      {error && (
        <p className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#04367d] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#bd1117]"
      >
        <Send size={17} />

        Send Enquiry
      </button>

      <p className="text-center text-xs leading-5 text-slate-400">
        Your enquiry will open directly in WhatsApp.
      </p>

    </form>
  );
}