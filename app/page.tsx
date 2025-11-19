import Cursor from "./components/Cursor";
import Hero from "./components/sections/hero/hero";
import Concerts from "./components/sections/concerts";
import VideoGallery from "./components/sections/video-gallery";

export default function Page() {
  return (
    <>
      <Hero />
      <Concerts />
      <VideoGallery />
      <Cursor />
    </>
  );
}
