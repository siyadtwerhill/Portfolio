// src/components/AnimatedHeading.jsx
// Replaces the per-letter opacity fade with a masked line reveal:
// each line sits inside an overflow-hidden box and its words slide up
// from underneath, which reads far more premium than letters fading in.
// SplitText is now a free GSAP plugin (npm install gsap@latest to get it).
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const AnimatedHeading = ({
  text = "",
  highlight = "",
  as: Tag = "h1",
  className = "",
  stagger = 0.05,
  duration = 0.9,
  delay = 0,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitText(el, {
      type: "lines,words",
      linesClass: "ah-line",
      wordsClass: "ah-word",
    });

    // Each line becomes its own mask so words can slide up from behind it
    split.lines.forEach((line) => {
      line.style.overflow = "hidden";
      line.style.display = "block";
      line.style.paddingBottom = "0.15em"; // room for descenders (g, y, p)
    });

    const ctx = gsap.context(() => {
      gsap.from(split.words, {
        yPercent: 120,
        rotate: 3,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: "expo.out",
      });
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, stagger, duration, delay]);

  // Wrap the highlighted word in a gradient span *before* SplitText runs,
  // so the split treats it as normal text and the gradient survives.
  const renderText = () => {
    if (!highlight || !text.includes(highlight)) return text;
    const parts = text.split(highlight);
    return parts.map((part, i) => (
      <React.Fragment key={i}>
        {part}
        {i < parts.length - 1 && (
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </React.Fragment>
    ));
  };

  return (
    <Tag
      ref={ref}
      className={`font-bold tracking-tight leading-[1.05] ${className}`}
    >
      {renderText()}
    </Tag>
  );
};

export default AnimatedHeading;