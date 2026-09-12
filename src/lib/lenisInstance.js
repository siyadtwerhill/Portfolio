// src/lib/lenisInstance.js
// SmoothScroll.jsx registers the Lenis instance here when it's created.
// Anything else that needs to scroll programmatically (route changes,
// "scroll to section" links, etc.) should go through this instead of
// window.scrollTo — mixing the two is what causes scroll to feel "stuck".
let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export const getLenis = () => lenis;