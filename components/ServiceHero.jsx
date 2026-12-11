import {
  Phone,
  MapPin,
  ShieldCheck,
  PackageCheck,
  Truck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import ServiceBreadcrumb from "./ServiceBreadcrumb";
import EnquiryForm from "./EnquiryForm";

const features = [
  {
    icon: PackageCheck,
    text: "Packing Assistance",
  },
  {
    icon: ShieldCheck,
    text: "Careful Handling",
  },
  {
    icon: Truck,
    text: "Moving Support",
  },
];

export default function ServiceHero({ service, area }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#f5f8fd]">

      {/* Background decorations */}
      <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full border-[80px] border-blue-100/50" />

      <div className="absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-100/40 blur-3xl" />

      {/* Main container */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:py-12 lg:px-8 lg:py-16">

        {/* Breadcrumb */}
        <ServiceBreadcrumb
          service={service}
          area={area}
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">

          {/* LEFT CONTENT */}
          <div className="relative">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">

              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
              </span>

              <span className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#04367d]">
                All Over India Service
              </span>

            </div>

            {/* Heading */}
            <h1 className="mt-7 max-w-2xl text-4xl font-black leading-[1.15] tracking-tight text-[#082f65] sm:text-5xl lg:text-[54px]">

              {service.keyword}

              <span className="mt-2 block text-[#bd1117]">
                in {area}
              </span>

            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              {service.intro}
            </p>

            {/* Service features */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">

              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                  >

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#04367d]">
                      <Icon size={19} />
                    </div>

                    <span className="text-xs font-bold text-slate-700">
                      {item.text}
                    </span>

                  </div>
                );
              })}

            </div>

            {/* Call buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <a
                href="tel:+919003107804"
                className="group flex items-center justify-center gap-3 rounded-xl bg-[#04367d] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-900/20 transition duration-300 hover:-translate-y-1 hover:bg-[#bd1117]"
              >

                <Phone size={19} />

                +91 90031 07804

                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />

              </a>

              <a
                href="tel:+917358191109"
                className="flex items-center justify-center gap-3 rounded-xl border-2 border-[#04367d] bg-white px-6 py-4 text-sm font-extrabold text-[#04367d] transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
              >

                <Phone size={19} />

                +91 73581 91109

              </a>

            </div>

            {/* Location note */}
            <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-slate-500">

              <MapPin
                size={18}
                className="text-[#bd1117]"
              />

              <span>
                Serving customers in {area} and across India
              </span>

            </div>

            {/* Trust note */}
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-500">

              <CheckCircle2
                size={17}
                className="text-green-600"
              />

              Contact our team for service details and availability.

            </div>

          </div>


          {/* RIGHT ENQUIRY FORM */}
          <div className="relative">

            {/* Decorative border */}
            <div className="absolute -inset-3 rounded-[30px] border border-blue-200/70" />

            <div className="relative rounded-[26px] bg-white p-2 shadow-[0_25px_70px_rgba(4,54,125,0.13)]">

              {/* Form top header */}
              <div className="rounded-t-[20px] bg-gradient-to-r from-[#04367d] to-[#0755a5] px-6 py-6 text-white sm:px-8">

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[2px] text-blue-200">
                      Quick Enquiry
                    </p>

                    <h2 className="mt-2 text-2xl font-black">
                      Get a Free Quote
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                    <Truck size={29} />
                  </div>

                </div>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Tell us about your moving requirements. Our team can assist you.
                </p>

              </div>

              {/* Existing enquiry form */}
              <div className="p-3 sm:p-5">

                <EnquiryForm
                  service={service}
                  area={area}
                />

              </div>

            </div>

            {/* Bottom floating label */}
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-100 bg-white px-5 py-3 shadow-lg">

              <CheckCircle2
                size={17}
                className="text-green-600"
              />

              <span className="text-xs font-bold text-slate-700">
                All Over India Service
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}