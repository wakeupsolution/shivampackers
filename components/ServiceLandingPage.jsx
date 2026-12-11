import { notFound } from "next/navigation";
import {
  services,
} from "@/app/data/services";

import {
  areas,
  areaSlug,
} from "@/app/data/areas";

import ServiceHero from "./ServiceHero";
import ServiceContent from "./ServiceContent";
import ServiceFAQ from "./ServiceFAQ";
import ServiceAreaLinks from "./ServiceAreaLinks";

import {
  ShieldCheck,
  PackageCheck,
  MapPinned,
  Headset,
  ArrowRight,
  Phone,
  Truck,
  CheckCircle2,
} from "lucide-react";


/* =========================================
   SEO METADATA
========================================= */

export function makeMetadata(serviceSlug, areaParam) {
  const service = services[serviceSlug];

  const area = areas.find(
    (item) => areaSlug(item) === areaParam
  );

  if (!service || !area) return {};

  const title = `${service.name} in ${area} | Shivam Packers`;

  const description =
    `Looking for ${service.keyword.toLowerCase()} in ${area}? Contact Shivam Packers and Movers Chennai for moving enquiries across India. Call +91 90031 07804 or +91 73581 91109.`;

  return {
    title,
    description,

    alternates: {
      canonical: `/${serviceSlug}/${areaParam}`,
    },

    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}


/* =========================================
   STATIC AREA PARAMETERS
========================================= */

export function generateAreaParams() {
  return areas.map((area) => ({
    area: areaSlug(area),
  }));
}


/* =========================================
   TRUST HIGHLIGHTS
========================================= */

const highlights = [
  {
    icon: PackageCheck,
    title: "Packing Assistance",
    description: "Support for preparing your belongings.",
  },
  {
    icon: Truck,
    title: "Moving Support",
    description: "Local and intercity moving enquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Handling",
    description: "Discuss protection for your belongings.",
  },
  {
    icon: Headset,
    title: "Customer Assistance",
    description: "Speak with our team about your move.",
  },
];


/* =========================================
   MAIN SERVICE LANDING PAGE
========================================= */

export default function ServiceLandingPage({
  serviceSlug,
  areaParam,
}) {
  const service = services[serviceSlug];

  const area = areas.find(
    (item) => areaSlug(item) === areaParam
  );

  if (!service || !area) {
    notFound();
  }

  const image = `/images/services/${serviceSlug}.webp`;

  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          SECTION 1 - HERO + ENQUIRY FORM
      ===================================== */}

      <ServiceHero
        service={service}
        area={area}
      />


      {/* =====================================
          SECTION 2 - TRUST HIGHLIGHTS
      ===================================== */}

      <section className="relative z-10 mx-auto -mt-2 max-w-7xl px-5 lg:px-8">

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_15px_45px_rgba(15,23,42,0.07)] sm:grid-cols-2 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex items-center gap-4 p-6 ${
                  index !== 0
                    ? "border-t border-slate-100 sm:border-t-0 sm:border-l"
                    : ""
                }`}
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =====================================
          SECTION 3 - SERVICE CONTENT + IMAGE
      ===================================== */}

      <div className="pt-10 lg:pt-16">

        <ServiceContent
          service={service}
          area={area}
          image={image}
        />

      </div>


      {/* =====================================
          SECTION 4 - CONTACT BANNER
      ===================================== */}

      <section className="relative overflow-hidden bg-[#04367d]">

        {/* Background decoration */}

        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-white/5" />

        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[50px] border-white/5" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 py-12 text-center lg:flex-row lg:px-8 lg:py-14 lg:text-left">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100">

              <MapPinned size={15} />

              All Over India Service

            </div>

            <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl">

              Need Help With Your{" "}

              <span className="text-blue-200">
                {service.name}?
              </span>

            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">

              Contact Shivam Packers and Movers Chennai to discuss your moving requirements in {area} and across India.

            </p>

          </div>


          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px]">

            <a
              href="tel:+919003107804"
              className="flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#04367d] shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
            >

              <Phone size={19} />

              +91 90031 07804

              <ArrowRight size={17} />

            </a>


            <a
              href="tel:+917358191109"
              className="flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-white/20"
            >

              <Phone size={19} />

              +91 73581 91109

            </a>

          </div>

        </div>

      </section>


      {/* =====================================
          SECTION 5 - FAQ
      ===================================== */}

      <div className="py-0 lg:py-0">

        <ServiceFAQ
          service={service}
          area={area}
        />

      </div>


      {/* =====================================
          SECTION 6 - ALL 20 AREA LINKS
      ===================================== */}

      <div className="border-t border-slate-100 bg-white">

        <ServiceAreaLinks
          serviceSlug={serviceSlug}
          currentArea={area}
        />

      </div>


      
    </main>
  );
}