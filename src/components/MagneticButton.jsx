// src/components/MagneticButton.jsx
// Wrap any button, <a>, or router <NavLink>/<Link> with this and it'll
// pull gently toward the cursor on hover, then spring back on leave.
// Use it on primary CTAs only, so it stays feeling special.
//
// Usage:
//   <MagneticButton as={NavLink} to="/contact" className="px-6 py-3 rounded-lg" style={...}>
//     Start a Project
//   </MagneticButton>
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const MagneticButton = ({
  children,
  className = "",
  strength = 0.35,
  as: Component = "button",
  ...props
}) => {
  const ref = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const enabled = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Only on devices with a real hover pointer, and when motion is allowed.
    enabled.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // quickTo reuses one tween, so rapid mouse moves stay smooth.
    setX.current = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    setY.current = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    return () => gsap.killTweensOf(el);
  }, []);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el || !enabled.current) return;

    // getBoundingClientRect includes the current x/y offset. Subtract it so
    // the center stays where the button rests; otherwise the button chases
    // its own movement and jitters.
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2 - gsap.getProperty(el, "x");
    const centerY = rect.top + rect.height / 2 - gsap.getProperty(el, "y");

    setX.current((e.clientX - centerX) * strength);
    setY.current((e.clientY - centerY) * strength);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el || !enabled.current) return;

    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

export default MagneticButton;