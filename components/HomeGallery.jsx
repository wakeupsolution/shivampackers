"use client";
import ImageGallery from "./ImageGallery";

export default function HomeSection({ images = [] }) {
  const images1 = getGalleryImages();

  return <ImageGallery images={images1} />;
}
