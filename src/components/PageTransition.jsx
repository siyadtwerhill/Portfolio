// src/components/PageTransition.jsx
// Wrap <Routes> with this in App.jsx. On every route change it plays a
// single wipe-and-reveal so navigation feels like one continuous piece
// instead of a hard cut between pages.
import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "../lib/lenisInstance";

const PageTransition = ({ children }) => {
  const location = useLocation();
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) return;

    // Scroll through Lenis, not the browser directly — calling
    // window.scrollTo while Lenis is active leaves Lenis's internal
    // position out of sync, which is what makes scrolling feel like it
    // "sticks" partway down the next page.
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // The new page's content is now in the DOM at full height —
        // recalculate every ScrollTrigger's start/end against it. Without
        // this, triggers created a moment too early (before layout
        // settled) keep the wrong positions for the rest of the page's life.
        ScrollTrigger.refresh();
      },
    });

    tl.set(overlay, { scaleY: 1, transformOrigin: "bottom" })
      .set(content, { opacity: 0, y: 24 })
      .to(overlay, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.7,
        ease: "power4.inOut",
      })
      .to(
        content,
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );

    return () => tl.kill();
  }, [location.pathname]);

  return (
    <>
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "#050a18",
          pointerEvents: "none",
        }}
      />
      <div ref={contentRef} key={location.pathname}>
        {children}
      </div>
    </>
  );
};

export default PageTransition;