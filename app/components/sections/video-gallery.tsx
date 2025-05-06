"use client";

import * as motion from "motion/react-client";
import { useState, useRef } from "react";
import VideoDialog from "../video-dialog";
import { AnimatePresence, useInView } from "motion/react";
import FadeContent from "../fade-content";

const videos = [
  {
    id: "sRfn6FlesHY",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/sRfn6FlesHY/maxresdefault.jpg",
  },
  {
    id: "AyLzZX0bNRo",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/AyLzZX0bNRo/maxresdefault.jpg",
  },
  {
    id: "ONFTYosw74I",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/ONFTYosw74I/maxresdefault.jpg",
  },
  {
    id: "dvFNlPnoG_0",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/dvFNlPnoG_0/maxresdefault.jpg",
  },
  {
    id: "sbY9d_pD4b4",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/sbY9d_pD4b4/maxresdefault.jpg",
  },
  {
    id: "aKAH7gmii6Y",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/aKAH7gmii6Y/maxresdefault.jpg",
  },
  {
    id: "Y0cmy9rDe0Y",
    title: "Joelle Hsu - Viola Performance",
    thumbnail: "https://img.youtube.com/vi/Y0cmy9rDe0Y/maxresdefault.jpg",
  },
];

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -200px 0px",
  });

  return (
    <>
      {!inView && (
        <FadeContent delay={2000}>
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 opacity-20 flex flex-col items-center justify-center"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <p className="text-white text-sm font-light tracking-wider">
              SCROLL
            </p>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
        </FadeContent>
      )}
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="lg:mt-16 py-16 lg:w-4xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-3xl font-sans! font-light mb-4"
        >
          Gallery
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[100vh] -translate-x-4 lg:max-h-[400px] p-4 overflow-y-auto overflow-x-hidden">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.1,
                ease: "easeOut",
              }}
              className="relative aspect-video overflow-hidden rounded-lg cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => setSelectedVideo(video.id)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <VideoDialog
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoId={selectedVideo || ""}
        />
      </motion.section>
    </>
  );
}
