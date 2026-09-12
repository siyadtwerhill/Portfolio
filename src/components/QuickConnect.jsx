// src/components/QuickConnect.jsx
// A persistent floating button (bottom-right, every page) that expands into
// direct contact channels. The point is to remove the extra step of
// navigating back to /contact when someone reading Projects or Journey
// decides mid-browse that they want to reach out.
//
// Replace the placeholders below with your real numbers/usernames:
//   - WHATSAPP_NUMBER: international format, digits only, no "+" or spaces
//   - MESSENGER_USERNAME: your m.me username
import React, { useState } from "react";
import { gsap } from "gsap";

const WHATSAPP_NUMBER = "959799442744"; // from your Contact page — update if wrong
const MESSENGER_USERNAME = "your-messenger-username"; // TODO: replace
const EMAIL = "yemyintswe944@gmail.com";

const PREFILLED_MESSAGE = encodeURIComponent(
  "Hi! I found your portfolio and I'd like to talk about a project."
);

const CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${PREFILLED_MESSAGE}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.6 6.32A7.85 7.85 0 0012.05 4a7.94 7.94 0 00-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 003.85 1h.01a7.94 7.94 0 007.94-7.94 7.9 7.9 0 00-2.4-5.64zm-5.55 12.2h-.01a6.6 6.6 0 01-3.36-.92l-.24-.14-2.5.65.67-2.44-.16-.25a6.6 6.6 0 01-1.01-3.5 6.6 6.6 0 0111.27-4.67 6.56 6.56 0 011.94 4.68 6.6 6.6 0 01-6.6 6.59zm3.62-4.94c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.44.1-.13.2-.5.64-.62.77-.11.13-.23.14-.42.05-.2-.1-.83-.3-1.58-.97-.58-.52-.98-1.16-1.09-1.36-.11-.2-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.11.13-.2.2-.32.06-.13.03-.24-.02-.34-.05-.1-.44-1.05-.6-1.44-.16-.38-.32-.33-.44-.33h-.38c-.13 0-.34.05-.52.24-.18.2-.68.66-.68 1.6s.7 1.86.8 1.99c.1.13 1.37 2.1 3.33 2.94.46.2.83.32 1.11.41.47.15.9.13 1.24.08.38-.06 1.17-.48 1.33-.94.16-.46.16-.86.11-.94-.05-.08-.18-.13-.38-.23z" />
      </svg>
    ),
  },
  {
    id: "messenger",
    label: "Messenger",
    href: `https://m.me/${MESSENGER_USERNAME}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.15 2 11.28c0 2.9 1.44 5.5 3.7 7.2V22l3.38-1.86c.9.25 1.87.38 2.92.38 5.52 0 10-4.15 10-9.24C22 6.15 17.52 2 12 2zm.99 12.45l-2.54-2.71-4.96 2.71 5.46-5.79 2.6 2.71 4.9-2.71-5.46 5.79z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
];

const QuickConnect = () => {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    if (!open) {
      requestAnimationFrame(() => {
        gsap.from(".qc-item", {
          y: 10,
          opacity: 0,
          duration: 0.3,
          stagger: 0.06,
          ease: "power2.out",
        });
      });
    }
    setOpen((o) => !o);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[105] flex flex-col items-end gap-3">
      {open && (
        <div className="flex flex-col gap-2 items-end">
          {CHANNELS.map((c) => (
            <a
              key={c.id}
              href={c.href}
              target={c.id === "email" ? undefined : "_blank"}
              rel="noreferrer"
              className="qc-item flex items-center gap-2.5 pl-4 pr-3 py-2.5 rounded-xl text-sm"
              style={{
                background: "rgba(18,24,31,0.95)",
                border: "1px solid var(--line)",
                color: "var(--ink)",
              }}
            >
              {c.label}
              <span style={{ color: "var(--blueprint)" }}>{c.icon}</span>
            </a>
          ))}
        </div>
      )}

      <button
        onClick={toggle}
        aria-label={open ? "Close contact options" : "Open contact options"}
        className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-200"
        style={{
          background: "var(--brass)",
          color: "var(--bg)",
          boxShadow: "0 8px 24px rgba(201,160,90,0.35)",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  );
};

export default QuickConnect;