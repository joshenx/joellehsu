import Cursor from "./components/Cursor";
import Hero from "./components/sections/hero/hero";

export default function Page() {
  return (
    <>
      <section>
        {/* <h1 className="mb-4 text-7xl md:text-8xl  font-extrabold tracking-[-.07em]">
          Joelle Hsu
        </h1>
        <p className="mb-8 text-lg md:text-xl text-justify">
          hey, I'm a software engineer based in Singapore specialized in
          crafting pixel-perfect, accessible, and optimized web tools.
        </p>
        <p className="mb-8 text-sm md:text-base text-neutral-500 opacity-100 text-justify">
          Currently, I'm a Software Engineer (Frontend Web) at{" "}
          <a
            href="https://www.sea.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-neutral-700 hover:text-neutral-900 transition-colors duration-100"
          >
            Sea Ltd
          </a>
          , where I focus on creating internal corporate tools using the latest
          web technologies.
        </p>
        <p className="mb-4 text-xs md:text-sm text-neutral-500 opacity-80 ">
          In my free time, I dabble in graphic design, learn instruments, and
          perform with{" "}
          <a
            href="https://www.orchestra.sg/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#00000034] decoration-2 hover:text-neutral-900 transition-colors duration-100"
          >
            OMM
          </a>
          .
        </p> */}
        <Hero />
      </section>
      <Cursor />
    </>
  );
}
