import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Clock,
  MapPin,
  PackageCheck,
  Phone,
  CheckCircle2,
  Award,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ContactSection from "@/components/ContactSection";
import HomeSection from "@/components/HomeSection";
import GoogleReviews from "@/components/googleReview";
import VideosSection from "@/components/VideosSection"
export const dynamic = "force-dynamic";

export const revalidate = 0;
const services = [
  {
    number: "01",
    title: "House Shifting",
    description:
      "Safe and reliable household relocation with professional packing and careful handling.",
    image: "/house-shifting-1.webp",
    href: "/services/house-shifting",
  },
  {
    number: "02",
    title: "Office Relocation",
    description:
      "Organised office moving solutions designed to minimise business downtime.",
    image: "/office-relocation-1.webp",
    href: "/services/office-relocation",
  },
  {
    number: "03",
    title: "Packing Services",
    description:
      "Quality packing materials and professional packing for complete item protection.",
    image: "/packing-services-1.webp",
    href: "/services/packing-services",
  },
  {
    number: "04",
    title: "Domestic Moving",
    description:
      "Dependable relocation services connecting cities and destinations across India.",
    image: "/domestic-moving-1.webp",
    href: "/services/domestic-moving",
  },
  {
    number: "05",
    title: "Bike Transportation",
    description:
      "Secure two-wheeler transportation with careful packing and handling.",
    image: "/bike-transportation-1.webp",
    href: "/services/bike-transportation",
  },
  {
    number: "06",
    title: "Car Transportation",
    description:
      "Professional vehicle transportation with attention to safety and delivery.",
    image: "/car-transportation-1.webp",
    href: "/services/car-transportation",
  },
];

export default async function Home() {
  // const galleryImages = await getGalleryImages();
  return (
    <main className="overflow-hidden">
      <HeroSection />

      {/* ================= ABOUT SECTION ================= */}

      <section className="relative py-20 lg:py-28 bg-[#f7f9fc] overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-100/30 rounded-full blur-3xl" />

        <div className="relative max-w-[1300px] mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* ================= IMAGE SIDE ================= */}

            <div className="about-image relative">
              {/* Main Image */}
              <div className="relative h-[380px] sm:h-[480px] lg:h-[520px] rounded-[28px] overflow-hidden shadow-2xl">
                <Image
                  src="/aboutimage.webp"
                  alt="Shivam Packers and Movers Chennai Chennai relocation service"
                  fill
                  unoptimized
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#04367d]/50 via-transparent to-transparent" />

                {/* Image Caption */}
                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <p className="text-sm font-semibold tracking-[2px] uppercase text-white/80">
                    Moving With Care
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-2">
                    Every Move Matters.
                  </h3>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-7 -right-2 sm:-right-7 bg-[#04367d] text-white w-[175px] sm:w-[205px] p-6 sm:p-7 rounded-2xl shadow-xl border-4 border-white">
                <p className="text-[12px] uppercase tracking-[2px] text-white/70 font-bold">
                  Established
                </p>

                <p className="text-4xl sm:text-5xl font-black mt-1">2019</p>

                <div className="h-[2px] bg-white/30 my-3" />

                <p className="text-sm font-semibold">7 Years of Experience</p>
              </div>

              {/* Decorative Border */}
              <div className="absolute -top-5 -left-5 w-28 h-28 border-[7px] border-[#bd1117] rounded-3xl -z-10" />
            </div>

            {/* ================= CONTENT SIDE ================= */}

            <div className="about-content">
              {/* Section Label */}
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-[3px] bg-[#bd1117] rounded-full" />

                <span className="text-[#bd1117] font-extrabold tracking-[2.5px] text-[12px] sm:text-sm uppercase">
                  About Our Company
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-[32px] sm:text-[40px] lg:text-[38px] font-black text-[#04367d] leading-[1.15] tracking-tight">
                Shivam Packers and Movers Chennai
                <span className="block text-[#bd1117] mt-2">Chennai</span>
              </h2>

              {/* Description */}
              <p className="text-[15px] sm:text-base text-gray-600 leading-[1.9] mt-7">
                Since 2019, Shivam Packers and Movers Chennai Chennai has been
                providing professional packing and moving solutions for
                households and businesses. With 7 years of experience in the
                relocation field, we focus on careful packing, safe handling and
                dependable transportation.
              </p>

              <p className="text-[15px] sm:text-base text-gray-600 leading-[1.9] mt-4">
                From household shifting to office relocation and vehicle
                transportation, our goal is to make every move organised,
                convenient and hassle-free.
              </p>

              {/* FEATURES */}
              <div className="grid sm:grid-cols-2 gap-x-7 gap-y-7 mt-9">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#eaf1fc] rounded-xl flex items-center justify-center text-[#04367d]">
                    <ShieldCheck size={24} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#04367d]">
                      Safe Handling
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-6 mt-1">
                      Careful handling of your valuable belongings.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#fff0f0] rounded-xl flex items-center justify-center text-[#bd1117]">
                    <Clock size={24} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#04367d]">
                      Timely Service
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-6 mt-1">
                      Organised planning for smooth relocation.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#fff0f0] rounded-xl flex items-center justify-center text-[#bd1117]">
                    <Truck size={24} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#04367d]">
                      Reliable Moving
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-6 mt-1">
                      Dependable transportation for every move.
                    </p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-[#eaf1fc] rounded-xl flex items-center justify-center text-[#04367d]">
                    <PackageCheck size={24} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-extrabold text-[#04367d]">
                      Quality Packing
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-6 mt-1">
                      Protective packing for added peace of mind.
                    </p>
                  </div>
                </div>
              </div>

              {/* BUTTON */}
              <div className="flex flex-wrap items-center gap-5 mt-10">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-3 bg-[#04367d] hover:bg-[#bd1117] text-white px-7 py-4 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all duration-300"
                >
                  Discover More
                  <ArrowUpRight size={19} />
                </Link>

                <a
                  href="tel:+919003107804"
                  className="flex items-center gap-2 text-[#04367d] font-bold text-sm hover:text-[#bd1117] transition-colors"
                >
                  <Phone size={18} />
                  +91 90031 07804
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section className="py-24 bg-[#f5f7fb]">
        <div className="max-w-[1350px] mx-auto px-5 lg:px-10">
          {/* SECTION HEADING */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#bd1117] font-bold text-sm tracking-[3px] uppercase">
              What We Do
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#04367d] mt-4">
              Our Professional
              <span className="text-[#bd1117]"> Moving Services</span>
            </h2>

            <p className="text-gray-500 leading-7 mt-5">
              From local household shifting to long-distance transportation, we
              offer moving solutions to suit your needs.
            </p>
          </div>

          {/* SERVICE CARDS */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <Link
                href={service.href}
                key={service.number}
                className="service-card group bg-white rounded-[22px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                {/* IMAGE */}
                <div className="relative h-[240px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#031c48]/70 to-transparent" />

                  <span className="absolute top-5 left-5 bg-white text-[#04367d] font-black text-sm px-4 py-2 rounded-full">
                    {service.number}
                  </span>

                  <div className="absolute bottom-5 right-5 w-12 h-12 bg-[#bd1117] text-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#04367d] group-hover:rotate-45 transition-all duration-300">
                    <ArrowUpRight size={22} />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-7">
                  <h3 className="text-xl font-black text-[#04367d] group-hover:text-[#bd1117] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-7 mt-3">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-2 mt-5 text-[#bd1117] font-bold text-sm">
                    Explore Service
                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-2 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US SECTION ================= */}

      <section className="relative py-24 lg:py-28 bg-[#061f46] overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0d438a]/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#bd1117]/10 rounded-full blur-[100px]" />

        <div className="relative max-w-[1300px] mx-auto px-5 lg:px-10">
          {/* SECTION HEADING */}
          <div className="text-center max-w-[750px] mx-auto mb-16">
            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 px-5 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#bd1117]" />
              <span className="text-white text-xs font-bold tracking-[2.5px] uppercase">
                The Shivam Advantage
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              Why Choose
              <span className="text-[#ff4b50]"> Shivam Packers?</span>
            </h2>

            <p className="text-blue-100/70 text-sm sm:text-base leading-8 mt-6">
              Every move deserves careful planning and dependable service. We
              bring experience, attention to detail and professional relocation
              solutions to make your journey easier.
            </p>
          </div>

          {/* FEATURE GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* CARD 1 */}
            <div className="group relative bg-white/[0.06] border border-white/15 rounded-2xl p-7 hover:bg-white hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-[#bd1117] flex items-center justify-center text-white group-hover:bg-[#04367d] transition-colors duration-300">
                  <ShieldCheck size={27} />
                </div>

                <span className="text-4xl font-black text-white/10 group-hover:text-[#04367d]/10 transition-colors">
                  01
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white group-hover:text-[#04367d] transition-colors">
                Safe & Secure
              </h3>

              <p className="text-sm text-blue-100/65 group-hover:text-gray-500 leading-7 mt-4 transition-colors">
                Your household and business belongings are handled with care
                throughout the relocation process.
              </p>

              <div className="w-10 h-[3px] bg-[#bd1117] mt-7 group-hover:w-full transition-all duration-500" />
            </div>

            {/* CARD 2 */}
            <div className="group relative bg-white/[0.06] border border-white/15 rounded-2xl p-7 hover:bg-white hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-[#04367d] border border-white/20 flex items-center justify-center text-white group-hover:bg-[#bd1117] transition-colors duration-300">
                  <Clock size={27} />
                </div>

                <span className="text-4xl font-black text-white/10 group-hover:text-[#04367d]/10 transition-colors">
                  02
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white group-hover:text-[#04367d] transition-colors">
                On-Time Service
              </h3>

              <p className="text-sm text-blue-100/65 group-hover:text-gray-500 leading-7 mt-4 transition-colors">
                Organised scheduling and planned transportation help make your
                moving experience smoother.
              </p>

              <div className="w-10 h-[3px] bg-[#bd1117] mt-7 group-hover:w-full transition-all duration-500" />
            </div>

            {/* CARD 3 */}
            <div className="group relative bg-white/[0.06] border border-white/15 rounded-2xl p-7 hover:bg-white hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-[#bd1117] flex items-center justify-center text-white group-hover:bg-[#04367d] transition-colors duration-300">
                  <Truck size={27} />
                </div>

                <span className="text-4xl font-black text-white/10 group-hover:text-[#04367d]/10 transition-colors">
                  03
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white group-hover:text-[#04367d] transition-colors">
                Reliable Transport
              </h3>

              <p className="text-sm text-blue-100/65 group-hover:text-gray-500 leading-7 mt-4 transition-colors">
                Dependable moving and transportation solutions for household,
                office and vehicle relocation.
              </p>

              <div className="w-10 h-[3px] bg-[#bd1117] mt-7 group-hover:w-full transition-all duration-500" />
            </div>

            {/* CARD 4 */}
            <div className="group relative bg-white/[0.06] border border-white/15 rounded-2xl p-7 hover:bg-white hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-[#04367d] border border-white/20 flex items-center justify-center text-white group-hover:bg-[#bd1117] transition-colors duration-300">
                  <PackageCheck size={27} />
                </div>

                <span className="text-4xl font-black text-white/10 group-hover:text-[#04367d]/10 transition-colors">
                  04
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white group-hover:text-[#04367d] transition-colors">
                Quality Packing
              </h3>

              <p className="text-sm text-blue-100/65 group-hover:text-gray-500 leading-7 mt-4 transition-colors">
                Proper packing methods and protective materials help keep your
                possessions safe during transit.
              </p>

              <div className="w-10 h-[3px] bg-[#bd1117] mt-7 group-hover:w-full transition-all duration-500" />
            </div>
          </div>

          {/* BOTTOM EXPERIENCE BANNER */}
          <div className="relative mt-16 bg-white rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-7 overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="relative flex items-center gap-5">
              <div className="w-[75px] h-[75px] shrink-0 rounded-2xl bg-[#04367d] flex items-center justify-center text-white">
                <Award size={38} />
              </div>

              <div>
                <p className="text-xs font-bold tracking-[2px] uppercase text-[#bd1117]">
                  Established in 2019
                </p>

                <h3 className="text-xl sm:text-2xl font-black text-[#04367d] mt-2">
                  7 Years of Moving Experience
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Professional relocation solutions in Chennai.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="relative shrink-0 inline-flex items-center gap-3 bg-[#bd1117] hover:bg-[#04367d] text-white px-7 py-4 rounded-full text-sm font-bold transition-all duration-300"
            >
              Plan Your Move
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
      <GoogleReviews />
      <VideosSection />
      <ContactSection />
      <HomeSection />
    </main>
  );
}
