import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

export const metadata = {
  title: "Contact Us | Shivam Packers and Movers Chennai",
  description:
    "Contact Shivam Packers and Movers Chennai for house shifting, office relocation, packing and transportation services. Call or WhatsApp us for a free quote.",
};

const phone = "+919003107804";
const email = "shivampackers4919@gmail.com";

export default function ContactPage() {
  return (
    <main className="bg-white">

      {/* BANNER */}
      <section className="relative flex h-[300px] items-center overflow-hidden bg-[#04367d]">
        <Image
          src="/alterimage.jpg"
          alt="Shivam Packers and Movers Chennai"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#061a37]/80" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-white/75">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight size={15} />
            <span className="text-white">Contact Us</span>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-red-400">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Ready to move? Get in touch with our team for reliable and
            professional packing and moving services.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">

          {/* HEADING */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#bd1117]">
              Contact Information
            </p>

            <h2 className="text-3xl font-bold text-[#04367d] sm:text-4xl">
              Let's Plan Your Move Together
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Whether you are planning a house shift, office relocation or
              vehicle transportation, our team is ready to assist you.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-5">

            {/* LEFT CONTACT DETAILS */}
            <div className="space-y-6 lg:col-span-2">

              <div className="rounded-2xl bg-[#04367d] p-7 text-white sm:p-8">
                <h3 className="text-2xl font-bold">
                  Get In Touch With Us
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/75">
                  Contact our team for moving assistance, service details
                  and a free quotation.
                </p>

                <div className="mt-8 space-y-6">

                  <a
                    href={`tel:${phone}`}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-red-400">
                      <Phone size={22} />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">Call Us</p>
                      <p className="mt-1 font-semibold">
                        +91 90031 07804
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${email}`}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-red-400">
                      <Mail size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-white/60">Email Address</p>
                      <p className="mt-1 break-all font-semibold">
                        {email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-red-400">
                      <MapPin size={22} />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">Our Location</p>
                      <p className="mt-1 text-sm font-medium leading-6">
                        1, 6th Cross St, Thendral Nagar East,
                        Thirumullaivoyal, Avadi,
                        Tamil Nadu 600062.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-red-400">
                      <Clock size={22} />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">Business Hours</p>
                      <p className="mt-1 font-semibold">
                        Monday – Sunday
                      </p>
                      <p className="mt-1 text-sm text-white/75">
                        Contact us for availability.
                      </p>
                    </div>
                  </div>

                </div>

                <a
                  href={`https://wa.me/${phone.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 flex w-full items-center justify-center gap-2 rounded-lg bg-[#bd1117] px-5 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#04367d]"
                >
                  <MessageCircle size={19} />
                  Chat on WhatsApp
                  <ArrowUpRight size={17} />
                </a>
              </div>

              {/* TRUST CARD */}
              
            </div>

            {/* RIGHT ENQUIRY FORM */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_10px_45px_rgba(4,54,125,0.08)] sm:p-9 lg:col-span-3">

              <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-widest text-[#bd1117]">
                  Send An Enquiry
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#04367d] sm:text-3xl">
                  Request A Free Quote
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Fill in your details and moving requirements. Our team
                  will get in touch with you.
                </p>
              </div>

              <form
                action={`https://wa.me/${phone.replace("+", "")}`}
                method="get"
                target="_blank"
                className="space-y-5"
              >
                <input
                  type="hidden"
                  name="text"
                  value=""
                />

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      required
                      pattern="[0-9+\s()-]{8,18}"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Select Service *
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-600 outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>House Shifting</option>
                    <option>Office Relocation</option>
                    <option>Packing Services</option>
                    <option>Domestic Moving</option>
                    <option>Bike Transportation</option>
                    <option>Car Transportation</option>
                    <option>Other Services</option>
                  </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Pickup Location *
                    </label>
                    <input
                      type="text"
                      name="pickup"
                      placeholder="From location"
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Delivery Location *
                    </label>
                    <input
                      type="text"
                      name="delivery"
                      placeholder="To location"
                      required
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Moving Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm text-gray-600 outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your moving requirements..."
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#04367d] focus:ring-2 focus:ring-[#04367d]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#bd1117] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#04367d]"
                >
                  Send Enquiry on WhatsApp
                  <ArrowUpRight size={19} />
                </button>

                <p className="text-center text-xs text-gray-400">
                  Your enquiry will open in WhatsApp for submission.
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-7">
            <p className="text-sm font-bold uppercase tracking-widest text-[#bd1117]">
              Find Us
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#04367d]">
              Our Location
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <iframe
              title="Shivam Packers and Movers Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.436959544602!2d80.13809580000002!3d13.134814800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526313a4b1e9a3%3A0xd46968f7a0093453!2sshivam%20packers%20and%20movers%20Chennai!5e0!3m2!1sen!2sin!4v1796965972548!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

        </div>
      </section>

    </main>
  );
}