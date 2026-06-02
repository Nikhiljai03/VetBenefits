// src/components/Navbar.js
import React from 'react';

export default function Navbar({ currentPage, navigate }) {
  const links = [
    { id: 'home',    label: 'Home' },
    { id: 'check',   label: 'Check Eligibility' },
    { id: 'schemes', label: 'All Schemes' },
    { id: 'stats',   label: 'Statistics' },
  ];

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-brand" onClick={() => navigate('home')}>
          <div className="brand-emblem">⚔️</div>
          <div>
            <span style={{ display: 'block' }}>VetBenefits India</span>
            <span className="brand-sub">Ministry of Defence — Welfare Portal</span>
          </div>
        </div>
        <div className="navbar-nav">
          {links.map(l => (
            <button
              key={l.id}
              className={`nav-link${currentPage === l.id ? ' active' : ''}`}
              onClick={() => navigate(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
