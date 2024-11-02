"use client";
import Image from "next/image";
import Noise from "@/components/Noise";
import Cursor from "@/components/Cursor";
import { useMedia } from "react-use";
import { Button } from "@mantine/core";
import { CursorProvider, useCursor } from "@/context/CursorContext";

import { Inter, Libre_Caslon_Display } from "next/font/google";
import { FlipWords } from "@/components/FlipWords";

const inter = Inter({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
});
const libreCaslonDisplay = Libre_Caslon_Display({
  weight: ["400"],
  style: ["normal"],
  subsets: ["latin"],
});

export default function Home() {
  return (
    <CursorProvider>
      <style jsx global>{`
        h1 {
          font-family: ${libreCaslonDisplay.style.fontFamily};
          font-size: 7rem;
        }
        body {
          font-family: ${inter.style.fontFamily};
        }
      `}</style>
      <div className={`w-screen h-fit bg-transparent px-4 py-4 `}>
        <Nav />
      </div>
      <div className="">
        {/* <Main /> */}
        <Noise />
        <Hero />
      </div>
      <Cursor />
    </CursorProvider>
  );
}

const Hero = () => {
  const isWide = useMedia("(min-width: 1200px)", true);
  const { setIsHovering, setHoverValue } = useCursor();
  return (
    <>
      <div
        className={`w-screen h-screen max-w-full lg:max-w-[800px] px-8 pt-48 lg:px-0 cursor-default`}
      >
        <div
          className={
            "lg:absolute lg:left-1/4 lg:top-1/4 lg:max-w-[700px] flex flex-col gap-8 max-h-full"
          }
        >
          <div>
            <h1
              className={"text-5xl sm:text-7xl lg:text-9xl w-fit"}
              onMouseOver={() => setHoverValue(100)}
              onMouseLeave={() => setIsHovering(false)}
            >
              Joelle Hsu
            </h1>
            <div
              className="opacity-50 hover:opacity-100 transition-opacity duration-300 z-10  w-fit"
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
            className={`opacity-80 leading-8 tracking-wide font-normal w-full text-sm max-h-96 overflow-y-scroll`}
            onMouseOver={() => setHoverValue(10)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Singaporean violist Joelle Hsu is currently pursuing her master’s
            degree at the Juilliard School, under tutelage of Hsin-Yun Huang.
            She has appeared as a soloist with the Baden-Baden Philharmonie,
            Singapore National Youth Orchestra and MacPherson Philharmonic
            Orchestra.
            <br />
            <br /> Throughout her career, Joelle has had the privilege to study
            closely with Nobuko Imai, Máté Szücs and Manchin Zhang. Recently,
            Joelle was a participant of the 2024 Carl Flesch Akademie and was
            awarded the PIRASTRO Award for her outstanding performance. <br />
            <br />
            While travelling to share her love of the viola, Joelle enjoys
            hunting for new cafes, as well sharing with new friends and
            colleagues about her culture and food from back home!
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        {/* black overlay */}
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
      </div>
    </>
  );
};

// unused
export const Main = () => {
  return (
    <>
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div></div>
      </main>
    </>
  );
};

const Nav = () => {
  const { setIsHovering, setHoverValue } = useCursor();

  return (
    <Button
      className={
        "font-normal opacity-50 hover:opacity-100 hover:scale-105 transition-all duration-300"
      }
      color="white"
      onMouseOver={() => setHoverValue(30)}
      onMouseLeave={() => setIsHovering(false)}
      variant={"transparent"}
    >
      Home
    </Button>
  );
};
