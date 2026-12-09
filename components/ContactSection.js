"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  MessageCircle,
  Package,
} from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    pickup: "",
    delivery: "",
    date: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const updateForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Shivam Packers and Movers!

I would like to enquire about your moving services.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Service: ${form.service}
Pickup Location: ${form.pickup}
Delivery Location: ${form.delivery}
Moving Date: ${form.date}

Message: ${form.message}
`;

    const whatsappURL = `https://wa.me/919003107804?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#04367d] focus:ring-4 focus:ring-blue-900/5";

  return (
    <section className="relative overflow-hidden bg-[#f5f7fb] py-20 lg:py-10">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#04367d] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#bd1117]" />
            Get In Touch
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#102b50] sm:text-4xl lg:text-5xl">
            Let's Make Your
            <span className="text-[#bd1117]"> Next Move </span>
            Easy
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Planning to relocate your home or office? Tell us about your
            moving requirements. Our team is ready to help make your
            relocation simple and hassle-free.
          </p>
        </div>

        {/* Main Contact Card */}
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_25px_80px_rgba(4,54,125,0.10)] lg:grid-cols-[0.85fr_1.35fr]">

          {/* LEFT CONTACT PANEL */}
          <div className="relative overflow-hidden bg-[#04367d] p-8 text-white sm:p-10 lg:p-12">

            {/* Decorative circles */}
            <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[40px] border-white/5" />

            <div className="relative z-10">

              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Truck size={30} className="text-white" />
              </div>

              <h3 className="text-3xl font-bold leading-tight">
                Let's Talk About
                <span className="block text-red-300">Your Move.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-blue-100">
                From careful packing to safe transportation, we are here
                to support your relocation journey.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">

                <a
                  href="tel:+919003107804"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 transition group-hover:bg-[#bd1117]">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-blue-200">
                      Call Us
                    </p>
                    <p className="mt-1 text-base font-bold">
                      +91 90031 07804
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:shivampackers4919@gmail.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 transition group-hover:bg-[#bd1117]">
                    <Mail size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-200">
                      Email Address
                    </p>
                    <p className="mt-1 break-all text-sm font-bold">
                      shivampackers4919@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-blue-200">
                      Our Location
                    </p>
                    <p className="mt-1 text-sm font-bold leading-6">
                      Thirumullaivoyal, Avadi,
                      <br />
                      Chennai, Tamil Nadu - 600062
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-blue-200">
                      Enquiry Support
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      Contact us for service details
                    </p>
                  </div>
                </div>

              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/919003107804"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 flex w-full items-center justify-center gap-3 rounded-xl bg-[#bd1117] px-5 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#04367d]"
              >
                <MessageCircle size={19} />
                Chat With Us on WhatsApp
                <ArrowUpRight size={17} />
              </a>

              {/* Trust Badge */}
              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-7">
                <ShieldCheck size={27} className="shrink-0 text-blue-200" />
                <div>
                  <p className="text-sm font-bold">
                    Moving Since 2019
                  </p>
                  <p className="mt-1 text-xs text-blue-200">
                    Professional packing and moving services
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="p-7 sm:p-10 lg:p-12">

            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#bd1117]">
                Request a Free Quote
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-[#102b50] sm:text-3xl">
                Tell Us About Your Move
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Fill in your details below. Our team will receive your
                enquiry through WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name and Phone */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={updateForm}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={updateForm}
                    className={inputClass}
                    pattern="[0-9+\-\s]{10,15}"
                    required
                  />
                </div>

              </div>

              {/* Email and Service */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={updateForm}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Moving Service <span className="text-red-500">*</span>
                  </label>

                  <select
                    name="service"
                    value={form.service}
                    onChange={updateForm}
                    className={inputClass}
                    required
                  >
                    <option value="">Select a service</option>
                    <option>House Shifting</option>
                    <option>Office Relocation</option>
                    <option>Packing Services</option>
                    <option>Domestic Moving</option>
                    <option>Bike Transportation</option>
                    <option>Car Transportation</option>
                  </select>
                </div>

              </div>

              {/* Pickup and Delivery */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Pickup Location <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="pickup"
                    placeholder="Moving from"
                    value={form.pickup}
                    onChange={updateForm}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Delivery Location <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="delivery"
                    placeholder="Moving to"
                    value={form.delivery}
                    onChange={updateForm}
                    className={inputClass}
                    required
                  />
                </div>

              </div>

              {/* Moving Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Preferred Moving Date
                </label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={updateForm}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Additional Requirements
                </label>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us more about your moving requirements..."
                  value={form.message}
                  onChange={updateForm}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#bd1117] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-red-900/10 transition hover:-translate-y-1 hover:bg-[#04367d]"
              >
                Send Enquiry on WhatsApp
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                <ShieldCheck size={15} className="text-green-600" />
                Your details will be included in your WhatsApp enquiry.
              </div>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}