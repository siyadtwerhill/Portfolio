// src/components/MagneticButton.jsx
// Wrap any button, <a>, or router <NavLink>/<Link> with this and it'll
// pull gently toward the cursor on hover, then spring back on leave.
// One deliberate interactive moment, applied only to primary CTAs —
// not every hoverable element, so it stays feeling special.
import React, { useRef } from "react";
import { gsap } from "gsap";

const MagneticButton = ({
  children,
  className = "",
  strength = 0.35,
  as: Tag = "button",
  ...props
}) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default MagneticButton;