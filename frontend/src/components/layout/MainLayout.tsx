import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Logo, LogoLink } from '../brand/Logo';

const links = [
  ['/', 'Home'],
  ['/how-it-works', 'How It Works'],
  ['/pricing', 'Pricing'],
  ['/dashboard', 'Dashboard'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
] as const;

export function MainLayout() {
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <LogoLink to="/" size="sm" variant="on-primary" onClick={() => setNavOpen(false)} />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="main-nav"
            onClick={() => setNavOpen((open) => !open)}
          >
            ☰
          </button>
          <nav
            id="main-nav"
            className={`nav${navOpen ? ' nav--open' : ''}`}
            aria-label="Main navigation"
          >
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className="nav-link"
                onClick={() => setNavOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <NavLink to="/login" className="nav-link" onClick={() => setNavOpen(false)}>
              Sign in
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={isDashboard ? undefined : 'app-main'}>
        {isDashboard ? <Outlet /> : (
          <div className="container">
            <Outlet />
          </div>
        )}
      </main>
      {!isDashboard ? (
        <footer className="app-footer">
          <div className="container">
            <div className="footer-brand">
              <Logo size="xs" variant="on-dark" />
              <span>© {new Date().getFullYear()} BusiBot</span>
            </div>
            <nav aria-label="Footer">
              <NavLink to="/contact">Contact</NavLink>
            </nav>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
