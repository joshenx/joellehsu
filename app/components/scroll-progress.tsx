"use client";
import * as motion from "motion/react-client";
import { useSpring, useScroll } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 bottom-0 w-1 bg-[--sh-highlight] origin-top z-50 opacity-80 shadow-[0px_5px_10px_0_var(--sh-highlight)]"
      style={{ scaleY: scaleX }}
    />
  );
}
