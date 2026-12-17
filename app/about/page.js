import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Clock,
  PackageCheck,
  MapPin,
  CheckCircle2,
  Home,
  ChevronRight,
} from "lucide-react";

export const metadata = {
  title: "About Us | Shivam Packers and Movers Chennai Chennai",
  description:
    "Learn about Shivam Packers and Movers Chennai Chennai. Established in 2019, providing professional packing, household shifting, office relocation and transportation services.",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative flex h-[300px] items-center overflow-hidden bg-[#04367d]">

  {/* Background Image */}
  <Image
    src="/alterimage.webp"
    alt="About V1 Packers and Movers Chennai"
    fill
    priority
    sizes="100vw"
    className="object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#061a37]/75" />

  {/* Banner Content */}
  <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">

    {/* Breadcrumb */}
    <nav
      aria-label="Breadcrumb"
      className="mb-5 flex items-center gap-2 text-sm text-white/70"
    >
      <Link
        href="/"
        className="flex items-center gap-2 transition hover:text-white"
      >
        <Home size={15} />
        Home
      </Link>

      <ChevronRight size={15} />

      <span className="font-semibold text-white">
        About Us
      </span>
    </nav>

    {/* Heading */}
    <span className="text-xs font-bold uppercase tracking-[3px] text-red-300">
      Get to Know Us
    </span>

    <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
      About V1 Packers & Movers
    </h1>

    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
      Your trusted relocation partner in Chennai, providing
      reliable packing, moving and transportation services
      for homes and businesses.
    </p>

  </div>

</section>

      {/* =====================================
          SECTION 1 - ABOUT HERO + BREADCRUMB
      ====================================== */}

      <section className="relative bg-[#f5f8fc] pb-24 pt-8 lg:pb-32">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

         


          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

            {/* LEFT CONTENT */}

            <div>

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#04367d]">
                <span className="h-2 w-2 rounded-full bg-[#bd1117]" />
                About Our Company
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#102b50] sm:text-5xl lg:text-[58px]">
                Moving Lives,
                <span className="block text-[#bd1117]">
                  Building Trust.
                </span>
              </h1>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Welcome to Shivam Packers and Movers Chennai Chennai. Since 2019,
                we have been providing packing, moving and relocation
                services for households and businesses. Our focus is on
                careful packing, safe handling and dependable transportation
                to make every relocation easier.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Whether you are shifting your home, relocating your office
                or transporting your vehicle, we work to make your moving
                experience smooth and convenient.
              </p>

              {/* Highlights */}

              <div className="mt-8 grid grid-cols-2 gap-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#04367d]">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#102b50]">
                      Safe Handling
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Careful relocation
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#bd1117]">
                    <Truck size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#102b50]">
                      Reliable Moving
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Moving solutions
                    </p>
                  </div>

                </div>

              </div>

              {/* CTA */}

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#04367d] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#bd1117]"
                >
                  Contact Us
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="tel:+919003107804"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-bold text-[#04367d] transition hover:border-[#04367d]"
                >
                  +91 90031 07804
                </a>

              </div>

            </div>

            {/* RIGHT IMAGE */}

            <div className="relative">

              <div className="relative aspect-[5/4] overflow-hidden rounded-[28px]">

                <Image
                  src="/aboutimage.webp"
                  alt="Shivam Packers and Movers Chennai Chennai"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>

              {/* Experience Card */}

              <div className="absolute -bottom-7 left-5 right-5 rounded-2xl bg-white p-5 shadow-xl sm:left-auto sm:right-8 sm:w-64">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#04367d] text-white">
                    <Truck size={28} />
                  </div>

                  <div>
                    <p className="text-3xl font-extrabold text-[#bd1117]">
                      2019
                    </p>

                    <p className="mt-1 text-xs font-semibold text-gray-500">
                      Established Year
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          SECTION 2 - OUR STORY + WHY CHOOSE US
      ====================================== */}

      <section className="relative overflow-hidden bg-white py-24 lg:py-28">

        {/* Background Decoration */}

        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

          {/* Section Heading */}

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#bd1117]">
              Our Journey
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#102b50] sm:text-4xl lg:text-5xl">
              Your Trusted Partner in
              <span className="text-[#bd1117]"> Every Move</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-500">
              Since 2019, Shivam Packers and Movers Chennai has focused on providing
              practical relocation solutions with careful planning,
              professional packing and dependable transportation.
            </p>

          </div>

          {/* Alternating Layout */}

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            {/* LEFT - OUR STORY */}

            <div className="relative order-2 lg:order-1">

              <div className="overflow-hidden rounded-[25px] bg-[#04367d] p-8 text-white sm:p-10">

                <span className="text-xs font-bold uppercase tracking-[2px] text-blue-200">
                  Our Commitment
                </span>

                <h3 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Every Belonging
                  <span className="block text-red-300">
                    Deserves Care.
                  </span>
                </h3>

                <p className="mt-6 text-sm leading-8 text-blue-100">
                  We understand that moving is more than transporting
                  belongings. It is about taking your valuable possessions
                  from one place to another with attention and care.
                </p>

                <div className="mt-8 space-y-5">

                  {[
                    "Careful packing and handling",
                    "Household and office relocation",
                    "Vehicle transportation services",
                    "Customer-focused moving support",
                  ].map((item, index) => (

                    <div key={index} className="flex items-center gap-3">

                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-red-300"
                      />

                      <span className="text-sm font-medium text-white">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

                <Link
                  href="/house-shifting"
                  className="mt-10 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#04367d] transition hover:bg-[#bd1117] hover:text-white"
                >
                  Explore Our Services
                  <ArrowUpRight size={18} />
                </Link>

              </div>

            </div>

            {/* RIGHT - WHY CHOOSE US */}

            <div className="order-1 lg:order-2">

              <span className="text-xs font-bold uppercase tracking-[2px] text-[#bd1117]">
                Why Choose Us
              </span>

              <h3 className="mt-4 text-3xl font-extrabold text-[#102b50] sm:text-4xl">
                Moving Made
                <span className="block text-[#04367d]">
                  Simple & Convenient
                </span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                We focus on the important details that make relocation
                easier, from packing your belongings to transportation
                and delivery.
              </p>

              <div className="mt-9 space-y-7">

                {/* Feature 1 */}

                <div className="group flex gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#04367d] transition group-hover:bg-[#04367d] group-hover:text-white">
                    <ShieldCheck size={27} />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#102b50]">
                      Safe & Careful Handling
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      We focus on handling household and office belongings
                      carefully throughout the moving process.
                    </p>
                  </div>

                </div>

                {/* Feature 2 */}

                <div className="group flex gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#bd1117] transition group-hover:bg-[#bd1117] group-hover:text-white">
                    <Clock size={27} />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#102b50]">
                      Planned Moving Services
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      We coordinate moving requirements and transportation
                      to support a smooth relocation experience.
                    </p>
                  </div>

                </div>

                {/* Feature 3 */}

                <div className="group flex gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#04367d] transition group-hover:bg-[#04367d] group-hover:text-white">
                    <PackageCheck size={27} />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#102b50]">
                      Professional Packing
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      We give attention to packing and organizing items
                      for convenient transportation.
                    </p>
                  </div>

                </div>

                {/* Feature 4 */}

                <div className="group flex gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#bd1117] transition group-hover:bg-[#bd1117] group-hover:text-white">
                    <MapPin size={27} />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#102b50]">
                      Convenient Relocation
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                      Moving solutions for homes, offices and vehicle
                      transportation based on your requirements.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}