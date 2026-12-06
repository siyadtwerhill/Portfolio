import React, { useLayoutEffect, useRef } from "react"
import databaseIcon from "../assets/database.png"
import javascriptIcon from "../assets/java-script.png"
import architectIcon from "../assets/3d.png"
import { NavLink } from 'react-router-dom'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SystemGraph3D from "../components/SystemGraph3D";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef();
  const heroCardRef = useRef();
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(heroCardRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      })
        .from(".hero-text-item", {
          y: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.5")
        .from(".hero-graph", {
          scale: 0.85,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
        }, "-=0.9");

      if (cardsRef.current.length) {
        gsap.from(cardsRef.current, {
          y: 60,
          opacity: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* === HERO MAIN SECTION === */}
      <div className="w-full min-h-screen flex items-center justify-center px-6 md:px-16 pt-24">
        <div
          ref={heroCardRef}
          className="frame w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center p-8 md:p-14"
        >
          {/* Text column */}
          <div className="flex flex-col gap-6">
            {/* Annotation-style status line instead of a badge pill */}
            <p className="hero-text-item annotation flex items-center gap-2 w-fit">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#34d399" }}
              />
              [ Available — taking on new freelance projects ]
            </p>

            {/* Name as a small mono label, not a bold colored heading */}
            <p className="hero-text-item font-mono text-xs tracking-widest" style={{ color: "var(--muted)" }}>
              — Ye Myint Swe
            </p>

            <h1
              className="hero-text-item text-3xl md:text-5xl leading-tight md:leading-[1.15] tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              Your business still runs on <br />
              spreadsheets and WhatsApp groups. <br />
              <span style={{ color: "var(--brass)" }}>I build what replaces them.</span>
            </h1>

            <p
              className="hero-text-item w-full md:w-[85%] text-sm md:text-base leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              A multi-tenant HR platform replaced a company's paperwork with live tracking. A three-portal
              e-commerce marketplace replaced a vendor's group chat with real inventory and payout tracking.
              I own the whole stack — database to the screen your customers tap.
            </p>

            <div className="hero-text-item flex flex-wrap gap-3 mt-2">
              <NavLink
                to="/contact"
                className="px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90"
                style={{ background: "var(--brass)", color: "var(--bg)" }}
              >
                Start a Project
              </NavLink>
              <NavLink
                to="/projects"
                className="px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
              >
                See the Work
              </NavLink>
              <a
                href="/Ye_Myint_Swe_CV.pdf"
                download="Ye_Myint_Swe_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--ink)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download CV
              </a>
            </div>
          </div>

          {/* 3D graph column — hidden below lg to keep mobile simple and fast */}
          <div className="hero-graph hidden lg:block" style={{ width: "100%", height: 420 }}>
            <SystemGraph3D />
          </div>
        </div>
      </div>

      {/* === SERVICES SECTION === */}
      <section className="w-full min-h-[50vh] flex items-center py-20 px-8 md:px-20 overflow-hidden">
        <div className="container w-full grid lg:grid-cols-3 gap-6">
          {[
            { icon: databaseIcon, title: "Custom Backend Systems", desc: "Laravel-built APIs and admin systems for businesses that need more than a plugin can offer — multi-tenant architecture, role-based access, and data that stays consistent as you scale." },
            { icon: javascriptIcon, title: "Client-Facing Interfaces", desc: "React and Tailwind frontends that your customers or employees actually enjoy using — fast, responsive, and built around the real workflow, not a generic template." },
            { icon: architectIcon, title: "End-to-End Delivery", desc: "One person responsible for the whole system — database, API, frontend, and deployment — so you're not coordinating between three different freelancers to ship one feature." }
          ].map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="sheet rounded-2xl p-8 flex flex-col gap-5"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ border: "1px solid var(--line)" }}
              >
                <img src={item.icon} alt="" className="w-7 h-7 object-contain opacity-80" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold" style={{ color: "var(--ink)" }}>
                {item.title}
              </h2>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Hero