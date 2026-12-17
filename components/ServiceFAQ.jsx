"use client";

import { useState } from "react";

import {
  Plus,
  Minus,
  HelpCircle,
  PackageCheck,
  CalendarDays,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function ServiceFAQ({ service, area }) {
  const [open, setOpen] = useState(0);

  const faqs = service.faqs || [];

  const tips = [
    {
      icon: CalendarDays,
      title: "Plan Your Move",
      description: "Discuss your preferred moving date and requirements in advance.",
    },
    {
      icon: PackageCheck,
      title: "Prepare Your Belongings",
      description: "Make a list of items that need packing and transportation.",
    },
    {
      icon: MapPin,
      title: "Confirm Locations",
      description: "Keep your pickup and delivery addresses ready.",
    },
  ];      

  return (
    <section className="relative overflow-hidden bg-[#f3f7fd] py-16 sm:py-20">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-red-50/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">

          {/* LEFT CONTENT */}
          <div>

            {/* Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">

              <HelpCircle size={16} className="text-[#04367d]" />

              <span className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#04367d]">
                Frequently Asked Questions
              </span>

            </div>

            {/* Heading */}
            <h2 className="mt-6 text-3xl font-black leading-tight text-[#082f65] sm:text-4xl">

              Everything You Need to Know About{" "}

              <span className="text-[#bd1117]">
                {service.name}
              </span>

            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Find answers to common questions about{" "}
              {service.name.toLowerCase()} in {area}. Learn about packing,
              transportation, moving preparation and our services.
            </p>


            {/* MOVING INFORMATION CARD */}
            <div className="relative mt-9 overflow-hidden rounded-3xl bg-gradient-to-br from-[#082f65] to-[#0755a5] p-7 text-white shadow-xl sm:p-8">

              {/* Decoration */}
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[30px] border-white/5" />

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <PackageCheck size={28} />
                </div>

                <p className="mt-6 text-xs font-extrabold uppercase tracking-[2px] text-blue-200">
                  Moving Guide
                </p>

                <h3 className="mt-3 text-2xl font-black leading-tight">
                  Prepare for a Better Moving Experience
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100">
                  A little preparation can make your relocation more organised.
                  Keep these important points in mind before your move.
                </p>


                {/* Tips */}
                <div className="mt-7 space-y-5">

                  {tips.map((tip, index) => {
                    const Icon = tip.icon;

                    return (
                      <div
                        key={tip.title}
                        className="flex items-start gap-4"
                      >

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                          <Icon size={20} />
                        </div>

                        <div>
                          <h4 className="text-sm font-extrabold">
                            {tip.title}
                          </h4>

                          <p className="mt-1 text-xs leading-6 text-blue-100">
                            {tip.description}
                          </p>
                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* Bottom note */}
                <div className="mt-7 flex items-center gap-2 border-t border-white/15 pt-5 text-xs font-semibold text-blue-100">

                  <CheckCircle2 size={16} />

                  All Over India Service

                </div>

              </div>

            </div>

          </div>


          {/* RIGHT FAQ ACCORDION */}
          <div>

            {faqs.length > 0 ? (

              <div className="space-y-4">

                {faqs.map(([question, answer], index) => {
                  const isOpen = open === index;

                  const updatedQuestion = question.replaceAll(
                    "this area",
                    area
                  );

                  const updatedAnswer = answer.replaceAll(
                    "this area",
                    area
                  );

                  return (

                    <div
                      key={question}
                      className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                        isOpen
                          ? "border-blue-200 shadow-[0_12px_35px_rgba(4,54,125,0.09)]"
                          : "border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md"
                      }`}
                    >

                      {/* QUESTION */}
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                      >

                        {/* Number */}
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-black transition ${
                            isOpen
                              ? "bg-[#04367d] text-white"
                              : "bg-blue-50 text-[#04367d]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Question */}
                        <span
                          className={`flex-1 text-sm font-extrabold leading-6 sm:text-base ${
                            isOpen
                              ? "text-[#04367d]"
                              : "text-slate-800"
                          }`}
                        >
                          {updatedQuestion}
                        </span>

                        {/* Toggle */}
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#bd1117] text-white"
                              : "bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-[#04367d]"
                          }`}
                        >

                          {isOpen ? (
                            <Minus size={19} />
                          ) : (
                            <Plus size={19} />
                          )}

                        </span>

                      </button>


                      {/* ANSWER */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >

                        <div className="overflow-hidden">

                          <div className="ml-[76px] border-l-2 border-blue-100 px-5 pb-6 pr-5 sm:ml-[84px]">

                            <p className="text-sm leading-7 text-slate-600">
                              {updatedAnswer}
                            </p>

                            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-700">

                              <ShieldCheck size={16} />

                              Helpful information from Shivam Packers and Movers Chennai.

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  );
                })}

              </div>

            ) : (

              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">

                <HelpCircle
                  className="mx-auto text-blue-700"
                  size={35}
                />

                <p className="mt-4 font-bold text-slate-800">
                  FAQs coming soon
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Information about this service will be updated here.
                </p>

              </div>

            )}

          </div>

        </div>


        {/* BOTTOM INFORMATION BANNER */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:flex-row sm:px-8">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
              <MapPin size={23} />
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#082f65]">
                Moving Services Across India
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Explore Shivam Packers and Movers Chennai services in {area} and other locations.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-5 py-3 text-xs font-extrabold text-[#04367d]">

            Explore Our Services

            <ArrowRight size={16} />

          </div>

        </div>

      </div>

    </section>
  );
}