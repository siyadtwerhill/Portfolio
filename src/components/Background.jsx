// src/components/Background.jsx
// One atmospheric light source (the "ethereal" half of the brand), drifting
// slowly over a fine drafting-paper grid (the "architect" half) — instead of
// three competing gradient orbs in the generic blue/purple SaaS palette.
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Background = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    gsap.to(glowRef.current, {
      x: 120,
      y: 80,
      duration: 14,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        background: "var(--bg, #0b0f14)",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Fine drafting-paper grid — the "blueprint" half of the brand */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(143,216,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(143,216,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* One drifting light source — the "ethereal" half. Warm brass, not a
          repeated blue/purple gradient. */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          top: "-15%",
          left: "55%",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,160,90,0.10) 0%, transparent 65%)",
          filter: "blur(10px)",
        }}
      />

      {/* Faint grain for material texture */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.035,
        }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
};

export default Background;