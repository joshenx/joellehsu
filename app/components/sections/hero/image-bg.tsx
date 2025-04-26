"use client";
import Image from "next/image";
import { useMedia } from "react-use";

const ImageBg = () => {
  const isWide = useMedia("(min-width: 1200px)", true);
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-80"></div>
      <Image
        className={`absolute ${
          !isWide ? "object-cover" : "object-contain translate-x-1/4"
        } h-full -z-10`}
        src="/images/dark-smile.jpg"
        alt="Joelle Hsu | Violist"
        width={1920}
        height={1080}
        priority
      />
    </>
  );
};

export default ImageBg;
