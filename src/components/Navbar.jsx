import React, { useState } from 'react';
import { useTheme } from '../context/AppThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-body-tertiary border-bottom shadow-sm py-2">
      <div className="container">
        <a className="navbar-brand fw-bold text-gradient fs-4" href="#home">
          My<span className="text-primary">.Portfolio</span>
        </a>
        
        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.label}>
                <a
                  className="nav-link px-3 fw-medium"
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            
            <li className="nav-item ps-lg-3 mt-2 mt-lg-0">
              <button
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                onClick={toggleTheme}
                title="Toggle Dark/Light Mode"
                style={{ width: '40px', height: '40px', borderRadius: '50%' }}
              >
                {theme === 'light' ? (
                  <i className="bi bi-moon-stars-fill"></i>
                ) : (
                  <i className="bi bi-sun-fill text-warning"></i>
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
