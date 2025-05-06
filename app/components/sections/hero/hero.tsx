"use client";
import { useMedia } from "react-use";
import { useCursor } from "../../Cursor/context/CursorContext";
import { FlipWords } from "../../flip-words";
import FadeContent from "app/components/fade-content";

const Hero = () => {
  const isWide = useMedia("(min-width: 700px)", true);
  const { setIsHovering, setHoverValue } = useCursor();
  return (
    <section className="w-[calc(100vw-2rem)] lg:w-full lg:min-w-[60vw] h-fit pt-16 lg:px-0 cursor-default">
      <FadeContent
        blur={true}
        duration={700}
        easing="ease-out"
        initialOpacity={0}
      >
        <div>
          <h1
            className={"text-5xl sm:text-7xl lg:text-9xl w-fit"}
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
          className={`opacity-80 leading-8 mt-2 tracking-wide font-normal w-full max-w-[calc(100vw-3rem)] md:max-w-[720px] text-sm max-h-96 overflow-y-scroll font-sans text-justify pr-4`}
          onMouseOver={() => setHoverValue(10)}
          onMouseLeave={() => setIsHovering(false)}
        >
          Singaporean violist Joelle Hsu is currently pursuing her master’s
          degree at the Juilliard School, under tutelage of Hsin-Yun Huang. She
          has appeared as a soloist with the Baden-Baden Philharmonie, Singapore
          National Youth Orchestra and MacPherson Philharmonic Orchestra.
          <br />
          <br /> Throughout her career, Joelle has had the privilege to study
          closely with Nobuko Imai, Máté Szücs and Manchin Zhang. Recently,
          Joelle was a participant of the 2024 Carl Flesch Akademie and was
          awarded the PIRASTRO Award for her outstanding performance. <br />
          <br />
          While travelling to share her love of the viola, Joelle enjoys hunting
          for new cafes, as well sharing with new friends and colleagues about
          her culture and food from back home!
        </p>
      </FadeContent>
    </section>
  );
};
export default Hero;
