"use client";
import { useMedia } from "react-use";
import { useCursor } from "../../Cursor/context/CursorContext";
import { FlipWords } from "../../flip-words";

const Hero = () => {
  const isWide = useMedia("(min-width: 1200px)", true);
  const { setIsHovering, setHoverValue } = useCursor();
  return (
    <>
      <div className={`w-screen h-fit pt-24 lg:px-0 cursor-default`}>
        <div>
          <h1
            className={"text-5xl sm:text-7xl lg:text-9xl w-fit"}
            onMouseOver={() => setHoverValue(100)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Joelle Hsu
          </h1>
          <div
            className="opacity-50 hover:opacity-100 transition-opacity duration-300 z-10 w-fit font-sans"
            onMouseOver={() => setHoverValue(10)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <FlipWords
              words={["VIOLIST", "MUSICIAN", "SOLOIST"]}
              duration={5000}
              className={`${isWide && "pl-10"} text-xl`}
            />
          </div>
        </div>
        <div
          className={`opacity-80 leading-8 tracking-wide font-normal w-full max-w-[calc(100vw-3rem)] md:max-w-[720px] text-sm max-h-96 overflow-y-scroll font-sans text-justify`}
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
        </div>
      </div>
    </>
  );
};
export default Hero;
