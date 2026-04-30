import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { auth, signOutUser, onAuthChange } from '../services/firebase';
import type { User } from 'firebase/auth';
import './Navbar.css';

const Navbar: React.FC = React.memo(() => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const unsub = onAuthChange((u) => setUser(u));
    return () => { if (unsub) unsub(); };
  }, []);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    setUser(null);
    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home', icon: '🏠' },
    { to: '/wizard', label: 'Election Guide', icon: '🗳️' },
    { to: '/faq', label: 'FAQ', icon: '❓' },
    { to: '/checklist', label: 'Checklist', icon: '✅' },
  ];

  return (
    <header className="navbar" role="banner">
      <a className="skip-to-content" href="#main-content">
        Skip to main content
      </a>
      <nav className="navbar-inner container" role="navigation" aria-label="Main navigation">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">🗳️</span>
          <span className="brand-text">Election-AI</span>
        </Link>

        <button
          className="navbar-toggle btn-icon"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}>
            <span></span><span></span><span></span>
          </span>
        </button>

        <div
          id="navbar-menu"
          className={`navbar-menu ${menuOpen ? 'open' : ''}`}
          role="menubar"
        >
          {navLinks.map(({ to, label, icon }) => (
            <Link
              key={to}
              to={to}
              className={`navbar-link ${location.pathname === to ? 'active' : ''}`}
              role="menuitem"
              aria-current={location.pathname === to ? 'page' : undefined}
              onClick={closeMenu}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </Link>
          ))}

          <div className="navbar-auth">
            {user ? (
              <div className="user-info">
                <span className="user-name">{user.displayName || 'Guest'}</span>
                <button className="btn btn-ghost" onClick={handleSignOut}>
                  Sign Out
                </button>
              </div>
            ) : (
              <Link to="/" className="btn btn-primary btn-sm" onClick={closeMenu}>
                Get Started
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
