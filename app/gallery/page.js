import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowUpRight, Images } from "lucide-react";

export const metadata = {
  title: "Gallery | Shivam Packers and Movers Chennai",
  description:
    "Explore photos of packing, house shifting, office relocation and transportation services by Shivam Packers and Movers in Chennai.",
};

const galleryImages = Array.from({ length: 8 }, (_, index) => ({
  src: `/gallery/gallery-${index + 1}.jpg`,
  alt: `Shivam Packers and Movers gallery image ${index + 1}`,
}));

export default function GalleryPage() {
  return (
    <main className="bg-white">

      {/* PAGE BANNER */}
      <section className="relative flex h-[300px] items-center overflow-hidden bg-[#04367d]">
        <Image
          src="/house-shifting-banner.jpg"
          alt="Shivam Packers and Movers"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#061a37]/80" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-white/75">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight size={15} />
            <span className="text-white">Gallery</span>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-red-400">
            Our Gallery
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Our Moving Gallery
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Explore our packing, moving and relocation work. Every picture
            reflects our commitment to safe and reliable moving services.
          </p>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#bd1117]">
                <Images size={18} />
                Our Work
              </div>

              <h2 className="text-3xl font-bold text-[#04367d] sm:text-4xl">
                Every Move Has a Story
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                Take a look at our relocation projects, professional packing
                and transportation services.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#04367d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#bd1117]"
            >
              Get Free Quote
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <div
                key={image.src}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>

          {/* BOTTOM CONTENT */}
          <div className="mt-14 rounded-2xl bg-[#f4f7fb] px-6 py-10 text-center sm:px-10">
            <h3 className="text-2xl font-bold text-[#04367d] sm:text-3xl">
              Planning Your Next Move?
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
              Let our professional team make your relocation simple, safe
              and stress-free.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#bd1117] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#04367d]"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}