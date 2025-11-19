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
          Joelle is an active and versatile Singaporean violist who has had the
          opportunity to share her playing across the globe. She has been
          described as a player with sensitive playing, strong technique and a
          warm mellow tone.
          <br />
          <br />
          Through the years, she has appeared as soloist with the Baden-Baden
          Philharmonie, Singapore National Youth Orchestra and the Macpherson
          Philharmonic Orchestra. She has also performed numerous solo recitals
          showcasing the possibilities of the viola by featuring both standard
          and contemporary repertoire.
          <br />
          <br />
          Passionate about chamber music, Joelle finds opportunities to explore
          chamber music works with friends and colleagues worldwide,
          collaborating with artistes such as Nobuko Imai, Alan Kay and Carol
          Wincenc amongst others. Joelle was frequently invited as Guest Artist
          with the New Asia Chamber Music Society in New York City and was most
          recently selected to be part of the Chamber Music Arts Singapore's
          Homegrown Series, where she is looking forward to performing for the
          Singaporean audience in the coming seasons.
          <br />
          <br />
          As an orchestra musician, Joelle also frequently performs as part of
          the Singapore Symphony Orchestra and was also a fellow and full
          scholarship recipient of Aspen Music Festival and School and Taipei
          Music Academy and Festival.
          <br />
          <br />
          Joelle currently divides her time between Singapore and Oslo, studying
          under Lars Anders Tomter and playing in the Oslo Filharmonien as an
          academist. She previously studied with Hsin-Yun Huang at the Juilliard
          School and Manchin Zhang at the Yong Siew Toh Conservatory of Music,
          and remains deeply grateful to Sylvia Khoo, who inspired her musical
          journey.
          <br />
          <br />
          While travelling to share her love of music, Joelle enjoys hunting for
          new cafes and reading, as well as sharing with new friends and
          colleagues about her culture and food from back home.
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
