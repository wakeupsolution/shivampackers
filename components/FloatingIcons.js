"use client";

import { Phone } from "lucide-react";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/919003107804",
    color: "bg-[#25D366]",
    icon: <FaWhatsapp size={25} />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1BHyTq81vQ/",
    color: "bg-[#1877F2]",
    icon: <FaFacebookF size={22} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/shivampackers.4919?lqvp=MWoydHMxYzVscnRibA%3D%3D",
    color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
    icon: <FaInstagram size={23} />,
  },
  {
    name: "Call",
    href: "tel:+919003107804",
    color: "bg-[#bd1117]",
    icon: <Phone size={22} />,
  },
];

export default function FloatingIcons() {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[999] flex flex-col gap-3">

      {socialLinks.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.name === "Call" ? undefined : "_blank"}
          rel={item.name === "Call" ? undefined : "noopener noreferrer"}
          aria-label={item.name}
          title={item.name}
          className={`${item.color} w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 hover:-translate-x-1 transition-all duration-300`}
        >
          {item.icon}
        </a>
      ))}

    </div>
  );
}