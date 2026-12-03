"use client";
import { useMedia } from "react-use";
import { useRef } from "react";
import * as motion from "motion/react-client";
import { useInView } from "motion/react";
import { useCursor } from "../../Cursor/context/CursorContext";
import { FlipWords } from "../../flip-words";
import FadeContent from "app/components/fade-content";

const Hero = () => {
  const isWide = useMedia("(min-width: 700px)", true);
  const { setIsHovering, setHoverValue } = useCursor();
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, {
    once: false,
    margin: "0px 0px -50% 0px",
  });

  return (
    <section
      ref={heroRef}
      className="w-[calc(100vw-2rem)] lg:w-full lg:min-w-[60vw] h-fit pt-16 lg:px-0 cursor-default relative"
    >
      <FadeContent
        blur={true}
        duration={700}
        easing="ease-out"
        initialOpacity={0}
      >
        <div>
          <h1
            className={"text-5xl sm:text-7xl lg:text-9xl w-fit cursor-none"}
            onMouseOver={() => setHoverValue(100)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Joelle Hsu
          </h1>
          <h2
            className="opacity-50 hover:opacity-100 transition-opacity duration-300 z-10 w-fit font-sans"
            onMouseOver={() => setHoverValue(10)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <FlipWords
              words={["VIOLIST", "MUSICIAN", "SOLOIST"]}
              duration={5000}
              className={`${isWide && "pl-10"} text-xl`}
            />
          </h2>
        </div>
      </FadeContent>

      <FadeContent
        blur={false}
        duration={1000}
        easing="ease-out"
        initialOpacity={0}
        delay={1000}
      >
        <p
          className={`opacity-80 leading-8 mt-2 tracking-wide font-normal w-full max-w-[calc(100vw-3rem)] md:max-w-[720px] text-sm max-h-96 overflow-y-scroll font-sans text-justify pr-4 cursor-auto`}
          onMouseOver={() => setHoverValue(10)}
          onMouseLeave={() => setIsHovering(false)}
        >
          Joelle is a Singaporean violist whose musical journey has taken her
          across Asia, Europe and the United States. Known for her sensitive
          musicianship, assured technique and warm, mellow tone, she is drawn to
          the many possibilities of the viola, both as a solo instrument and in
          collaboration with other musicians. She is currently studying with
          Lars Anders Tomter at the Norwegian Academy of Music and is an
          academist with the Oslo Philharmonic Orchestra.
          <br />
          <br />
          Chamber music collaboration holds a special place in Joelle's musical
          life and she has explored a wide range of the chamber music
          repertoire. She has been featured as a Homegrown Series musician with
          Chamber Music Arts Singapore and invited as a Guest Artist by the New
          Asia Chamber Music Society in New York City. Her musical experiences
          have also brought her together with musicians including Colin Carr,
          Nobuko Imai, Alasdair Beatson, Åre Sandbakken and Carol Wincenc.
          <br />
          <br />
          As a soloist, Joelle has performed with the Baden-Baden Philharmonie,
          Singapore National Youth Orchestra and MacPherson Philharmonic
          Orchestra. She has presented recitals featuring both standard and
          contemporary repertoire, with a particular interest in exploring the
          expressive range of the viola. She enjoys the process of shaping
          recital programmes and finding connections between works, composers
          and different musical worlds.
          <br />
          <br />
          Alongside her solo and chamber music activities, Joelle is an active
          orchestral musician and regularly performs with the Singapore Symphony
          Orchestra. She has been a fellow and full scholarship recipient of the
          Aspen Music Festival and School and the Taipei Music Academy and
          Festival. She is also interested in historical performance practice
          and the distinctive sounds of period instruments, performing with Red
          Dot Baroque and having worked with Robert Mealy and Kristin von der
          Goltz.
          <br />
          <br />
          Joelle holds a Master of Music in Viola Performance from The Juilliard
          School, where she studied with Hsin-Yun Huang, and a Bachelor of Music
          from the Yong Siew Toh Conservatory of Music, where she studied with
          Manching Zhang. She remains grateful to the teachers and mentors who
          have shaped her musical development and continue to inspire her.
        </p>
      </FadeContent>

      {/* SCROLL Indicator */}
      {heroInView && (
        <FadeContent delay={2000}>
          <motion.div
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 opacity-20 flex flex-col items-center justify-center"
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
    </section>
  );
};
export default Hero;
