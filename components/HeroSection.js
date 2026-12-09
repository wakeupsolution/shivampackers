"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Truck,
  Users,
  MapPin,
  Home,
  BriefcaseBusiness,
  Car,
  Package,
} from "lucide-react";

export default function HeroSection() {
  const services = [
    {
      name: "Household Relocation",
      icon: Home,
      link: "/services/house-shifting",
    },
    {
      name: "Office Shifting",
      icon: BriefcaseBusiness,
      link: "/services/office-relocation",
    },
    {
      name: "Vehicle Transportation",
      icon: Car,
      link: "/services/car-transportation",
    },
    {
      name: "Packing & Moving",
      icon: Package,
      link: "/services/packing-services",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white">

      {/* LEFT BACKGROUND IMAGE */}
      <div
  className="absolute inset-y-0 left-0 z-0 w-full lg:w-[100%]"
  style={{
    backgroundImage: "url('/home-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
{/* Light overlay – more background image visible */}
<div className="absolute inset-0 bg-white/35" />

{/* Soft gradient for text readability */}
<div className="absolute inset-0 bg-gradient-to-r from-white/45 via-white/25 to-transparent" />
</div>

      {/* SUBTLE BACKGROUND PATTERN */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#04367d 1px, transparent 1px)",
          backgroundSize: "25px 25px",
        }}
      />

      {/* MAIN HERO */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

        <div className="grid min-h-[650px] items-center lg:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT CONTENT */}
          <div className="relative z-20 py-16 lg:py-20">

            {/* LABEL */}
            <div className="mb-7 flex items-center gap-3">

              <span className="h-7 w-1 rounded-full bg-[#bd1117]" />

              <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#04367d] sm:text-sm">
                Trusted Packers & Movers in Chennai
              </span>

            </div>

            {/* HEADING */}
            <h1 className="max-w-[620px] text-[42px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#04367d] sm:text-5xl lg:text-[57px] xl:text-[63px]">

              Relocate Your Home
              <br />

              or Office with

              <span className="mt-1 block text-[#bd1117]">
                Complete Peace
                <br className="hidden sm:block" />
                of Mind.
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-[490px] text-base leading-8 text-slate-600 sm:text-lg">
              Professional packing, safe handling and timely delivery.
              We make every relocation organised, secure and stress-free,
              so you can focus on your new beginning.
            </p>

            {/* TRUST FEATURES */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-5">

              <div className="flex items-center gap-3">
                <ShieldCheck
                  size={27}
                  className="shrink-0 text-[#bd1117]"
                />
                <span className="text-sm font-bold text-[#172b4d]">
                  Safe & Secure
                  <br />
                  Handling
                </span>
              </div>

              <div className="h-10 w-px bg-slate-300" />

              <div className="flex items-center gap-3">
                <Truck
                  size={27}
                  className="shrink-0 text-[#bd1117]"
                />
                <span className="text-sm font-bold text-[#172b4d]">
                  On-Time
                  <br />
                  Delivery
                </span>
              </div>

              <div className="h-10 w-px bg-slate-300" />

              <div className="flex items-center gap-3">
                <Users
                  size={27}
                  className="shrink-0 text-[#bd1117]"
                />
                <span className="text-sm font-bold text-[#172b4d]">
                  Professional
                  <br />
                  Team
                </span>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/contact"
                className="group flex items-center gap-5 rounded-full bg-[#bd1117] py-3 pl-7 pr-3 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#a20d13] sm:text-base"
              >
                Get a Moving Estimate

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#bd1117] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={21} />
                </span>
              </Link>

              <Link
                href="/services"
                className="flex items-center gap-3 rounded-full border border-[#04367d]/30 bg-white/80 px-7 py-4 text-sm font-bold text-[#04367d] transition-all duration-300 hover:bg-[#04367d] hover:text-white sm:text-base"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex min-h-[460px] items-center justify-center lg:min-h-[650px]">

            {/* BLUE VISUAL PANEL */}
            <div className="absolute inset-y-8 -right-5 left-0 overflow-hidden rounded-l-[180px] bg-gradient-to-br from-[#0753a0] via-[#04367d] to-[#021b43] sm:rounded-l-[230px] lg:-right-[12vw] lg:left-[-15px]">

              {/* Subtle pattern */}
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                  backgroundSize: "45px 45px",
                }}
              />

              {/* Background circles */}
              <div className="absolute -right-20 top-10 h-[420px] w-[420px] rounded-full border border-white/10" />

              <div className="absolute -right-5 top-24 h-[300px] w-[300px] rounded-full border border-dashed border-white/15 hero-orbit" />

              {/* Soft light */}
              <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-blue-400/20 blur-[100px]" />

              {/* Red accent */}
              <div className="absolute left-0 top-0 h-2 w-full bg-[#bd1117]" />

            </div>

            {/* TRUCK IMAGE */}
            <div className="relative z-10 w-full max-w-[760px] lg:ml-[-35px] hero-truck-wrap">

              <Image
                src="/Modern.png"
                alt="Shivam Packers and Movers 3D moving truck"
                width={1200}
                height={1200}
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="h-auto w-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.18)] hero-truck-image"
              />

            </div>

            {/* DESTINATION CARD */}
            <div className="destination-card absolute right-0 top-[9%] z-20 sm:right-2 lg:right-[-10px]">

              <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xl sm:p-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#bd1117]">
                  <MapPin size={24} />
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400">
                    YOUR NEXT DESTINATION
                  </p>

                  <p className="mt-1 text-sm font-extrabold text-[#04367d]">
                    Moving Made Easy
                  </p>
                </div>

              </div>

            </div>

            {/* PACKING CARD */}
            <div className="packing-card absolute bottom-[8%] left-0 z-20 sm:left-2 lg:left-[-35px]">

              <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xl sm:p-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
                  <Package size={24} />
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400">
                    PROFESSIONAL
                  </p>

                  <p className="mt-1 text-sm font-extrabold text-[#04367d]">
                    Packing Solutions
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* SERVICE STRIP */}
      <div className="relative z-20 mx-auto max-w-[1450px] px-5 pb-10 sm:px-8 lg:px-12">

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_12px_35px_rgba(4,54,125,0.10)] lg:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Link
                href={service.link}
                key={service.name}
                className="group flex items-center justify-center gap-3 border-b border-slate-100 px-3 py-6 transition-all duration-300 hover:bg-red-50/60 sm:gap-4 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >

                <Icon
                  size={32}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#bd1117] transition-transform duration-300 group-hover:-translate-y-1"
                />

                <span className="text-xs font-bold text-[#04367d] sm:text-sm">
                  {service.name}
                </span>

              </Link>
            );
          })}

        </div>

      </div>

    </section>
  );
}