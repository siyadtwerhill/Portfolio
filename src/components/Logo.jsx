// src/components/Logo.jsx
// A drafting compass = the "Architect" half; the glowing brass pivot point =
// the "Ethereal" half. Drawn in the same hairline stroke weight as the rest
// of the design system so it reads as part of one brand, not a bolted-on icon.
import React from "react";

const Logo = ({ size = 22, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Compass legs */}
    <line x1="12" y1="7" x2="6" y2="20" stroke="var(--blueprint)" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="12" y1="7" x2="18" y2="20" stroke="var(--blueprint)" strokeWidth="1.4" strokeLinecap="round" />

    {/* Feet — where the compass meets the page */}
    <line x1="4" y1="20" x2="8" y2="20" stroke="var(--blueprint)" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="16" y1="20" x2="20" y2="20" stroke="var(--blueprint)" strokeWidth="1.4" strokeLinecap="round" />

    {/* Ethereal pivot point */}
    <circle cx="12" cy="5.5" r="2" fill="var(--brass)" opacity="0.9" />
    <circle cx="12" cy="5.5" r="4" fill="var(--brass)" opacity="0.15" />
  </svg>
);

export default Logo;