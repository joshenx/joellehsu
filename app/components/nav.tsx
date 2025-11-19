"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems: {
  [key: string]: {
    name: string;
    download?: boolean;
    isAnchor?: boolean;
  };
} = {
  "/": {
    name: "home",
  },
  "#concerts": {
    name: "concerts",
    isAnchor: true,
  },
  "#gallery": {
    name: "gallery",
    isAnchor: true,
  },
};

export function Navbar() {
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10 gap-4">
            {Object.entries(navItems).map(
              ([path, { name, download, isAnchor }]) => {
                const isCurrentPath = pathname === path && !isAnchor;

                if (isAnchor) {
                  return (
                    <a
                      key={path}
                      href={path}
                      onClick={(e) => handleAnchorClick(e, path)}
                      className="transition-all text-gray-400 hover:text-gray-100 flex align-middle relative py-1 px-2 m-1 cursor-pointer"
                    >
                      {name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={path}
                    href={path}
                    className={`transition-all hover:text-neutral-800 flex align-middle relative py-1 px-2 m-1 ${
                      isCurrentPath
                        ? "opacity-40 cursor-not-allowed pointer-events-none"
                        : ""
                    }`}
                    download={download}
                  >
                    {name}
                  </Link>
                );
              }
            )}
          </div>
        </nav>
      </div>
    </aside>
  );
}
