"use client";

import * as motion from "motion/react-client";
import { useRef } from "react";
import { useInView } from "motion/react";
import { useCursor } from "../Cursor/context/CursorContext";

interface Concert {
  date: string;
  time?: string;
  title: string;
  venue: string;
  location: string;
  link?: string;
}

const concerts: Concert[] = [
  {
    date: "23 Nov 2025",
    time: "12PM",
    title: "Musical Landscapes",
    venue: "Norges musikkhøgskole",
    location: "Oslo",
  },
  {
    date: "29 Nov 2025",
    title: "Bratsj Klassekonzert",
    venue: "Norges musikkhøgskole",
    location: "Oslo",
  },
  {
    date: "13 Dec 2025",
    time: "7:30PM",
    title: "Reflections of Sound",
    venue: "SOTA Concert Hall",
    location: "Singapore",
    link: "https://bookmyshow.sg/e/OC2025RS",
  },
  {
    date: "19 Jan - 1 Feb 2026",
    title: "Chamber Music Residency with Chamber Music Arts Singapore",
    venue: "",
    location: "",
  },
];

export default function Concerts() {
  const ref = useRef<HTMLDivElement>(null);
  const { setHoverValue, setIsHovering } = useCursor();
  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -200px 0px",
  });

  // Filter concerts to only show upcoming ones
  const upcomingConcerts = concerts.filter((concert) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day

    // Handle date ranges (like "19 Jan - 1 Feb 2026")
    if (concert.date.includes(" - ")) {
      const startDateStr = concert.date.split(" - ")[0];
      const year = concert.date.split(" ").pop(); // Get the year from the end
      const concertDate = new Date(`${startDateStr} ${year}`);
      return concertDate >= today;
    }

    // Handle single dates
    const concertDate = new Date(concert.date);
    return concertDate >= today;
  });

  // Don't render the section if there are no upcoming concerts
  if (upcomingConcerts.length === 0) {
    return null;
  }

  return (
    <motion.section
      id="concerts"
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
        className="text-3xl font-sans! font-light mb-8"
        onMouseOver={() => setHoverValue(50)}
        onMouseLeave={() => setIsHovering(false)}
      >
        Upcoming Concerts
      </motion.h2>
      <div className="space-y-6">
        {upcomingConcerts.map((concert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 0 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3 + index * 0.1,
              ease: "easeOut",
            }}
            className="border-l-2 border-white/20 pl-6 hover:border-[--sh-highlight]/80 hover:border-l-4 transition-all duration-300"
            onMouseOver={() => setHoverValue(20)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 max-w-[600px]">
              <div className="flex-1 origin-left hover:scale-x-105 transition-transform duration-300">
                <p className="text-white/60 hover:text-white/80 transition-colors duration-300 text-xs font-light tracking-wider mb-1 cursor-none">
                  {concert.date}
                  {concert.time && <span className="ml-2">{concert.time}</span>}
                </p>
                <h3 className="text-3xl hover:text-[--sh-highlight]/100 transition-colors duration-300 font-light text-white mb-2 cursor-none">
                  {concert.title}
                </h3>
                {(concert.venue || concert.location) && (
                  <p className="text-white/70 hover:text-white/90 transition-colors duration-300 text-sm cursor-none">
                    {concert.venue}
                    {concert.venue && concert.location && ", "}
                    {concert.location}
                  </p>
                )}
              </div>
              {concert.link && (
                <a
                  href={concert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 md:mt-4 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 rounded-md transition-all duration-300 shrink-0 backdrop-blur-sm"
                  onMouseOver={() => setHoverValue(30)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  Book Tickets
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
