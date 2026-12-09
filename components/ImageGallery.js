"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Images,
  X,
} from "lucide-react";

const galleryImages = [
  {
    src: "/gallery/gallery-1.jpg",
    title: "Professional Packing",
  },
  {
    src: "/gallery/gallery-2.jpg",
    title: "Household Relocation",
  },
  {
    src: "/gallery/gallery-3.jpg",
    title: "Safe Transportation",
  },
  {
    src: "/gallery/gallery-4.jpg",
    title: "Office Relocation",
  },
  {
    src: "/gallery/gallery-5.jpg",
    title: "Furniture Handling",
  },
  {
    src: "/gallery/gallery-6.jpg",
    title: "Moving Truck",
  },
  {
    src: "/gallery/gallery-7.jpg",
    title: "Careful Loading",
  },
  {
    src: "/gallery/gallery-8.jpg",
    title: "Moving Services",
  },
];

export default function ImageGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const totalImages = galleryImages.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  // Automatic carousel
  useEffect(() => {
    if (isPaused || selectedImage !== null) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalImages);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, selectedImage, totalImages]);

  // Four images on desktop
  const visibleImages = Array.from({ length: 4 }, (_, i) => {
    return galleryImages[(currentIndex + i) % totalImages];
  });

  // Keyboard controls for fullscreen preview
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }

      if (e.key === "ArrowRight") {
        setSelectedImage((prev) => {
          const index = galleryImages.findIndex(
            (item) => item.src === prev.src
          );

          return galleryImages[(index + 1) % totalImages];
        });
      }

      if (e.key === "ArrowLeft") {
        setSelectedImage((prev) => {
          const index = galleryImages.findIndex(
            (item) => item.src === prev.src
          );

          return galleryImages[
            (index - 1 + totalImages) % totalImages
          ];
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, totalImages]);

  return (
    <>
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

          {/* Heading */}
          <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#04367d]">
                <Images size={15} />
                Our Gallery
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#102b50] sm:text-4xl lg:text-5xl">
                Every Move Has
                <span className="text-[#bd1117]"> A Story</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                Explore our packing, loading and relocation work.
                Take a look at how we handle every move with care.
              </p>

            </div>

            {/* Navigation */}
            <div className="flex shrink-0 items-center gap-3">

              <span className="mr-2 text-sm font-semibold text-gray-400">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(totalImages).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous images"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-[#04367d] transition hover:border-[#04367d] hover:bg-[#04367d] hover:text-white"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next images"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#04367d] text-white transition hover:bg-[#bd1117]"
              >
                <ArrowRight size={20} />
              </button>

            </div>
          </div>

          {/* Image Carousel */}
          <div
            className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-4 md:gap-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >

            {visibleImages.map((item, index) => (

              <button
                type="button"
                key={`${item.src}-${currentIndex}-${index}`}
                onClick={() => setSelectedImage(item)}
                aria-label={`View ${item.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100 text-left"
              >

                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  priority={index < 4}
                  sizes="(max-width: 767px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

              </button>

            ))}

          </div>

          {/* Pagination */}
          <div className="mt-10 flex items-center justify-center gap-2">

            {galleryImages.map((_, index) => (

              <button
                type="button"
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-9 bg-[#bd1117]"
                    : "w-2 bg-gray-300 hover:bg-[#04367d]"
                }`}
              />

            ))}

          </div>

         

        </div>
      </section>

      {/* Fullscreen Image Preview */}
      {selectedImage && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            className="absolute right-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#bd1117]"
          >
            <X size={24} />
          </button>

          {/* Previous */}
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();

              setSelectedImage((prev) => {
                const index = galleryImages.findIndex(
                  (item) => item.src === prev.src
                );

                return galleryImages[
                  (index - 1 + totalImages) % totalImages
                ];
              });
            }}
            className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#bd1117] sm:left-8"
          >
            <ArrowLeft size={21} />
          </button>

          {/* Image */}
          <div
            className="relative h-[75vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >

            <Image
              src={selectedImage.src}
              alt={selectedImage.title}
              fill
              sizes="100vw"
              className="object-contain"
            />

          </div>

          {/* Next */}
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();

              setSelectedImage((prev) => {
                const index = galleryImages.findIndex(
                  (item) => item.src === prev.src
                );

                return galleryImages[(index + 1) % totalImages];
              });
            }}
            className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#bd1117] sm:right-8"
          >
            <ArrowRight size={21} />
          </button>

        </div>

      )}
    </>
  );
}