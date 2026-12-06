import React, { useEffect, useRef, useState, useCallback } from "react";
import CVDownloadButton from "../components/CVDownloadButton";
import profile from "../assets/aboutPhoto.jpg";
import terminal from "../assets/terminal.png";
import architectIcon from "../assets/program.png";
import databaseIcon from "../assets/database.png";
import php from "../assets/php.png";
import sql from "../assets/sql.png";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

// ── CONFIG ────────────────────────────────────────────────────────────────────
const NAV_OFFSET = "top-16 md:top-20"; // set this to your navbar height

const brassSoft = "color-mix(in srgb, var(--brass) 14%, transparent)";
const brassLine = "color-mix(in srgb, var(--brass) 45%, transparent)";
const inkFaint = "color-mix(in srgb, var(--ink) 10%, transparent)";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]";

// ── DATA ──────────────────────────────────────────────────────────────────────
const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const stats = [
  { value: 12, suffix: "", label: "Students taught" },
  { value: 3, suffix: "", label: "Featured projects" },
  { value: 2, suffix: "", label: "Multi-tenant SaaS" },
  { value: 6, suffix: "+", label: "Core technologies" },
];

const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    icon: architectIcon,
    bars: [
      { label: "React & Ecosystem", value: 90 },
      { label: "JavaScript (ES6+)", value: 80 },
    ],
    chips: ["HTML5", "CSS3 / SCSS", "Tailwind CSS", "TypeScript", "React Native", "GSAP", "Bootstrap 5", "Alpine.js"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: databaseIcon,
    cards: [
      { img: php, label: "PHP / Laravel", sub: "Enterprise Systems" },
      { img: sql, label: "MySQL", sub: "Relational Databases" },
    ],
    chips: ["REST API Design", "Sanctum Auth", "Spatie Permissions", "Eloquent ORM", "PostgreSQL", "FastAPI (Python)", "Java SE & OOP"],
  },
  {
    id: "ai",
    label: "AI & Automation",
    icon: architectIcon,
    note: "Using AI tooling and automation to speed up building and to remove repetitive work.",
    chips: ["n8n Workflows", "Ollama Local LLMs", "AI-Assisted Development", "Scheduled Jobs (Laravel)", "AI Coding Agent (CLI)"],
  },
  {
    id: "cloud",
    label: "Cloud & Network",
    icon: databaseIcon,
    note: "A systems and networking foundation from before moving into software development.",
    chips: ["Azure AZ-900", "CCNA-level Networking", "TCP/IP & Routing", "VLANs & Subnetting", "Netlify Deployment", "Local Server Admin"],
  },
];

const experience = [
  {
    role: "Founder & Developer",
    org: "Solvora Retail (own product)",
    period: "Nov 2026 – Present",
    current: true,
    summary: "Building a multi-tenant inventory and POS platform for small shops.",
    points: [
      "Laravel API with Sanctum and a React SPA, with role-based access for owners, branch heads and staff.",
      "Plan, module and permission management, subscription payments with manual approval, and multi-unit product catalog.",
      "Stock audit trail, attendance with QR clock-in/out, and a React Native mobile app in progress.",
    ],
    link: { to: "/solvera", label: "View project" },
  },
  {
    role: "Software Developer Intern",
    org: "ProHR, Yangon",
    period: "May 2026 – Oct 2026",
    summary: "Built and maintained a production multi-tenant HR management SaaS for Myanmar businesses.",
    points: [
      "Generic approval workflow engine for leave, overtime and attendance corrections.",
      "Geo-fencing for attendance with GPS/IP validation and a Leaflet map admin UI.",
      "Notification system, Excel import pipeline, scheduled jobs and a dashboard with charts.",
      "Fixed 192 failing automated tests and built the bilingual (EN/Myanmar) marketing and documentation sites.",
    ],
  },
  {
    role: "Web Development Teacher",
    org: "Learn Matsuri Education",
    period: "2.5-month course",
    summary: "Taught web development fundamentals to 12 students.",
    points: [
      "Covered HTML, CSS and JavaScript from the ground up for beginners.",
      "Prepared lesson material and explained concepts clearly, which sharpened my own fundamentals.",
    ],
  },
];

const education = [
  { title: "ABE UK Diploma in Web Development", meta: "Diploma", note: "Semantic HTML, modern CSS and JavaScript ES6+ for responsive, accessible interfaces." },
  { title: "Microsoft Azure Fundamentals (AZ-900)", meta: "Certification", note: "Cloud concepts, core Azure services, and cloud fundamentals." },
  { title: "Networking: CCNA Material", meta: "Self-study", note: "Routing, switching, VLANs, subnetting and network security." },
  { title: "Java SE & Object-Oriented Programming", meta: "Self-study", note: "Encapsulation, inheritance, polymorphism and abstraction." },
  { title: "Data Structures, Algorithms & System Design", meta: "Currently learning", note: "Problem-solving and designing scalable, distributed applications.", current: true },
];

// ── ICONS ─────────────────────────────────────────────────────────────────────
const ip = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const IconChevron = () => (<svg {...ip}><polyline points="6 9 12 15 18 9" /></svg>);
const IconArrowUp = () => (<svg {...ip}><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>);

// ── SMALL COMPONENTS ──────────────────────────────────────────────────────────
const SectionHeader = ({ eyebrow, title, text }) => (
  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
    <div className="space-y-3">
      <p className="annotation w-fit">[ {eyebrow} ]</p>
      <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.1]" style={{ color: "var(--ink)" }}>{title}</h2>
    </div>
    {text && (
      <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--muted)" }}>{text}</p>
    )}
  </div>
);

const Chip = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono text-[10px] md:text-xs uppercase tracking-wider transition-colors hover:text-[var(--ink)] hover:border-[var(--brass)]"
    style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
  >
    <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--brass)" }} />
    {children}
  </span>
);

const ExperienceItem = ({ item, defaultOpen }) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `exp-${item.org.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <li className="exp-item relative pl-8 md:pl-10 pb-8 last:pb-0">
      <span
        className="absolute left-0 top-2 w-3 h-3 rounded-full"
        style={{ background: "var(--brass)", boxShadow: "0 0 0 4px var(--bg)" }}
      />
      <div className="sheet rounded-2xl transition-colors hover:border-[var(--brass)]">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className={`w-full flex items-start justify-between gap-4 text-left p-5 md:p-6 rounded-2xl ${focusRing}`}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base md:text-lg font-semibold" style={{ color: "var(--ink)" }}>{item.role}</h3>
              {item.current && (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-widest"
                  style={{ color: "#34d399", border: "1px solid color-mix(in srgb, #34d399 35%, transparent)", background: "color-mix(in srgb, #34d399 12%, transparent)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#34d399" }} /> Now
                </span>
              )}
            </div>
            <p className="text-xs" style={{ color: "var(--brass)" }}>{item.org}</p>
            <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>{item.period}</p>
            <p className="text-sm pt-1" style={{ color: "var(--muted)" }}>{item.summary}</p>
          </div>
          <span className={`mt-1 transition-transform duration-300 ${open ? "rotate-180" : ""}`} style={{ color: "var(--muted)" }}>
            <IconChevron />
          </span>
        </button>

        <div
          id={panelId}
          className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <ul className="px-5 md:px-6 pb-5 md:pb-6 space-y-2">
              {item.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--brass)" }} />
                  {p}
                </li>
              ))}
              {item.link && (
                <li className="pt-2">
                  <Link
                    to={item.link.to}
                    className={`text-xs font-medium no-underline rounded hover:opacity-80 ${focusRing}`}
                    style={{ color: "var(--brass)" }}
                  >
                    {item.link.label} →
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
};

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
const About = () => {
  const containerRef = useRef(null);
  const profileRef = useRef(null);

  const [activeSection, setActiveSection] = useState("about");
  const [showTop, setShowTop] = useState(false);

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── animations ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray(".skill-bar");

      if (reduceMotion) {
        document.querySelectorAll(".stat-num").forEach((el) => {
          el.textContent = `${el.dataset.value}${el.dataset.suffix || ""}`;
        });
        bars.forEach((b) => {
          b.style.width = `${b.dataset.width}%`;
          const pct = b.closest(".skill-row")?.querySelector(".skill-pct");
          if (pct) pct.textContent = `${b.dataset.width}%`;
        });
        return;
      }

      gsap
        .timeline()
        .from(".about-frame", { opacity: 0, duration: 0.8, ease: "power2.out" })
        .from(".hero-text-item", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .from(profileRef.current, { scale: 0.92, opacity: 0, duration: 1, ease: "expo.out" }, "-=0.9");

      gsap.to(profileRef.current, {
        scrollTrigger: { trigger: profileRef.current, start: "top bottom", end: "bottom top", scrub: true },
        y: -40,
      });

      gsap.utils.toArray(".stat-num").forEach((el) => {
        const target = +el.dataset.value;
        const suffix = el.dataset.suffix || "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => { el.textContent = `${Math.round(obj.v)}${suffix}`; },
        });
      });

      gsap.from(".skill-card", {
        scrollTrigger: { trigger: ".skills-grid", start: "top 88%", once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
      });

      bars.forEach((bar, i) => {
        const target = +bar.dataset.width;
        const pct = bar.closest(".skill-row")?.querySelector(".skill-pct");
        const obj = { v: 0 };
        const tl = gsap.timeline({ scrollTrigger: { trigger: bar, start: "top 92%", once: true } });
        tl.fromTo(bar, { width: "0%" }, { width: `${target}%`, duration: 1.4, ease: "power4.inOut", delay: i * 0.1 });
        tl.to(obj, {
          v: target, duration: 1.4, ease: "power4.inOut",
          onUpdate: () => { if (pct) pct.textContent = `${Math.round(obj.v)}%`; },
        }, "<");
      });

      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
        });
      });

      gsap.from(".exp-item", {
        scrollTrigger: { trigger: ".exp-list", start: "top 85%", once: true },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: "power3.out",
      });

      gsap.from(".edu-card", {
        scrollTrigger: { trigger: ".edu-grid", start: "top 88%", once: true },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
      });

      gsap.to(".terminal-icon", { y: 16, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, containerRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  // ── scrollspy ──
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // ── back-to-top visibility ──
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [reduceMotion]);

  return (
    <div ref={containerRef}>
      {/* === STICKY SECTION NAV === */}
      <nav aria-label="Page sections" className={`sticky ${NAV_OFFSET} z-30 hidden md:flex justify-center pointer-events-none`}>
        <ul
          className="pointer-events-auto flex items-center gap-1 p-1 mt-3 rounded-full backdrop-blur-xl"
          style={{ border: "1px solid var(--line)", background: "color-mix(in srgb, var(--bg) 80%, transparent)" }}
        >
          {sections.map((s) => {
            const active = activeSection === s.id;
            return (
              <li key={s.id}>
                <button
                  onClick={() => scrollTo(s.id)}
                  aria-current={active ? "true" : undefined}
                  className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-widest transition-colors duration-200 hover:text-[var(--ink)] ${focusRing}`}
                  style={{ background: active ? brassSoft : "transparent", color: active ? "var(--ink)" : "var(--muted)" }}
                >
                  {s.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* === HERO === */}
      <section id="about" className="w-full min-h-[90vh] flex items-center justify-center px-6 md:px-16 pt-28 md:pt-36 pb-16 scroll-mt-40">
        <div className="about-frame frame w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center p-8 md:p-14">
          <div className="flex flex-col gap-6">
            <p className="hero-text-item annotation flex items-center gap-2 w-fit">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#34d399" }} />
              [ Lifelong learner — Thanlyin, Yangon · UTC+6:30 ]
            </p>

            <p className="hero-text-item font-mono text-xs tracking-widest" style={{ color: "var(--muted)" }}>
              — Ye Myint Swe
            </p>

            <h1 className="hero-text-item text-3xl md:text-5xl leading-tight md:leading-[1.15] tracking-tight" style={{ color: "var(--ink)" }}>
              Architecting digital <br />
              <span style={{ color: "var(--brass)" }}>solutions.</span>
            </h1>

            <p className="hero-text-item w-full md:w-[85%] text-sm md:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
              I am a dedicated problem-solver who thrives at the intersection of logical complexity and aesthetic
              simplicity. Full-stack developer building multi-tenant SaaS with Laravel and React, a former web
              development teacher, and currently building Solvora Retail while studying data structures and system design.
            </p>

            <div className="hero-text-item flex flex-wrap gap-3 mt-2">
              <Link
                to="/projects"
                className={`px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90 no-underline ${focusRing}`}
                style={{ background: "var(--brass)", color: "var(--bg)" }}
              >
                See the Work
              </Link>
              <CVDownloadButton
                className="px-6 py-3 rounded-lg"
                style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
              />
              <Link
                to="/contact"
                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 no-underline hover:bg-white/5 ${focusRing}`}
                style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
              >
                Contact me
              </Link>
            </div>
          </div>

          <div ref={profileRef} className="relative group mx-auto lg:ml-auto max-w-md w-full">
            <div className="sheet rounded-2xl p-3 overflow-hidden">
              <img
                src={profile}
                alt="Portrait of Ye Myint Swe"
                className="w-full rounded-xl grayscale contrast-125 opacity-90 group-hover:grayscale-0 transition-all duration-700"
              />
              <div
                className="absolute bottom-8 left-8 right-8 p-4 rounded-xl backdrop-blur-xl"
                style={{ border: "1px solid var(--line)", background: "color-mix(in srgb, var(--bg) 70%, transparent)" }}
              >
                <p className="annotation w-fit mb-1">[ Current status ]</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold" style={{ color: "var(--ink)" }}>Open for collaboration</span>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#34d399" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === STATS === */}
      <section aria-label="At a glance" className="px-6 md:px-16 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="reveal sheet rounded-2xl p-5 text-center">
              <div className="font-mono text-3xl md:text-4xl tracking-tight" style={{ color: "var(--brass)" }}>
                <span className="stat-num" data-value={s.value} data-suffix={s.suffix}>0{s.suffix}</span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider mt-1" style={{ color: "var(--muted)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === SKILLS === */}
      <section id="skills" className="w-full px-6 md:px-16 pb-24 scroll-mt-40">
        <div className="max-w-6xl mx-auto">
          <div className="reveal">
            <SectionHeader
              eyebrow="Technical arsenal"
              title="Expertise."
              text="A multi-disciplinary stack focused on performance, maintainability, and seamless user experiences."
            />
          </div>

          <div className="skills-grid relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {skillGroups.map((group) => (
              <div key={group.id} className="skill-card sheet rounded-2xl p-6 md:p-8 flex flex-col gap-6 transition-colors hover:border-[var(--brass)]">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ border: "1px solid var(--line)" }}>
                    <img src={group.icon} alt="" className="w-6 h-6 object-contain opacity-80" />
                  </div>
                  <h3 className="text-lg md:text-2xl tracking-tight leading-[1.1]" style={{ color: "var(--ink)" }}>{group.label}</h3>
                </div>

                {group.note && <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{group.note}</p>}

                {group.bars && (
                  <div className="flex flex-col gap-5">
                    {group.bars.map((skill) => (
                      <div key={skill.label} className="skill-row flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm md:text-base font-normal" style={{ color: "var(--ink)" }}>{skill.label}</h4>
                          <p className="skill-pct font-mono text-xs" style={{ color: "var(--brass)" }}>0%</p>
                        </div>
                        <div className="relative w-full h-[5px] rounded-lg overflow-hidden" style={{ background: inkFaint }}>
                          <div className="skill-bar absolute top-0 left-0 w-0 h-full" style={{ background: "var(--brass)" }} data-width={skill.value} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {group.cards && (
                  <div className="flex flex-col gap-3">
                    {group.cards.map((item) => (
                      <div key={item.label} className="flex gap-4 items-center rounded-xl py-3 px-3" style={{ border: "1px solid var(--line)" }}>
                        <div className="w-12 h-12 rounded-lg flex justify-center items-center flex-shrink-0" style={{ background: brassSoft }}>
                          <img src={item.img} alt="" className="w-8 h-8 object-contain" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <h4 className="md:text-lg font-semibold tracking-tight leading-[1.1]" style={{ color: "var(--ink)" }}>{item.label}</h4>
                          <p className="font-mono text-[10px] md:text-xs uppercase tracking-wide" style={{ color: "var(--muted)" }}>{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-auto">
                  {group.chips.map((c) => <Chip key={c}>{c}</Chip>)}
                </div>
              </div>
            ))}

            <div className="terminal-icon absolute -top-8 right-2 w-14 md:w-20 pointer-events-none hidden md:block" aria-hidden="true">
              <img src={terminal} alt="" className="opacity-20 contrast-0 grayscale" />
            </div>
          </div>
        </div>
      </section>

      {/* === EXPERIENCE === */}
      <section id="experience" className="w-full px-6 md:px-16 pb-24 scroll-mt-40">
        <div className="max-w-4xl mx-auto">
          <div className="reveal">
            <SectionHeader eyebrow="Journey" title="Experience." text="Click any card to expand the details." />
          </div>
          <ol className="exp-list relative ml-1.5" style={{ borderLeft: "1px solid var(--line)" }}>
            {experience.map((item, i) => (
              <ExperienceItem key={item.org} item={item} defaultOpen={i === 0} />
            ))}
          </ol>
        </div>
      </section>

      {/* === EDUCATION === */}
      <section id="education" className="w-full px-6 md:px-16 pb-24 scroll-mt-40">
        <div className="max-w-6xl mx-auto">
          <div className="reveal">
            <SectionHeader
              eyebrow="Foundations"
              title="Education & Learning."
              text="From systems and networking to web development and now algorithms and system design."
            />
          </div>
          <div className="edu-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {education.map((e) => (
              <div
                key={e.title}
                className="edu-card sheet rounded-2xl p-5 md:p-6 transition-colors hover:border-[var(--brass)]"
                style={e.current ? { background: brassSoft, borderColor: brassLine } : undefined}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${e.current ? "animate-pulse" : ""}`}
                    style={{ background: e.current ? "#34d399" : "var(--brass)" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>{e.meta}</span>
                </div>
                <h3 className="text-base font-semibold leading-snug mb-2" style={{ color: "var(--ink)" }}>{e.title}</h3>
                <p className="text-xs md:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CLOSING CTA === */}
      <section className="w-full px-6 md:px-16 pb-28">
        <div className="max-w-4xl mx-auto reveal">
          <div className="frame p-8 md:p-12 text-center flex flex-col items-center gap-5">
            <p className="annotation w-fit">[ Let's work together ]</p>
            <h2 className="text-3xl md:text-5xl tracking-tight leading-[1.1]" style={{ color: "var(--ink)" }}>
              Have a project <span style={{ color: "var(--brass)" }}>in mind?</span>
            </h2>
            <p className="text-sm md:text-base max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
              I'm open to collaboration and new opportunities. Send me a message and I'll get back to you.
            </p>
            <Link
              to="/contact"
              className={`px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90 no-underline ${focusRing}`}
              style={{ background: "var(--brass)", color: "var(--bg)" }}
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* === BACK TO TOP === */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full backdrop-blur flex items-center justify-center transition-all duration-300 hover:text-[var(--brass)] hover:border-[var(--brass)] ${focusRing} ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{ border: "1px solid var(--line)", background: "color-mix(in srgb, var(--bg) 90%, transparent)", color: "var(--muted)" }}
      >
        <IconArrowUp />
      </button>
    </div>
  );
};

export default About;