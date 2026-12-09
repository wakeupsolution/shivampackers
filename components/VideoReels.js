"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  ChevronLeft,
  ChevronRight,
  Play,
  ArrowUpRight,
  Video,
} from "lucide-react";

import { FaFacebookF, FaInstagram } from "react-icons/fa";

const videos = [
  {
    id: 1,
    title: "Professional House Shifting",
    category: "House Relocation",
    platform: "Instagram",
    video: "/videos/reel-1.mp4",
    link: "https://www.instagram.com/",
  },
  {
    id: 2,
    title: "Safe Packing Services",
    category: "Packing Services",
    platform: "Facebook",
    video: "/videos/reel-2.mp4",
    link: "https://www.facebook.com/",
  },
  {
    id: 3,
    title: "Moving & Transportation",
    category: "Moving Services",
    platform: "Instagram",
    video: "/videos/reel-3.mp4",
    link: "https://www.instagram.com/",
  },
  {
    id: 4,
    title: "Office Relocation",
    category: "Office Shifting",
    platform: "Facebook",
    video: "/videos/reel-4.mp4",
    link: "https://www.facebook.com/",
  },
  {
    id: 5,
    title: "Professional Loading",
    category: "Moving Process",
    platform: "Instagram",
    video: "/videos/reel-5.mp4",
    link: "https://www.instagram.com/",
  },
];

export default function VideoReels() {
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToIndex = (index) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const cards = carousel.children;

    if (!cards[index]) return;

    carousel.scrollTo({
      left: cards[index].offsetLeft - carousel.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  const nextSlide = () => {
    const next = (activeIndex + 1) % videos.length;
    scrollToIndex(next);
  };

  const prevSlide = () => {
    const previous =
      (activeIndex - 1 + videos.length) % videos.length;

    scrollToIndex(previous);
  };

  // AUTOMATIC SLIDER
  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % videos.length;

        const carousel = carouselRef.current;

        if (carousel) {
          const cards = carousel.children;

          if (cards[next]) {
            carousel.scrollTo({
              left: cards[next].offsetLeft - carousel.offsetLeft,
              behavior: "smooth",
            });
          }
        }

        return next;
      });
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [isPaused]);

  // UPDATE ACTIVE DOT WHEN USER SWIPES
  const handleScroll = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const cards = Array.from(carousel.children);

    if (!cards.length) return;

    const center = carousel.scrollLeft + carousel.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(center - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  return (
    <section className="relative overflow-hidden bg-[#f5f7fb] py-10 lg:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/50 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-100/40 rounded-full blur-[100px]" />

      <div className="relative max-w-[1300px] mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7 mb-12">

          <div className="max-w-[700px]">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#bd1117] rounded-full" />

              <span className="text-[#bd1117] text-xs sm:text-sm font-extrabold uppercase tracking-[2.5px]">
                Watch Our Videos
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#04367d] leading-tight">
              Moving Moments,
              <span className="text-[#bd1117]"> Real Experiences.</span>
            </h2>

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 max-w-[600px]">
              Explore our packing, loading and relocation videos.
              Get a closer look at how we make every move organised
              and convenient.
            </p>

          </div>

          {/* SOCIAL BUTTONS */}
          <div className="flex flex-wrap gap-3">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#fd1d1d] text-white px-5 py-3 rounded-full text-sm font-bold hover:-translate-y-1 transition-all"
            >
              <FaInstagram size={18} />
              Instagram Reels
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0866ff] text-white px-5 py-3 rounded-full text-sm font-bold hover:-translate-y-1 transition-all"
            >
              <FaFacebookF size={18} />
              Facebook Reels
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>


        {/* CAROUSEL */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous videos"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white text-[#04367d] rounded-full shadow-xl border border-solid border-gray-200 hover:bg-[#bd1117] hover:text-white transition-all"
          >
            <ChevronLeft size={25} />
          </button>


          {/* VIDEO CARDS */}
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 px-1"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >

            {videos.map((item, index) => (
              <div
                key={item.id}
                className="group relative flex-none w-[78%] sm:w-[45%] lg:w-[calc(25%-15px)] snap-center"
              >

                {/* VIDEO CONTAINER */}
                <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#071b38] shadow-lg">

                  <video
                    src={item.video}
                    className="w-full h-full object-cover"
                    controls
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/videos/video-poster.jpg"
                  />

                  {/* TOP PLATFORM LABEL */}
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">

                    <span className="flex items-center gap-2 bg-black/55 backdrop-blur-md text-white px-3 py-2 rounded-full text-[11px] font-bold">

                     {item.platform === "Instagram" ? (
  <FaInstagram size={14} />
) : (
  <FaFacebookF size={14} />
)}

                      {item.platform} Reel

                    </span>

                  </div>

                  {/* VIDEO NUMBER */}
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">

                    <span className="w-9 h-9 flex items-center justify-center rounded-full bg-black/50 text-white text-xs font-bold backdrop-blur-md">
                      0{index + 1}
                    </span>

                  </div>

                </div>


                {/* VIDEO DETAILS */}
                <div className="pt-4 px-1">

                  <p className="text-[11px] font-extrabold text-[#bd1117] uppercase tracking-[1.5px]">
                    {item.category}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-2">

                    <h3 className="text-[16px] font-extrabold text-[#04367d]">
                      {item.title}
                    </h3>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.platform} profile`}
                      className="w-9 h-9 shrink-0 rounded-full bg-white border border-solid border-gray-200 flex items-center justify-center text-[#04367d] hover:bg-[#bd1117] hover:text-white transition-all"
                    >
                      <ArrowUpRight size={17} />
                    </a>

                  </div>

                </div>

              </div>
            ))}

          </div>


          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next videos"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white text-[#04367d] rounded-full shadow-xl border border-solid border-gray-200 hover:bg-[#bd1117] hover:text-white transition-all"
          >
            <ChevronRight size={25} />
          </button>

        </div>


        {/* PAGINATION DOTS */}
        <div className="flex items-center justify-center gap-2.5 mt-7">

          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to video ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-9 bg-[#bd1117]"
                  : "w-2.5 bg-[#cbd5e1] hover:bg-[#04367d]"
              }`}
            />
          ))}

        </div>


        {/* BOTTOM CTA */}
        <div className="mt-14 text-center">

          <p className="text-gray-500 text-sm mb-5">
            Planning a move? Let us help make it easier.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#04367d] hover:bg-[#bd1117] text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-lg"
          >
            Get Your Free Moving Quote
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  );
}