import { getGalleryImages } from "@/app/lib/gallery";
import ImageGallery from "./ImageGallery";

export default async function HomeSection() {
  const images = await getGalleryImages();

  console.log("HOME GALLERY IMAGES:", images);

  return <ImageGallery images={images} />;
}