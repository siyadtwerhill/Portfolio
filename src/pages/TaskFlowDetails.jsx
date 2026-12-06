import React from "react";
import {
  useDetailAnimations,
  DetailHero,
  StatsRow,
  Section,
  SectionLabel,
  Panel,
  RoleCards,
  FeatureList,
  StackTable,
  DetailFooter,
  featureIconProps,
} from "../components/ProjectDetailKit";

const repoButtons = [
  { label: "Source code", href: "https://github.com/siyadtwerhill/Learning_Hub" },
];

// ── DATA ──────────────────────────────────────────────────────────────────────
const stats = [
  { value: "3", label: "User roles" },
  { value: "30+", label: "REST endpoints" },
  { value: "Live", label: "WebSockets" },
  { value: "React 18", label: "UI layer" },
];

const roles = [
  { who: "Teacher", text: "Creates virtual classrooms, assigns tasks with priorities and due dates, and watches student progress update live on the dashboard." },
  { who: "Student", text: "Joins a room with a code, completes daily assignments, builds streaks, and earns leaderboard points. Independent learners can also track their own tasks." },
  { who: "Admin", text: "Has a dedicated dashboard and protected routes for managing the platform." },
];

const features = [
  {
    icon: (
      <svg {...featureIconProps}>
        <circle cx="9" cy="7" r="4" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
      </svg>
    ),
    title: "Three-Role Architecture",
    desc: "Distinct dashboards for teacher, student/independent, and admin. Each role has its own protected routes and UI.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "JWT Auth with Silent Refresh",
    desc: "Access and refresh tokens with bcrypt-hashed passwords. An Axios interceptor refreshes tokens automatically, so users are never logged out mid-session.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Real-Time WebSockets",
    desc: "A persistent ws:// connection per user delivers live events (task completions, join requests, streak milestones) without polling.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
    title: "Gamification",
    desc: "Daily streak tracking with milestone notifications at 3, 7, 14, 30, 60, and 100 days, plus leaderboard points for completed tasks and streak bonuses.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: "Async FastAPI Backend",
    desc: "Fully async SQLAlchemy 2.0 with asyncpg on PostgreSQL, so HTTP requests and WebSocket connections share the event loop without blocking. The schema is created on startup.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Decoupled Architecture",
    desc: "Frontend and backend are fully independent. The REST API (30+ endpoints, documented via Swagger UI at /docs) is the only contract between them.",
  },
];

const stack = [
  ["UI", "React 18", "Component SPA"],
  ["Build", "Vite", "Dev server + bundling"],
  ["Routing", "RR v6", "Client navigation"],
  ["Style", "Tailwind v3", "Utility CSS"],
  ["Forms", "Hook Form", "Forms + toasts"],
  ["HTTP", "Axios", "API client + refresh"],
  ["API", "FastAPI", "Async REST framework"],
  ["Auth", "JWT", "Access + refresh tokens"],
  ["ORM", "SQLAlchemy 2.0", "Async DB access"],
  ["DB", "PostgreSQL 16", "Docker, asyncpg"],
  ["Real-time", "WebSockets", "Live events"],
];

// ── PAGE ──────────────────────────────────────────────────────────────────────
const TaskFlowDetail = () => {
  const rootRef = useDetailAnimations();

  return (
    <div ref={rootRef} className="min-h-screen" style={{ color: "var(--ink)" }}>
      <DetailHero
        status="Full-stack — real-time"
        titleLead="A classroom task board"
        titleAccent="that updates live for every student."
        description="A full-stack task management platform for teachers, students, and independent learners. Teachers create virtual classrooms, assign tasks with priorities and due dates, and monitor progress in real time. Students join rooms with a code, build daily streaks, and compete on leaderboards, with everything updating live over WebSockets."
        tags={["React", "Vite", "Tailwind", "Axios", "FastAPI", "Python", "PostgreSQL", "JWT", "WebSockets"]}
        buttons={repoButtons}
      />

      <StatsRow stats={stats} />

      <Section>
        <SectionLabel>How it works</SectionLabel>
        <RoleCards roles={roles} />
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Panel>
            <SectionLabel>Key features</SectionLabel>
            <FeatureList items={features} />
          </Panel>
          <Panel className="self-start">
            <SectionLabel>Tech stack</SectionLabel>
            <StackTable rows={stack} />
          </Panel>
        </div>
      </Section>

      <DetailFooter buttons={repoButtons} />
    </div>
  );
};

export default TaskFlowDetail;