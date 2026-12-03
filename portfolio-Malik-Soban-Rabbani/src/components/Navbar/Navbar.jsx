import { useEffect, useState } from 'react';
import Button from '../UI/Button';

function Navbar({
  brandPrefix,
  brandSuffix,
  brandCursor,
  links,
  ctaLabel,
  ctaHref,
  darkMode,
  onToggleDarkMode,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(links[0]?.href || '');

  // Scrollspy: highlight whichever section is currently in view.
  useEffect(() => {
    const sectionIds = links.map((link) => link.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  const closeMenu = () => setMenuOpen(false);

  const DarkModeToggle = ({ className = '' }) => (
    <button
      type="button"
      onClick={onToggleDarkMode}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/10 text-slate-300 hover:text-signal hover:border-signal/40 transition-colors ${className}`}
    >
      {darkMode ? (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );

  return (
    <header
      id="navbar"
      className="fixed top-0 inset-x-0 z-50 bg-ink/90 backdrop-blur border-b border-white/10 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="font-mono text-sm text-white tracking-tight">
            <span className="text-signal">{brandPrefix}</span>
            <span className="text-slate-400">{brandSuffix}</span>
            <span className="text-white">{brandCursor}</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link text-sm transition-colors ${
                  activeHref === link.href
                    ? 'active text-signal'
                    : 'text-slate-300 hover:text-signal'
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button href={ctaHref} variant="outline" className="ml-2 px-4 py-2">
              {ctaLabel}
            </Button>
            <DarkModeToggle />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <DarkModeToggle />
            <button
              id="menuBtn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="text-slate-200 p-2 -mr-2"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <nav
          id="mobileMenu"
          className={`md:hidden ${menuOpen ? 'flex' : 'hidden'} pb-6 flex-col gap-1`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`nav-link px-2 py-3 border-b border-white/5 ${
                activeHref === link.href ? 'active text-signal' : 'text-slate-200 hover:text-signal'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href={ctaHref} onClick={closeMenu} className="nav-link px-2 py-3 text-signal">
            {ctaLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
