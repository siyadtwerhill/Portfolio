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

    // Scroll through Lenis, not the browser directly, so Lenis's internal
    // position stays in sync.
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(overlay, { scaleY: 0 });
      gsap.set(content, { clearProps: "opacity,transform" });
      ScrollTrigger.refresh();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Recalculate every ScrollTrigger against the new page's final layout.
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
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          // Remove the leftover transform so it doesn't become a containing
          // block for position: fixed / pinned children.
          clearProps: "transform",
        },
        "-=0.3"
      );

    return () => tl.kill();
  }, [location.pathname]);

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "var(--bg)", // same background as the pages
          borderBottom: "1px solid var(--brass)", // brass edge as the wipe passes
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