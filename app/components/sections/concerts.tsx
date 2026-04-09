"use client";

import * as motion from "motion/react-client";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { useCursor } from "../Cursor/context/CursorContext";

interface RepertoireItem {
  composer: string;
  piece: string;
}

interface Concert {
  date: string;
  time?: string;
  title: string;
  venue: string;
  location: string;
  link?: string;
  repertoire?: RepertoireItem[];
}

const concerts: Concert[] = [
  {
    date: "2 May 2026",
    time: "4:30PM",
    title: "Viola in my Heart",
    venue: "Sentralen",
    location: "Oslo",
    link: "https://www.norwegianviolafestival.com/kopi-av-barn-og-ungdom",
  },
  {
    date: "5 May 2026",
    time: "4PM",
    title: "Strings and Drama Chamber Concert",
    venue: "Levinsalen, Norges musikkhøgskole",
    location: "Oslo",
    repertoire: [
      {
        composer: "Beethoven",
        piece: 'String Quartet Op. 132 in A minor, 3rd mvt "Heiliger Dankgesang"',
      },
    ],
  },
  {
    date: "10 May 2026",
    time: "1PM",
    title: "Lars Anders Tomter og Ensemble",
    venue: "Asker Kulturskole",
    location: "Asker",
    link: "https://www.norwegianviolafestival.com/kopi-av-barn-og-ungdom",
  },
  {
    date: "10 May 2026",
    time: "5PM",
    title: "Avslutning Bratsjhelg",
    venue: "Vardasen Kirke",
    location: "Asker",
    link: "https://www.norwegianviolafestival.com/kopi-av-barn-og-ungdom",
  },
  {
    date: "16 May 2026",
    time: "8PM",
    title: "From a Convalescent",
    venue: "Levinsalen, Norges musikkhøgskole",
    location: "Oslo",
    link: "https://www.facebook.com/share/18JB74x7kg/?mibextid=wwXIfr",
    repertoire: [
      {
        composer: "Beethoven",
        piece: "String Quartet Op. 132 No. 14 in A minor",
      },
      { composer: "Dvorak", piece: "American Quartet" },
    ],
  },
  {
    date: "6 Jun 2026",
    time: "10:00-10:40AM",
    title: "1826 BEETHOVEN'S PENULTIMATE YEAR Concerts for Children",
    venue: "Esplanade Recital Studio",
    location: "Singapore",
    link: "https://www.chambermusicarts.com.sg/grand-series/",
    repertoire: [{ composer: "Beethoven", piece: "String Quartet Op. 18 No. 3" }],
  },
  {
    date: "8 Jun - 21 Jun 2026",
    title: "Chamber Music Residency",
    venue: "Chamber Music Arts Singapore",
    location: "Singapore",
    link: "https://www.chambermusicarts.com.sg/residencies/",
  },
  {
    date: "13 Jun 2026",
    time: "7:30PM",
    title: "Evening Concert I",
    venue: "Objectifs - Centre for Photography & Film",
    location: "Singapore",
    repertoire: [{ composer: "Faure", piece: "Piano Quartet No. 2" }],
  },
  {
    date: "19 Jun 2026",
    time: "7:30PM",
    title: "Evening Concert II",
    venue: "Objectifs - Centre for Photography & Film",
    location: "Singapore",
    repertoire: [
      { composer: "Faure", piece: "La Bonne Chanson" },
      {
        composer: "Chausson",
        piece: "Concerto for Violin, Piano and String Quartet",
      },
    ],
  },
];

export default function Concerts() {
  const ref = useRef<HTMLDivElement>(null);
  const { setHoverValue, setIsHovering } = useCursor();
  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -200px 0px",
  });
  const [expandedRepertoire, setExpandedRepertoire] = useState<Set<number>>(
    new Set()
  );

  const toggleRepertoire = (index: number) => {
    const newExpanded = new Set(expandedRepertoire);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRepertoire(newExpanded);
  };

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
            className="border-l-2 border-white/20 pl-6 hover:border-[--sh-highlight]/80 transition-colors duration-300"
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

                {/* Repertoire Section */}
                {concert.repertoire && (
                  <div className="mt-3">
                    <button
                      onClick={() => toggleRepertoire(index)}
                      className={`${
                        expandedRepertoire.has(index)
                          ? "text-white/60"
                          : "text-white/20"
                      } hover:text-white/80 text-xs font-light tracking-wider transition-colors duration-300 cursor-pointer flex items-center gap-2`}
                      onMouseOver={() => setHoverValue(15)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      PROGRAMME
                      <motion.svg
                        animate={{
                          rotate: expandedRepertoire.has(index) ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </motion.svg>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: expandedRepertoire.has(index) ? "auto" : 0,
                        opacity: expandedRepertoire.has(index) ? 1 : 0,
                      }}
                      transition={{
                        height: { duration: 0.3, ease: "easeInOut" },
                        opacity: {
                          duration: 0.2,
                          delay: expandedRepertoire.has(index) ? 0.1 : 0,
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 pt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-white/10">
                        {concert.repertoire.map((item, itemIndex) => (
                          <div key={itemIndex} className="contents text-xs">
                            <div className="text-white/50 text-right font-mono">
                              {item.composer}
                            </div>
                            <div className="text-white/80 italic font-light">
                              {item.piece}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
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
