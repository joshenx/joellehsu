"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useCursor } from "./context/CursorContext";

const colors = ["#c32d27", "#f5c63f", "#457ec4", "#356fdb"];

export default function Cursor() {
  const { isHovering, hoverValue } = useCursor();
  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);
  const circles = useRef<HTMLDivElement[] | null[]>([]);
  const mainCircle = useRef<HTMLDivElement | null>(null);
  const size = isHovering ? hoverValue : 30;
  const delay = isHovering ? 0.015 : 0.005;

  const lerp = (x: number, y: number, a: number) => x * (1 - a) + y * a;

  const manageMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e;

    mouse.current = {
      x: clientX,
      y: clientY,
    };
  };

  const animate = () => {
    const { x, y } = delayedMouse.current;

    delayedMouse.current = {
      x: lerp(x, mouse.current.x, 0.05),
      y: lerp(y, mouse.current.y, 0.05),
    };

    moveCircles(delayedMouse.current.x, delayedMouse.current.y);
    if (mainCircle.current) {
      gsap.set(mainCircle.current, {
        x: mouse.current.x,
        y: mouse.current.y,
        xPercent: -50,
        yPercent: -50,
        width: isHovering ? hoverValue : 2,
        height: isHovering ? hoverValue : 2,
      });
    }

    rafId.current = window.requestAnimationFrame(animate);
  };

  const moveCircles = (x: number, y: number) => {
    if (circles.current.length < 1) return;
    circles.current.forEach((circle) => {
      gsap.set(circle, { x, y, xPercent: -50, yPercent: -50 });
    });
  };

  useEffect(() => {
    animate();
    window.addEventListener("mousemove", manageMouseMove);
    return () => {
      window.removeEventListener("mousemove", manageMouseMove);
      window.cancelAnimationFrame(rafId.current as number);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovering]);

  return (
    <div className="absolute h-screen pointer-events-none hidden lg:block ">
      {[...Array(4)].map((_, i) => {
        return (
          <div
            style={{
              backgroundColor: colors[i],
              width: size,
              height: size,
              filter: `blur(${
                isHovering ? Math.max(20, hoverValue / 4) : 2
              }px)`,
              opacity: isHovering ? 1.0 : 0.1,
              transition: `transform ${
                (4 - i) * delay
              }s ease-in-out, height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out, opacity 0.3s ease-out`,
            }}
            className="top-0 left-0 fixed -z-10 rounded-full mix-blend-difference"
            key={i}
            ref={(ref) => {
              circles.current[i] = ref;
            }}
          />
        );
      })}
      <div
        style={{
          width: 20,
          height: 20,
          opacity: isHovering ? 0.0 : 0.2,
          transition: `transform 0.0s ease-in-out, height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out, opacity 0.3s ease-out`,
        }}
        className="top-0 left-0 fixed -z-10 rounded-full border-2 border-white"
        ref={(ref) => {
          circles.current[4] = ref;
        }}
      />
      <div
        style={{
          width: 2,
          height: 2,
          opacity: isHovering ? 0.1 : 0.4,
          transition: `transform 0.0s ease-in-out, height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out, opacity 0.3s ease-out`,
        }}
        className="top-0 left-0 fixed -z-10 rounded-full border-2 border-white"
        ref={(ref) => {
          mainCircle.current = ref;
        }}
      />
    </div>
  );
}
