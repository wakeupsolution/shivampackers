"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const services = [
  { name: "House Shifting", href: "/services/house-shifting" },
  { name: "Office Relocation", href: "/services/office-relocation" },
  { name: "Packing Services", href: "/services/packing-services" },
  { name: "Domestic Moving", href: "/services/domestic-moving" },
  { name: "Bike Transportation", href: "/services/bike-transportation" },
  { name: "Car Transportation", href: "/services/car-transportation" },
  { name: "Sharing and Loading", href: "/services/sharing-loading" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1BHyTq81vQ/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/shivampackers.4919?lqvp=MWoydHMxYzVscnRibA%3D%3D",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ShivamPackersMovers",
    icon: FaYoutube,
  },
];

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  const closeMenu = () => {
    setMobileMenu(false);
    setMobileServices(false);
  };

  return (
    <header className="relative z-50 w-full bg-white">

      {/* ================= TOP BAR ================= */}

      <div className="bg-[#04367d] text-white border-b border-solid border-white/25">

        <div className="max-w-[1600px] mx-auto px-5 md:px-8 xl:px-12">

          <div className="min-h-[44px] flex items-center justify-between gap-4 py-2">

            {/* Contact Information */}

            <div className="flex items-center flex-wrap gap-x-6 gap-y-2">

              <a
                href="tel:+919003107804"
                className="flex items-center gap-2 text-[13px] font-medium tracking-[0.1px] hover:text-red-200 transition-colors"
              >
                <Phone size={15} className="text-[#ff7777]" />
                +91 90031 07804
              </a>

              <span className="hidden sm:block h-[19px] w-px bg-white/30" />

              <a
                href="mailto:shivampackers4919@gmail.com"
                className="hidden sm:flex items-center gap-2 text-[13px] font-medium tracking-[0.1px] hover:text-red-200 transition-colors"
              >
                <Mail size={15} className="text-[#ff7777]" />
                shivampackers4919@gmail.com
              </a>

              <span className="hidden lg:block h-[19px] w-px bg-white/30" />

              <div className="hidden lg:flex items-center gap-2 text-[13px] font-medium">
                <MapPin size={15} className="text-[#ff7777]" />
                Thirumullaivoyal, Avadi, Chennai
              </div>

            </div>

            {/* Social Media */}

            <div className="hidden sm:flex items-center gap-5">

              <span className="text-[11px] font-bold tracking-[1.5px] text-white/75">
                FOLLOW US
              </span>

              <span className="h-[19px] w-px bg-white/30" />

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-white/80 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}

            </div>

          </div>
        </div>
      </div>


      {/* ================= MAIN HEADER ================= */}

      <div className="bg-white border-b border-solid border-[#dce3ec]">

        <div className="max-w-[1600px] mx-auto px-5 md:px-8 xl:px-12">

          <div className="min-h-[94px] flex items-center justify-between gap-6">

            {/* LOGO */}

            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center shrink-0"
            >
              <img
                src="/shivamlogo.webp"
                alt="Shivam Packers and Movers Chennai"
                className="w-[auto] md:w-[auto] h-[90px] object-contain"
              />
            </Link>


            {/* DESKTOP NAVIGATION */}

            <nav className="hidden lg:flex items-center justify-center gap-7 xl:gap-9">

              <Link
                href="/"
                className="text-[15px] xl:text-[16px] font-semibold text-[#26364d] hover:text-[#bd1117] transition-colors"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="text-[15px] xl:text-[16px] font-semibold text-[#26364d] hover:text-[#bd1117] transition-colors"
              >
                About Us
              </Link>


              {/* SERVICES DROPDOWN */}

              <div className="relative group">

                <button
                  type="button"
                  className="flex items-center gap-1.5 py-5 text-[15px] xl:text-[16px] font-semibold text-[#26364d] group-hover:text-[#bd1117] transition-colors"
                >
                  Services

                  <ChevronDown
                    size={16}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                </button>

                <div className="absolute top-full left-0 w-[255px] pt-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">

                  <div className="bg-white border border-solid border-[#dce3ec] rounded-lg shadow-xl overflow-hidden">

                    {services.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="block px-5 py-3 text-[13px] font-medium text-[#34445c] border-b border-solid border-[#edf0f4] last:border-0 hover:bg-[#f4f7fc] hover:text-[#bd1117] transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}

                  </div>
                </div>

              </div>


              <Link
                href="/gallery"
                className="text-[15px] xl:text-[16px] font-semibold text-[#26364d] hover:text-[#bd1117] transition-colors"
              >
                Gallery
              </Link>

              <Link
                href="/contact"
                className="text-[15px] xl:text-[16px] font-semibold text-[#26364d] hover:text-[#bd1117] transition-colors"
              >
                Contact Us
              </Link>

            </nav>


            {/* RIGHT SIDE CONTACT */}

            <div className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0">

              {/* Phone */}

              <a
                href="tel:+919003107804"
                className="flex items-center gap-3 group"
              >

                <div className="w-[46px] h-[46px] rounded-full bg-[#edf4ff] flex items-center justify-center text-[#04367d] group-hover:bg-[#04367d] group-hover:text-white transition-all duration-300">
                  <Phone size={20} />
                </div>

                <div className="leading-tight">

                  <p className="text-[11px] text-[#8290a4] font-medium mb-1">
                    Call Us Anytime
                  </p>

                  <p className="text-[17px] xl:text-[19px] font-extrabold text-[#04367d] whitespace-nowrap tracking-[-0.3px]">
                    +91 90031 07804
                  </p>

                </div>

              </a>


              {/* Quote Button */}

              <Link
                href="/contact"
                className="flex items-center justify-center gap-3 bg-[#bd1117] hover:bg-[#04367d] text-white pl-6 pr-4 py-3 rounded-full text-[14px] font-bold whitespace-nowrap shadow-md hover:shadow-lg transition-all duration-300"
              >
                Get Free Quote

                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight size={18} />
                </span>
              </Link>

            </div>


            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
              className="lg:hidden w-11 h-11 rounded-lg bg-[#04367d] text-white flex items-center justify-center hover:bg-[#bd1117] transition-colors"
            >
              {mobileMenu ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>
        </div>
      </div>


      {/* ================= MOBILE NAVIGATION ================= */}

      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-solid border-[#dce3ec] shadow-xl transition-all duration-300 ${
          mobileMenu
            ? "visible opacity-100 translate-y-0"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >

        <div className="max-h-[calc(100vh-100px)] overflow-y-auto px-5 py-5">

          <nav className="flex flex-col">

            <Link
              href="/"
              onClick={closeMenu}
              className="py-3.5 text-[15px] font-semibold text-[#26364d] border-b border-solid border-[#edf0f4] hover:text-[#bd1117]"
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={closeMenu}
              className="py-3.5 text-[15px] font-semibold text-[#26364d] border-b border-solid border-[#edf0f4] hover:text-[#bd1117]"
            >
              About Us
            </Link>


            {/* MOBILE SERVICES */}

            <button
              type="button"
              onClick={() => setMobileServices(!mobileServices)}
              className="flex items-center justify-between py-3.5 text-[15px] font-semibold text-[#26364d] border-b border-solid border-[#edf0f4]"
            >
              Services

              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  mobileServices ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServices && (
              <div className="bg-[#f5f8fc] px-4 py-2 border-b border-solid border-[#dce3ec]">

                {services.map((service) => (
                  <Link
                    key={service.name}
                    href={service.href}
                    onClick={closeMenu}
                    className="block py-3 text-[13px] font-medium text-[#526176] border-b border-solid border-[#e4e9f0] last:border-0 hover:text-[#bd1117]"
                  >
                    {service.name}
                  </Link>
                ))}

              </div>
            )}


            <Link
              href="/gallery"
              onClick={closeMenu}
              className="py-3.5 text-[15px] font-semibold text-[#26364d] border-b border-solid border-[#edf0f4] hover:text-[#bd1117]"
            >
              Gallery
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="py-3.5 text-[15px] font-semibold text-[#26364d] border-b border-solid border-[#edf0f4] hover:text-[#bd1117]"
            >
              Contact Us
            </Link>

          </nav>


          {/* MOBILE PHONE */}

          <a
            href="tel:+919003107804"
            className="flex items-center gap-3 mt-5 mb-5"
          >

            <div className="w-11 h-11 rounded-full bg-[#edf4ff] flex items-center justify-center text-[#04367d]">
              <Phone size={20} />
            </div>

            <div>
              <p className="text-[11px] text-[#8290a4] mb-1">
                Call Us Anytime
              </p>

              <p className="text-[17px] font-extrabold text-[#04367d]">
                +91 90031 07804
              </p>
            </div>

          </a>


          {/* MOBILE QUOTE BUTTON */}

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex items-center justify-center gap-3 w-full bg-[#bd1117] hover:bg-[#04367d] text-white py-3.5 rounded-full text-[14px] font-bold transition-colors"
          >
            Get Free Quote
            <ArrowUpRight size={19} />
          </Link>


          {/* MOBILE CONTACT */}

          <div className="mt-5 pt-4 border-t border-solid border-[#dce3ec] space-y-3">

            <a
              href="mailto:shivampackers4919@gmail.com"
              className="flex items-center gap-2.5 text-[13px] text-[#526176]"
            >
              <Mail size={16} className="text-[#bd1117] shrink-0" />
              shivampackers4919@gmail.com
            </a>

            <div className="flex items-center gap-2.5 text-[13px] text-[#526176]">
              <MapPin size={16} className="text-[#bd1117] shrink-0" />
              Thirumullaivoyal, Avadi, Chennai
            </div>

          </div>


          {/* MOBILE SOCIAL ICONS */}

          <div className="flex items-center gap-3 mt-5">

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-[#edf4ff] flex items-center justify-center text-[#04367d] hover:bg-[#bd1117] hover:text-white transition-all"
                >
                  <Icon size={15} />
                </a>
              );
            })}

          </div>

        </div>
      </div>

    </header>
  );
}