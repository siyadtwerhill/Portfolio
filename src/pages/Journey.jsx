import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── JOURNEY DATA ──────────────────────────────────────────────────────────────
// One accent (brass) for the whole page, same as the home page.
const journey = [
  {
    id: 1,
    step: "01",
    title: "System Engineering",
    tags: ["Networking", "Azure AZ-900", "Cloud Fundamentals"],
    description:
      "Stepped into the IT field by building a solid foundation in system engineering. Explored networking fundamentals, cloud infrastructure, and earned the Microsoft Azure AZ-900 Cloud Fundamentals certification.",
    side: "left",
    mockType: "network",
  },
  {
    id: 2,
    step: "02",
    title: "Networking — CCNA",
    tags: ["CCNA", "Cisco", "Routing & Switching", "TCP/IP"],
    description:
      "Dived deep into Cisco networking concepts covering routing protocols, switching, VLANs, subnetting and network security. Studied CCNA-level material and built a strong grasp of how the internet works at its core.",
    side: "right",
    mockType: "terminal",
  },
  {
    id: 3,
    step: "03",
    title: "Java SE & OOP",
    tags: ["Java SE", "OOP", "Design Patterns", "Data Structures"],
    description:
      "Made the pivot from infrastructure to programming. Learned Java Standard Edition with a deep focus on Object-Oriented Programming — encapsulation, inheritance, polymorphism, and abstraction — building the mental model that drives all modern software.",
    side: "left",
    mockType: "code",
  },
  {
    id: 4,
    step: "04",
    title: "Web Development",
    tags: ["HTML5", "CSS3", "JavaScript", "ABE UK Diploma"],
    description:
      "Transitioned to the web and earned an ABE UK Diploma in Web Development. Mastered the full frontend trio — semantic HTML, modern CSS, and JavaScript ES6+ — building responsive, accessible interfaces from the ground up.",
    side: "right",
    mockType: "browser",
  },
  {
    id: 5,
    step: "05",
    title: "PHP & Laravel",
    tags: ["PHP", "Laravel", "MySQL", "REST API", "Eloquent ORM"],
    description:
      "Moved into server-side development with PHP, then transitioned to elegant enterprise architecture using Laravel. Mastered MVC patterns, Eloquent ORM, RESTful API design, and complex database relationships for production-grade systems.",
    side: "left",
    mockType: "terminal",
  },
  {
    id: 6,
    step: "06",
    title: "Teaching Web Dev Fundamentals",
    tags: ["Teaching", "HTML & CSS", "JavaScript", "Mentoring"],
    description:
      "Became a teacher of web development fundamentals, guiding beginners through HTML, CSS, and JavaScript. Explaining the basics to others sharpened my own understanding and built the communication skills that make me a better engineer.",
    side: "right",
    mockType: "code",
  },
  {
    id: 7,
    step: "07",
    title: "ProHR — Production HR Platform",
    tags: ["ProHR", "Multi-tenant SaaS", "Laravel", "Production"],
    description:
      "Four months building ProHR in production — a multi-tenant HR management system for Myanmar businesses. Worked across approval workflows, geo-fencing, attendance rules, and notification systems, spanning a company-admin panel, mobile employee self-service, and a bilingual public site.",
    side: "left",
    mockType: "browser",
  },
  {
    id: 8,
    step: "08",
    title: "Solvora Retail — Inventory & POS SaaS",
    tags: ["Solvora Retail", "Multi-tenant SaaS", "Laravel", "React", "POS"],
    description:
      "Took the lessons from ProHR into my own product: Solvora Retail, a multi-tenant inventory and POS platform for small shops. Built with a Laravel API and React frontend, it covers role-based access, subscription plans, stock management, attendance, and a React Native mobile app.",
    side: "right",
    mockType: "browser",
  },
  {
    id: 9,
    step: "09",
    title: "DSA & System Design",
    tags: ["Data Structures", "Algorithms", "System Design"],
    description:
      "Currently sharpening problem-solving and architectural thinking. Studying Data Structures & Algorithms to crack complex problems efficiently, alongside System Design principles to architect scalable, distributed real-world applications.",
    side: "left",
    mockType: "graph",
    current: true,
  },
];

// ── MOCK VISUALS ──────────────────────────────────────────────────────────────
// Monochrome, built from the same tokens as the home page (--brass, --muted, --line).
const MockShell = ({ children }) => (
  <div
    className="w-full h-full relative overflow-hidden"
    style={{ background: "rgba(255,255,255,0.02)" }}
  >
    {children}
  </div>
);

const WindowDots = () => (
  <div className="flex gap-1.5">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="w-2 h-2 rounded-full"
        style={{ border: "1px solid var(--line)" }}
      />
    ))}
  </div>
);

const MockNetwork = () => {
  const nodes = [[50, 50], [20, 25], [80, 25], [20, 75], [80, 75], [50, 15], [50, 85]];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [3, 4], [0, 5], [0, 6]];
  return (
    <MockShell>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke="var(--line)" strokeWidth="0.5" vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)",
            width: i === 0 ? 10 : 6, height: i === 0 ? 10 : 6,
            background: i === 0 ? "var(--brass)" : "var(--muted)",
          }}
        />
      ))}
      <span className="absolute bottom-3 right-3 font-mono text-[10px]" style={{ color: "var(--muted)" }}>
        192.168.1.0/24
      </span>
    </MockShell>
  );
};

const MockTerminal = () => (
  <MockShell>
    <div className="p-4 font-mono text-xs flex flex-col gap-1" style={{ color: "var(--muted)" }}>
      <div className="mb-2"><WindowDots /></div>
      {[
        "$ ssh router@192.168.1.1",
        "Router> enable",
        "Router# conf t",
        "Router(config)# int fa0/0",
        "Router(config-if)# ip addr 10.0.0.1 255.255.255.0",
      ].map((line, i) => (
        <div key={i} className="truncate">{line}</div>
      ))}
      <div className="flex items-center gap-1">
        <span style={{ color: "var(--brass)" }}>Router(config-if)#</span>
        <span className="w-2 h-3 animate-pulse" style={{ background: "var(--brass)" }} />
      </div>
    </div>
  </MockShell>
);

const MockCode = () => (
  <MockShell>
    <div className="p-4 font-mono text-[11px] flex flex-col gap-1" style={{ color: "var(--muted)" }}>
      <div className="mb-2"><WindowDots /></div>
      <div><span style={{ color: "var(--brass)" }}>public class</span> Animal {"{"}</div>
      <div className="pl-4"><span style={{ color: "var(--brass)" }}>private</span> String name;</div>
      <div className="pl-4" style={{ opacity: 0.6 }}>// Constructor</div>
      <div className="pl-4"><span style={{ color: "var(--brass)" }}>public</span> Animal(String name) {"{"}</div>
      <div className="pl-8">this.name = name;</div>
      <div className="pl-4">{"}"}</div>
      <div className="pl-4"><span style={{ color: "var(--brass)" }}>public void</span> speak() {"{ }"}</div>
      <div>{"}"}</div>
    </div>
  </MockShell>
);

const MockBrowser = () => (
  <MockShell>
    <div
      className="flex items-center gap-2 px-3 py-2"
      style={{ borderBottom: "1px solid var(--line)" }}
    >
      <WindowDots />
      <div
        className="flex-1 h-5 rounded mx-2 flex items-center px-2"
        style={{ border: "1px solid var(--line)" }}
      >
        <span className="font-mono text-[9px]" style={{ color: "var(--muted)" }}>
          https://app.example.com
        </span>
      </div>
    </div>
    <div className="p-3 flex flex-col gap-2">
      <div className="h-5 w-3/4 rounded" style={{ background: "var(--brass)", opacity: 0.35 }} />
      <div className="h-2.5 w-full rounded" style={{ background: "var(--line)" }} />
      <div className="h-2.5 w-5/6 rounded" style={{ background: "var(--line)" }} />
      <div className="grid grid-cols-3 gap-1.5 mt-1">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 rounded" style={{ border: "1px solid var(--line)" }} />
        ))}
      </div>
    </div>
  </MockShell>
);

const MockGraph = () => {
  const nodes = [[50, 50], [25, 30], [75, 30], [15, 60], [85, 60], [40, 75], [60, 75], [50, 15]];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 3], [2, 4]];
  return (
    <MockShell>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke="var(--line)" strokeWidth="0.5" vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)",
            width: i === 0 ? 10 : 6, height: i === 0 ? 10 : 6,
            background: i === 0 ? "var(--brass)" : "var(--muted)",
          }}
        />
      ))}
      <span className="absolute bottom-3 right-3 font-mono text-[10px]" style={{ color: "var(--muted)" }}>
        O(log n)
      </span>
    </MockShell>
  );
};

const mockMap = {
  network: <MockNetwork />,
  terminal: <MockTerminal />,
  code: <MockCode />,
  browser: <MockBrowser />,
  graph: <MockGraph />,
};

// ── TIMELINE ITEM ─────────────────────────────────────────────────────────────
const TimelineItem = ({ item }) => {
  const isLeft = item.side === "left";

  return (
    <div className="timeline-item grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] gap-0 items-start">
      {/* TEXT SIDE */}
      <div
        className={`flex flex-col gap-3 pb-8 md:pb-0 ${
          isLeft
            ? "md:pr-10 md:text-right md:items-end"
            : "md:order-3 md:pl-10 md:text-left md:items-start"
        }`}
      >
        <p className="font-mono text-xs tracking-widest" style={{ color: "var(--muted)" }}>
          — Step {item.step}
        </p>

        <h3 className="text-xl md:text-2xl leading-snug" style={{ color: "var(--ink)" }}>
          {item.title}
          {item.current && (
            <span
              className="ml-3 inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded-md align-middle"
              style={{ border: "1px solid var(--line)", color: "var(--brass)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "var(--brass)" }}
              />
              now
            </span>
          )}
        </h3>

        <p
          className="text-sm md:text-base leading-relaxed max-w-md"
          style={{ color: "var(--muted)" }}
        >
          {item.description}
        </p>

        <div className={`flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : "justify-start"}`}>
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-2 py-0.5 rounded-md"
              style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Mock visual — mobile only */}
        <div
          className="block md:hidden w-full h-40 rounded-xl overflow-hidden mt-2"
          style={{ border: "1px solid var(--line)" }}
        >
          {mockMap[item.mockType]}
        </div>
      </div>

      {/* CENTER — dot + line */}
      <div className="hidden md:flex flex-col items-center order-2">
        <div
          className="w-3.5 h-3.5 rounded-full flex-shrink-0 z-10 mt-1.5"
          style={{
            background: item.current ? "var(--brass)" : "var(--bg)",
            border: "2px solid var(--brass)",
            boxShadow: item.current ? "0 0 0 4px rgba(255,255,255,0.04)" : "none",
          }}
        />
        <div
          className="flex-1 w-px min-h-16"
          style={{ background: "linear-gradient(to bottom, var(--line), transparent)" }}
        />
      </div>

      {/* VISUAL SIDE */}
      <div className={`hidden md:block ${isLeft ? "order-3 pl-10" : "order-1 pr-10"}`}>
        <div
          className="sheet w-full h-44 rounded-2xl overflow-hidden"
          style={{ border: "1px solid var(--line)" }}
        >
          {mockMap[item.mockType]}
        </div>
      </div>
    </div>
  );
};

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
const Journey = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Page-load: same pattern as the home page hero
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".journey-item-intro", {
          y: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
        });

      // Timeline items reveal as they enter the viewport
      gsap.utils.toArray(".timeline-item").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          y: 50,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen" style={{ color: "var(--ink)" }}>
      {/* ── INTRO ──────────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-16 pt-24 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <p className="journey-item-intro annotation flex items-center gap-2 w-fit">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#34d399" }}
            />
            [ Still learning — currently on DSA & system design ]
          </p>

          <p
            className="journey-item-intro font-mono text-xs tracking-widest"
            style={{ color: "var(--muted)" }}
          >
            — Ye Myint Swe
          </p>

          <h1
            className="journey-item-intro text-3xl md:text-5xl leading-tight md:leading-[1.15] tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            From cables and routers <br />
            to production software. <br />
            <span style={{ color: "var(--brass)" }}>This is how I got here.</span>
          </h1>

          <p
            className="journey-item-intro w-full md:w-[70%] text-sm md:text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            I started in system engineering and networking, moved into Java, then the web, and
            now build multi-tenant products with Laravel and React. Every step below is something
            I use when I build for clients.
          </p>
        </div>
      </section>

      {/* ── TIMELINE ───────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-16 pb-32">
        <div className="max-w-5xl mx-auto relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "var(--line)", opacity: 0.5 }}
          />

          <div className="flex flex-col gap-10 md:gap-16">
            {journey.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>

          <div className="flex flex-col items-center mt-8">
            <div
              className="w-3 h-3 rounded-full"
              style={{ border: "1px solid var(--line)" }}
            />
            <p className="font-mono text-xs mt-3" style={{ color: "var(--muted)" }}>
              The journey continues…
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journey;