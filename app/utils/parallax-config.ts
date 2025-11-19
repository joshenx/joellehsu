// Parallax configuration constants
export const PARALLAX_CONFIG = {
  // Background image parallax (deepest layer)
  background: {
    stiffness: 400,
    damping: 50,
    mass: 0.5,
    // Parallax movement amounts (now follows mouse)
    x: -8,
    y: -8,
  },

  // Main content sections parallax
  sections: {
    stiffness: 100,
    damping: 50,
    mass: 1,
    // Parallax movement amounts for each section (now all follow mouse)
    hero: { x: 80, y: 80 },
    concerts: { x: 6, y: 3 },
    gallery: { x: 2, y: 1 },
  },
} as const;
