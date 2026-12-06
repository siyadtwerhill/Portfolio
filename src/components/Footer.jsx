import React from "react";

// Replace the "#" hrefs with your real profile URLs, or delete the entries you don't use.
const links = [
  { label: "GitHub", href: "https://github.com/siyadtwerhill" },
  { label: "Facebook", href: "https://www.facebook.com/ye.myint.swe.4893/" },
];

const Footer = () => {
  return (
    <footer
      className="w-full px-6 md:px-16 py-10 mt-16"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="font-mono text-xs tracking-widest" style={{ color: "var(--muted)" }}>
            — Ye Myint Swe
          </p>
          <p className="text-sm md:text-base" style={{ color: "var(--ink)" }}>
            I build what replaces your spreadsheets.
          </p>
          <p className="text-xs md:text-sm" style={{ color: "var(--muted)" }}>
            © {new Date().getFullYear()} Ye Myint Swe. Built with Laravel & React.
          </p>
        </div>

        <nav aria-label="Social links" className="flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="px-4 py-2 rounded-lg text-sm transition-all duration-200 hover:border-[var(--brass)] hover:text-[var(--ink)] hover:bg-[var(--brass)]/10 hover:scale-[1.04] active:scale-100"
              style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;