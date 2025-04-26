"use client";
import { useRef, useEffect } from "react";

const Noise = () => {
  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.3] mix-blend-multiply"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' style='mix-blend-mode: multiply'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
      }}
    />
  );
};

export default Noise;
