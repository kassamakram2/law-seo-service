'use client';

import { useState } from 'react';


const SERVICE_PAGES = [
  ['Divorce Law', '/divorce-law-seo-services/'],
  ['Family Law', '/family-law-seo-services/'],
  ['Personal Injury Law', '/personal-injury-law-seo-services/'],
  ['Real Estate Law', '/real-estate-law-seo-services/'],
];

const NAV_ITEMS = [
  ['Home', '/#top'],
  ['About', '/about/'],
  ['Services', '/services/', SERVICE_PAGES],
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
          {NAV_ITEMS.map(([label, href, children]) =>
            children ? (
              <div className="nav-service" key={label}>
                <a href={href}>
                  {label} <span aria-hidden="true"></span>
                </a>
                <div aria-label="Service pages" className="services-dropdown">
                  {children.map(([serviceLabel, serviceHref]) => (
                    <a href={serviceHref} key={serviceLabel}>
                      {serviceLabel}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a href={href} key={label}>
                {label}
              </a>
            ),
          )}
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
          {NAV_ITEMS.map(([label, href, children]) =>
            children ? (
              <div className="mobile-services" key={label}>
                <a href={href} onClick={closeMenu}>
                  {label}
                </a>
                <div className="mobile-service-links">
                  {children.map(([serviceLabel, serviceHref]) => (
                    <a
                      href={serviceHref}
                      key={serviceLabel}
                      onClick={closeMenu}
                    >
                      {serviceLabel}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a href={href} key={label} onClick={closeMenu}>
                {label}
              </a>
            ),
          )}
          <a href="/#contact" onClick={closeMenu}>
            Request Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
