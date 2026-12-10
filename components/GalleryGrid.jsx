
"use client";

import Image from "next/image";

export default function GalleryGrid({
  images = [],
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  limit,
}) {
  const imageList = Array.isArray(images)
    ? images.filter((item) => item?.id && item?.url)
    : [];

  const displayImages = limit
    ? imageList.slice(0, limit)
    : imageList;

  if (displayImages.length === 0) {
    return (
      <div className="col-span-full py-16 text-center text-gray-500">
        No gallery images available.
      </div>
    );
  } 
console.log("displayImages",displayImages)
    return (
    <div className={`grid ${columns} gap-3 sm:gap-5`}>
      {displayImages.map((media) => (
        <div
          key={media.id}
          className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100"
        >
          <Image
            src={media.url}
            alt={media.filename || "Gallery image"}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  );
}
