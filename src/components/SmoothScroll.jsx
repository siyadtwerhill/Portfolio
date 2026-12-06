// src/components/SmoothScroll.jsx
// Wraps the whole app so every scroll — mouse wheel, trackpad, touch — is
// eased instead of jumpy, and keeps GSAP's ScrollTrigger in sync with it.
// npm install lenis
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis, getLenis } from "../lib/lenisInstance";

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    // Destroy any existing instance before creating a new one.
    // Prevents double-scroll when React mounts this component more than once.
    const existing = getLenis();
    if (existing) {
      existing.destroy();
      setLenis(null);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Make this instance reachable from anywhere else in the app
    // (PageTransition, anchor links, etc.) instead of touching
    // window.scrollTo directly, which would fall out of sync with it.
    setLenis(lenis);

    // Drive Lenis from GSAP's own ticker instead of a separate
    // requestAnimationFrame loop. With two independent rAF loops, Lenis's
    // scroll position and GSAP's ScrollTrigger updates can land on
    // different frames — on a page with several active ScrollTriggers at
    // once (like a long timeline), that drift is what makes scrolling feel
    // like it "sticks" partway. Sharing one ticker keeps them in lockstep.
    const update = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger's positions accurate as Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return children;
};

export default SmoothScroll;