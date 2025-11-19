"use client";
import { TriangleIcon } from "lucide-react";
import * as motion from "motion/react-client";
import { useState } from "react";
import { useCursor } from "./Cursor/context/CursorContext";
import AnimatedContent from "./animated-content";
import { CheckIcon, CopyIcon } from "./icons/copy";

const EmailTooltip = () => {
  const [copied, setCopied] = useState(false);
  const email = "joellehsu.viola@gmail.com";

  const copyToClipboard = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 rounded-lg shadow-lg border border-white/10 flex items-center gap-2 text-white whitespace-nowrap"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <span className="text-sm cursor-text">{email}</span>
      <button
        onClick={copyToClipboard}
        className="p-1 hover:bg-white/10 rounded transition-colors"
        title="Copy to clipboard"
      >
        {copied ? (
          <CheckIcon className="w-4 h-4 text-green-400" />
        ) : (
          <CopyIcon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};

export default function Footer() {
  const { setIsHovering, setHoverValue } = useCursor();

  return (
    <AnimatedContent
      distance={50}
      direction="vertical"
      reverse={false}
      config={{ tension: 80, friction: 20 }}
      initialOpacity={0}
      animateOpacity
      scale={1}
      delay={0}
      threshold={0.2}
    >
      <footer className="mb-16 mt-16">
        <p className="text-neutral-800 text-sm">Social media</p>
        <ul className="font-sm mt-2 flex flex-col space-x-0 space-y-2 text-neutral-500 md:flex-row md:space-x-4 md:space-y-0">
          <li>
            <motion.a
              className="flex items-center transition-all hover:text-neutral-100"
              rel="noopener noreferrer"
              target="_blank"
              href="https://www.instagram.com/joellehsu?igsh=ZThvMzF2aGk5dTZp&utm_source=qr"
              whileHover="hover"
              initial="initial"
              onMouseOver={() => setHoverValue(10)}
              onMouseLeave={() => setIsHovering(false)}
              variants={{
                initial: {},
                hover: {},
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0,
                  width: 0,
                }}
                variants={{
                  hover: { rotate: 90, scale: 1, opacity: 1, width: 12 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <TriangleIcon size={12} fill="#b217e6" stroke="none" />
              </motion.div>
              <motion.div
                initial={{
                  marginLeft: 0,
                }}
                variants={{
                  hover: { marginLeft: 4 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <p className="h-6">Instagram</p>
              </motion.div>
            </motion.a>
          </li>
          <li>
            <motion.a
              className="flex items-center transition-all hover:text-neutral-100"
              rel="noopener noreferrer"
              target="_blank"
              href="https://www.youtube.com/@joellehsuviola"
              whileHover="hover"
              initial="initial"
              onMouseOver={() => setHoverValue(10)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0,
                  width: 0,
                }}
                variants={{
                  hover: { rotate: 90, scale: 1, opacity: 1, width: 12 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <TriangleIcon size={12} fill="#FF0000" stroke="none" />
              </motion.div>
              <motion.div
                initial={{
                  marginLeft: 0,
                }}
                variants={{
                  hover: { marginLeft: 4 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <p className="h-6">YouTube</p>
              </motion.div>
            </motion.a>
          </li>
          <li className="relative group">
            <motion.a
              href="mailto:joellehsu.viola@gmail.com"
              className="flex items-center transition-all hover:text-neutral-100"
              whileHover="hover"
              initial="initial"
              onMouseOver={() => setHoverValue(10)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0,
                  width: 0,
                }}
                variants={{
                  hover: { rotate: 90, scale: 1, opacity: 1, width: 12 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <TriangleIcon size={12} fill="#16c1ff" stroke="none" />
              </motion.div>
              <motion.div
                initial={{
                  marginLeft: 0,
                }}
                variants={{
                  hover: { marginLeft: 4 },
                }}
                transition={{ type: "spring", damping: 40, stiffness: 500 }}
              >
                <p className="h-6">Email</p>
              </motion.div>
            </motion.a>

            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <EmailTooltip />
            </div>
          </li>
        </ul>
        <p className="mt-8 text-neutral-800 text-sm">
          ©{new Date().getFullYear()} Joelle Hsu
        </p>
      </footer>
    </AnimatedContent>
  );
}
