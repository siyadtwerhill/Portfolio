import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import emailjs from "@emailjs/browser";

// ── CONTACT DATA ─────────────────────────────────────────────────────────────
const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const contacts = [
  {
    id: "email",
    label: "Email",
    value: "yemyintswe944@gmail.com",
    href: "mailto:yemyintswe944@gmail.com",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone",
    value: "+959 799 442 744",
    href: "tel:+959799442744", // was missing the tel: prefix
    icon: (
      <svg {...iconProps}>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/siyadtwerhill",
    href: "https://github.com/siyadtwerhill",
    icon: (
      <svg {...iconProps}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
      </svg>
    ),
  },
];

const PROJECT_TYPES = ["Web App / Internal Tool", "E-commerce Platform", "HR / Business System", "Something else"];
const BUDGET_RANGES = ["Not sure yet", "Under 1,000,000 MMK", "1,000,000 – 5,000,000 MMK", "5,000,000 – 15,000,000 MMK", "15,000,000+ MMK"];
const TIMELINES = ["ASAP", "1–3 months", "3+ months", "Flexible"];

const initialForm = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  budget: BUDGET_RANGES[0],
  timeline: TIMELINES[0],
  message: "",
};

// ── COMPONENT ─────────────────────────────────────────────────────────────────
const Contact = () => {
  const containerRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  // Same load sequence as the home page: frame fades in, items rise in a stagger
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from(".contact-intro-item", {
          y: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
        })
        .from(
          ".contact-panel",
          { y: 40, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("sending");

    emailjs
      .send(
        "service_bjnab2w",
        "template_f5wlrdz",
        {
          to_email: "siyadtwerhill@gmail.com",
          from_name: form.name,
          from_email: form.email,
          project_type: form.projectType,
          budget: form.budget,
          timeline: form.timeline,
          message: form.message,
        },
        "zjk-v-VzdrEkuQNS9"
      )
      .then(() => {
        setStatus("sent");
        setForm(initialForm);
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      });
  };

  const labelStyle = { color: "var(--muted)" };

  return (
    <div ref={containerRef} className="min-h-screen" style={{ color: "var(--ink)" }}>
      {/* Page-scoped styles — all colors come from the same tokens as the home page */}
      <style>{`
        .contact-input {
          width: 100%;
          background: transparent;
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 12px 14px;
          color: var(--ink);
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s ease;
          resize: none;
        }
        .contact-input::placeholder { color: var(--muted); opacity: 0.6; }
        .contact-input:hover:not(:focus) { border-color: var(--muted); }
        .contact-input:focus { border-color: var(--brass); }

        select.contact-input {
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23888888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 36px;
          cursor: pointer;
        }
        select.contact-input option { background: var(--bg); color: var(--ink); }

        .contact-link { transition: border-color 0.2s ease; }
        .contact-link:hover { border-color: var(--brass) !important; }

        @keyframes contact-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .contact-spinner { animation: none !important; }
        }
      `}</style>

      <section className="w-full px-6 md:px-16 pt-24 pb-24 flex justify-center">
        <div className="w-full max-w-6xl flex flex-col gap-10">
          {/* ── INTRO ───────────────────────────────────────────────────── */}
          <div className="flex flex-col gap-6">
            <p className="contact-intro-item annotation flex items-center gap-2 w-fit">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#34d399" }}
              />
              [ Available — taking on new freelance projects ]
            </p>

            <p
              className="contact-intro-item font-mono text-xs tracking-widest"
              style={{ color: "var(--muted)" }}
            >
              — Ye Myint Swe
            </p>

            <h1
              className="contact-intro-item text-3xl md:text-5xl leading-tight md:leading-[1.15] tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              Tell me what you want to replace. <br />
              <span style={{ color: "var(--brass)" }}>I'll tell you if it's a fit.</span>
            </h1>

            <p
              className="contact-intro-item w-full md:w-[70%] text-sm md:text-base leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Share the project type, budget range and timeline below. The more you tell me here,
              the faster I can answer — no discovery call needed to get started.
            </p>
          </div>

          {/* ── MAIN GRID ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
            {/* LEFT — contact links */}
            <div className="contact-panel flex flex-col gap-4">
              <p className="font-mono text-xs tracking-widest" style={labelStyle}>
                — Reach me directly
              </p>

              {contacts.map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="contact-link sheet rounded-2xl p-5 flex items-center gap-4"
                  style={{ border: "1px solid var(--line)" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ border: "1px solid var(--line)", color: "var(--brass)" }}
                  >
                    {c.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs" style={labelStyle}>
                      {c.label}
                    </div>
                    <div
                      className="text-sm md:text-base font-medium break-all"
                      style={{ color: "var(--ink)" }}
                    >
                      {c.value}
                    </div>
                  </div>
                </a>
              ))}

              <p className="text-sm leading-relaxed mt-2" style={{ color: "var(--muted)" }}>
                <span style={{ color: "var(--brass)" }}>I reply within 24 hours</span> with next
                steps — a real answer, not a request for a sales call.
              </p>
            </div>

            {/* RIGHT — project brief form */}
            <div className="contact-panel frame p-6 md:p-10">
              <p className="font-mono text-xs tracking-widest mb-6" style={labelStyle}>
                — Send a project brief
              </p>

              {status === "sent" ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ border: "1px solid var(--brass)", color: "var(--brass)" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl" style={{ color: "var(--ink)" }}>
                    Brief received.
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                    I'll review it and reply within 24 hours with a real answer.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                    style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="font-mono text-xs" style={labelStyle}>
                        Name *
                      </label>
                      <input
                        id="name"
                        className="contact-input"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="font-mono text-xs" style={labelStyle}>
                        Email *
                      </label>
                      <input
                        id="email"
                        className="contact-input"
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="projectType" className="font-mono text-xs" style={labelStyle}>
                        Project type
                      </label>
                      <select
                        id="projectType"
                        className="contact-input"
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                      >
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="budget" className="font-mono text-xs" style={labelStyle}>
                        Budget range (MMK)
                      </label>
                      <select
                        id="budget"
                        className="contact-input"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="timeline" className="font-mono text-xs" style={labelStyle}>
                      Timeline
                    </label>
                    <select
                      id="timeline"
                      className="contact-input"
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                    >
                      {TIMELINES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between">
                      <label htmlFor="message" className="font-mono text-xs" style={labelStyle}>
                        Project details *
                      </label>
                      <span className="font-mono text-xs" style={{ color: "var(--muted)", opacity: 0.6 }}>
                        {form.message.length} characters
                      </span>
                    </div>
                    <textarea
                      id="message"
                      className="contact-input"
                      name="message"
                      rows={5}
                      placeholder="What are you trying to build? What problem does it solve for your business or your customers?"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm" role="alert" style={{ color: "#f87171" }}>
                      The brief didn't send. Check your connection and try again, or email me directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: "var(--brass)", color: "var(--bg)" }}
                  >
                    {status === "sending" ? (
                      <span className="flex items-center justify-center gap-2.5">
                        <svg
                          className="contact-spinner"
                          width="16" height="16" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                          style={{ animation: "contact-spin 0.8s linear infinite" }}
                        >
                          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeOpacity="0.3" />
                          <path d="M21 12a9 9 0 00-9-9" />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      "Send project brief"
                    )}
                  </button>

                  <p className="text-xs text-center" style={{ color: "var(--muted)", opacity: 0.7 }}>
                    I respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;