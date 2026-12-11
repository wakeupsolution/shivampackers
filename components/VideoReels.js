
"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  {
    id: 1,
    videoId: "JxyCPYHdwWk",
    platform: "YouTube Shorts",
  },
  {
    id: 2,
    videoId: "M3vJo3pg_D8",
    platform: "YouTube Shorts",
  },
  {
    id: 3,
    videoId: "uHbva18ABJs",
    platform: "YouTube Shorts",
  },
  {
    id: 4,
    videoId: "2ImHbL00Atc",
    platform: "YouTube Shorts",
  },
  {
    id: 5,
    videoId: "0V9We65QBh4",
    platform: "YouTube Shorts",
  },
  {
    id: 6,
    videoId: "RWwwZW9Ae14",
    platform: "YouTube Shorts",
  },
];

export default function VideoReels() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // SCROLL TO VIDEO
  const scrollToIndex = (index) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const cards = carousel.children;

    const nextIndex = Math.max(
      0,
      Math.min(index, videos.length - 1)
    );

    const card = cards[nextIndex];

    if (!card) return;

    carousel.scrollTo({
      left: card.offsetLeft - carousel.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  // NEXT VIDEO
  const nextSlide = () => {
    scrollToIndex(
      (activeIndex + 1) % videos.length
    );
  };

  // PREVIOUS VIDEO
  const prevSlide = () => {
    scrollToIndex(
      (activeIndex - 1 + videos.length) % videos.length
    );
  };

  // UPDATE ACTIVE DOT ON SCROLL
  const handleScroll = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const cards = Array.from(carousel.children);

    const center =
      carousel.scrollLeft + carousel.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter =
        card.offsetLeft + card.offsetWidth / 2;

      const distance = Math.abs(center - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  return (
    <section className="relative overflow-hidden bg-[#f5f7fb] py-12 lg:py-24">

      {/* BACKGROUND DECORATION */}

      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/50 rounded-full blur-[100px]" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-100/40 rounded-full blur-[100px]" />

      <div className="relative max-w-[1300px] mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}

        <div className="text-center mb-12">

          <div className="flex items-center justify-center gap-3 mb-5">

            <span className="w-10 h-[3px] bg-[#bd1117] rounded-full" />

            <span className="text-[#bd1117] text-xs sm:text-sm font-extrabold uppercase tracking-[2.5px]">
              Watch Our Videos
            </span>

            <span className="w-10 h-[3px] bg-[#bd1117] rounded-full" />

          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#04367d] leading-tight">

            Moving Moments,

            <span className="text-[#bd1117]">
              {" "}Real Experiences.
            </span>

          </h2>

          <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 max-w-[600px] mx-auto">

            Explore our packing, loading and relocation videos.
            Get a closer look at how we make every move organised
            and convenient.

          </p>

        </div>


        {/* VIDEO CAROUSEL */}

        <div className="relative">

          {/* LEFT ARROW */}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous videos"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white text-[#04367d] rounded-full shadow-xl border border-gray-200 hover:bg-[#bd1117] hover:text-white transition-all"
          >
            <ChevronLeft size={25} />
          </button>


          {/* VIDEO SLIDER */}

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
                className="
                  relative flex-none
                  w-full
                  sm:w-[calc(50%-10px)]
                  lg:w-[calc(25%-15px)]
                  snap-start
                "
              >

                {/* VIDEO CONTAINER */}

                <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#071b38] shadow-lg">

                  {/* YOUTUBE SHORTS IFRAME */}

                  <iframe
                    src={`https://www.youtube.com/embed/${item.videoId}?rel=0&playsinline=1`}
                    title={`YouTube Shorts ${index + 1}`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading={index < 4 ? "eager" : "lazy"}
                  />


                  {/* TOP LABEL */}

                  <div className="absolute top-4 left-4 z-10 pointer-events-none">

                    <span className="flex items-center gap-2 bg-black/60 backdrop-blur-md text-white px-3 py-2 rounded-full text-[11px] font-bold">

                      ▶ YouTube Shorts Reel

                    </span>

                  </div>


                  {/* VIDEO NUMBER */}

                  <div className="absolute top-4 right-4 z-10 pointer-events-none">

                    <span className="w-9 h-9 flex items-center justify-center rounded-full bg-black/60 text-white text-xs font-bold backdrop-blur-md">

                      {String(index + 1).padStart(2, "0")}

                    </span>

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
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white text-[#04367d] rounded-full shadow-xl border border-gray-200 hover:bg-[#bd1117] hover:text-white transition-all"
          >

            <ChevronRight size={25} />

          </button>

        </div>


        {/* MOBILE NAVIGATION */}

        <div className="flex md:hidden items-center justify-center gap-7 mt-5">

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous video"
            className="w-11 h-11 flex items-center justify-center bg-white text-[#04367d] rounded-full shadow-md border border-gray-200"
          >
            <ChevronLeft size={22} />
          </button>

          <span className="text-sm font-bold text-[#04367d]">

            {String(activeIndex + 1).padStart(2, "0")}
            {" / "}
            {String(videos.length).padStart(2, "0")}

          </span>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next video"
            className="w-11 h-11 flex items-center justify-center bg-white text-[#04367d] rounded-full shadow-md border border-gray-200"
          >
            <ChevronRight size={22} />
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

      </div>

    </section>
  );
}
