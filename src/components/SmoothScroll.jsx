// src/components/SmoothScroll.jsx
// Wraps the whole app so every scroll — mouse wheel, trackpad, touch — is
// eased instead of jumpy, and keeps GSAP's ScrollTrigger in sync with it.
// npm install lenis
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "../lib/lenisInstance";

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Make this instance reachable from anywhere else in the app
    // (PageTransition, anchor links, etc.) instead of touching
    // window.scrollTo directly, which would fall out of sync with it.
    setLenis(lenis);

    // Keep ScrollTrigger's positions accurate as Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Let Lenis own the smoothing, not GSAP's own lag correction
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return children;
};

export default SmoothScroll;