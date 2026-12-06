import React, { useState } from "react";

const CVDownloadButton = ({ className = "", style = {} }) => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleClick = () => {
    if (loading || done) return;
    setLoading(true);
    // Simulate a brief loading state, then show done tick
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    }, 1500);
  };

  const hoverClass = done
    ? "hover:bg-emerald-500/15 hover:border-emerald-400/50 hover:text-emerald-300"
    : loading
    ? "opacity-70 cursor-wait"
    : "hover:bg-white/8 hover:border-white/25 hover:text-white hover:scale-[1.03] active:scale-100";

  return (
    <a
      href="/Ye_Myint_Swe_CV.pdf"
      download="Ye_Myint_Swe_CV.pdf"
      onClick={handleClick}
      className={`inline-flex items-center gap-2 font-medium transition-all duration-200 select-none ${hoverClass} ${className}`}
      style={style}
    >
      {/* Icon area — spinner / tick / download arrow */}
      <span className="relative flex items-center justify-center w-4 h-4 flex-shrink-0">
        {loading && (
          <svg
            className="animate-spin"
            width="14" height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
            <path d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        )}
        {done && !loading && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
        {!loading && !done && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        )}
      </span>

      {/* Label */}
      <span>
        {loading ? "Downloading…" : done ? "Downloaded!" : "Download CV"}
      </span>
    </a>
  );
};

export default CVDownloadButton;
