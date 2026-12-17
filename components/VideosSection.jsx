import { getGalleryVideos } from "@/app/lib/videos";
import VideoReels from "@/components/VideoReels";

export default async function VideosSection() {
  const videos = await getGalleryVideos();

  console.log("HOME VIDEOS:", videos);

  return <VideoReels videos={videos} />;
}
