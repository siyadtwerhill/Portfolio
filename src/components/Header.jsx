import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/journey', label: 'Journey' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `text-sm transition-colors duration-200 ${
    isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
  }`

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-4 left-4 right-4 z-[110] flex justify-center">
      <div
        className="w-full max-w-6xl flex items-center justify-between gap-4 px-4 md:px-6 py-3 rounded-2xl"
        style={{
          background: 'rgba(18,24,31,0.85)',
          backdropFilter: 'blur(10px)',
          border: '1px solid var(--line)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
        }}
      >
        {/* Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Logo size={20} />
          <h2 className="display text-base md:text-lg" style={{ color: 'var(--ink)', fontWeight: 500 }}>
            The Ethereal Architect
          </h2>
        </div>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass} end={to === '/'}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href="https://github.com/siyadtwerhill"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg text-sm transition-colors duration-200"
            style={{ border: '1px solid var(--line)', color: 'var(--ink)' }}
          >
            GitHub
          </a>
          <NavLink
            to="/contact"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-opacity duration-200 hover:opacity-90"
            style={{ background: 'var(--brass)', color: 'var(--bg)' }}
          >
            Start a Project
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden flex items-center justify-center w-8 h-8 shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {open ? (
              <>
                <line x1="2" y1="2" x2="16" y2="16" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="2" x2="2" y2="16" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="1" y1="4" x2="17" y2="4" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="1" y1="9" x2="17" y2="9" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="1" y1="14" x2="17" y2="14" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu — its own floating panel beneath the bar */}
      <div
        className={`md:hidden absolute top-full mt-2 left-0 right-0 rounded-2xl transition-all duration-300
        ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0 pointer-events-none'}`}
        style={{
          background: 'rgba(18,24,31,0.95)',
          border: '1px solid var(--line)',
        }}
      >
        <ul className="flex flex-col items-center gap-5 py-7">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            </li>
          ))}
          <li className="flex flex-col gap-3 w-40 pt-2">
            <a
              href="https://github.com/siyadtwerhill"
              target="_blank"
              rel="noreferrer"
              className="text-center px-4 py-2 rounded-lg text-sm"
              style={{ border: '1px solid var(--line)', color: 'var(--ink)' }}
            >
              GitHub
            </a>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="text-center px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: 'var(--brass)', color: 'var(--bg)' }}
            >
              Start a Project
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header