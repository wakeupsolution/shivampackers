import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  MapPinned,
  Globe2,
  CheckCircle2,
} from "lucide-react";

import { areas, areaSlug } from "@/app/data/areas";

export default function ServiceAreaLinks({ serviceSlug, currentArea }) {
  const serviceName = serviceSlug
    .replaceAll("-", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f7fd] to-white py-16 sm:py-20">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-red-50/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">

              <MapPinned size={16} className="text-[#04367d]" />

              <span className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#04367d]">
                Our Service Locations
              </span>

            </div>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[#082f65] sm:text-4xl">

              Find Our{" "}
              <span className="text-[#bd1117]">
                {serviceName}
              </span>{" "}
              Services Near You

            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Explore our service locations below. Select your preferred area
              to learn more about {serviceName.toLowerCase()} services from
              Shivam Packers and Movers Chennai.
            </p>

          </div>

          {/* LOCATION COUNT */}
          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-blue-100 bg-white px-5 py-4 shadow-sm">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
              <MapPin size={24} />
            </div>

            <div>
              <p className="text-2xl font-black text-[#04367d]">
                {areas.length}
              </p>

              <p className="text-xs font-semibold text-slate-500">
                Service Locations
              </p>
            </div>

          </div>

        </div>


        {/* LOCATION CARDS */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {areas.map((area, index) => {
            const isCurrent = area === currentArea;

            return (
              <Link
                key={area}
                href={`/${serviceSlug}/${areaSlug(area)}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isCurrent
                    ? "border-[#04367d] bg-[#04367d] text-white shadow-lg shadow-blue-900/15"
                    : "border-slate-200 bg-white text-slate-800 hover:border-blue-300"
                }`}
              >

                {/* Left content */}
                <div className="flex min-w-0 items-center gap-3">

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                      isCurrent
                        ? "bg-white/15 text-white"
                        : "bg-blue-50 text-[#04367d] group-hover:bg-[#04367d] group-hover:text-white"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0">

                    <h3 className="truncate text-sm font-extrabold">
                      {area}
                    </h3>

                    <p
                      className={`mt-1 text-[11px] font-medium ${
                        isCurrent
                          ? "text-blue-100"
                          : "text-slate-400"
                      }`}
                    >
                      {isCurrent ? "Current location" : serviceName}
                    </p>

                  </div>

                </div>

                {/* Arrow */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "bg-white/15 text-white"
                      : "bg-slate-50 text-slate-400 group-hover:bg-[#04367d] group-hover:text-white"
                  }`}
                >
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                {/* Current location indicator */}
                {isCurrent && (
                  <span className="absolute right-0 top-0 h-1 w-full bg-[#bd1117]" />
                )}

              </Link>
            );
          })}

        </div>


        {/* ALL INDIA BANNER */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-r from-[#082f65] via-[#04367d] to-[#0755a5] p-6 shadow-xl sm:p-8">

          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

            <div className="flex flex-col items-center gap-4 sm:flex-row">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Globe2 size={29} />
              </div>

              <div>

                <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-200">
                  Beyond These Locations
                </p>

                <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">
                  All Over India Service
                </h3>

                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Contact Shivam Packers and Movers Chennai for enquiries about
                  moving services across India.
                </p>

              </div>

            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">

              <a
                href="tel:+919003107804"
                className="rounded-xl bg-white px-6 py-3.5 text-center text-sm font-extrabold text-[#04367d] transition hover:bg-blue-50"
              >
                +91 90031 07804
              </a>

              <a
                href="tel:+917358191109"
                className="rounded-xl border border-white/40 px-6 py-3.5 text-center text-sm font-extrabold text-white transition hover:bg-white/10"
              >
                +91 73581 91109
              </a>

            </div>

          </div>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/15 pt-5 text-xs font-medium text-blue-100 md:justify-start">

            <CheckCircle2 size={15} />

            Select your preferred location to explore service details.

          </div>

        </div>

      </div>

    </section>
  );
}