'use client';

import { useState } from 'react';

const NAV_ITEMS = [
  ['Home', '/#top'],
  ['About', '/about/'],
  ['Services', '/services/'],
  ['Contact', '/#contact'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <a className="logo" href="/#top" onClick={closeMenu}>
          <span className="logo-mark">LS</span>
          <span>LAW SEO SERVICE</span>
        </a>
        <nav aria-label="Primary navigation" className="navlinks">
          {NAV_ITEMS.map(([label, href]) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary" href="/#contact">
          Request Quote
        </a>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="menu"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
        <nav
          aria-label="Mobile navigation"
          className={`mobile${menuOpen ? ' open' : ''}`}
          id="mobile-navigation"
        >
          {NAV_ITEMS.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a href="/#contact" onClick={closeMenu}>
            Request Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
