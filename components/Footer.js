import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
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

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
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

export default function Footer() {
  return (
    <footer className="bg-[#04367d] text-white">

      {/* CTA Section */}
      <div className="border-b border-white/20">

        <div className="max-w-7xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-center md:text-left">

            <h2 className="text-2xl md:text-3xl font-bold">
              Planning Your Next Move?
            </h2>

            <p className="text-white/75 mt-3 text-sm md:text-base">
              Make your relocation simple, safe and stress-free
              with Shivam Packers and Movers Chennai.
            </p>

          </div>

          <Link
            href="/contact"
            className="bg-[#bd1117] hover:bg-white hover:text-[#04367d] text-white px-7 py-4 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 shrink-0"
          >
            Get Free Quote
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Company Information */}
          <div>

           <Link
  href="/"
  className="mb-5 inline-flex rounded-xl bg-white p-3"
>
  <Image
    src="/shivamlogo.png"
    alt="Shivam Packers and Movers Chennai"
    width={220}
    height={80}
    className="h-auto w-[190px] object-contain"
    priority
  />
</Link>

            <p className="text-white/75 text-sm leading-7">
              Shivam Packers and Movers Chennai provides reliable packing,
              moving and transportation services. We handle every
              relocation with care, safety and professionalism.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-6">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#bd1117] flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-bold mb-7 relative">
              Quick Links

              <span className="absolute left-0 -bottom-3 w-12 h-1 bg-[#bd1117] rounded-full"></span>
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-white/75 hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    <ChevronRight
                      size={16}
                      className="text-[#bd1117]"
                    />

                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-lg font-bold mb-7 relative">
              Our Services

              <span className="absolute left-0 -bottom-3 w-12 h-1 bg-[#bd1117] rounded-full"></span>
            </h3>

            <ul className="space-y-4">

              {services.map((service) => (
                <li key={service.name}>

                  <Link
                    href={service.href}
                    className="flex items-center gap-2 text-sm text-white/75 hover:text-white hover:translate-x-1 transition-all duration-300"
                  >
                    <ChevronRight
                      size={16}
                      className="text-[#bd1117]"
                    />

                    {service.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Contact Information */}
          <div>

            <h3 className="text-lg font-bold mb-7 relative">
              Contact Information

              <span className="absolute left-0 -bottom-3 w-12 h-1 bg-[#bd1117] rounded-full"></span>
            </h3>

            <div className="space-y-6">

              {/* Address */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={19} className="text-[#bd1117]" />
                </div>

                <div>

                  <h4 className="font-semibold text-sm mb-1">
                    Our Location
                  </h4>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Shivam+Packers+and+Movers+Thirumullaivoyal+Avadi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/75 hover:text-white leading-6"
                  >
                    1, 6th Cross St, Thendral Nagar
                    West, Thirumullaivoyal, Avadi,
                    Tamil Nadu 600062.
                  </a>

                </div>

              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Phone size={19} className="text-[#bd1117]" />
                </div>

                <div>

                  <h4 className="font-semibold text-sm mb-1">
                    Phone Number
                  </h4>

                  <a
                    href="tel:+919003107804"
                    className="text-sm text-white/75 hover:text-white"
                  >
                    +91 90031 07804
                  </a><br />
                  
                   <a
                    href="tel:+917358191109"
                    className="text-sm text-white/75 hover:text-white"
                  >
                    +91 73581 91109
                  </a>

                </div>

              </div>

              {/* Email */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Mail size={19} className="text-[#bd1117]" />
                </div>

                <div>

                  <h4 className="font-semibold text-sm mb-1">
                    Email Address
                  </h4>

                  <a
                    href="mailto:shivampackers4919@gmail.com"
                    className="text-sm text-white/75 hover:text-white break-all"
                  >
                    shivampackers4919@gmail.com
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/20">

        <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-center">

          <p className="text-sm text-white/70">
            © 2026 Shivam Packers and Movers Chennai. All Rights Reserved.
          </p>

          <p className="flex items-center justify-center gap-2 text-sm text-white/70">
  Designed & Developed by

  <a
    href="https://wakeupsolution.in"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WakeUp Solution"
    className="inline-flex items-center"
  >
    <Image
      src="/wakeup.png"
      alt="WakeUp Solution"
      width={130}
      height={40}
      className="h-8 w-auto object-contain"
    />
  </a>
</p>

        </div>

      </div>

    </footer>
  );
}