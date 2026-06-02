// src/pages/HomePage.js
import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

const FEATURES = [
  { icon: '🛡️', title: '39 Government Schemes', desc: 'Complete database of DESW, KSB, DGR and all central veteran welfare schemes — verified June 2026.' },
  { icon: '⚡', title: 'Instant Eligibility Check', desc: 'Enter your service details and get matched against all schemes in under a second via our rules engine API.' },
  { icon: '📋', title: 'Complete Document Lists', desc: 'Every eligible scheme comes with the exact documents you need — no more guessing at the Zila Sainik Board.' },
  { icon: '🏛️', title: 'Official Sources', desc: 'Data sourced from DESW, PCDA Circular 677, KSB, SPARSH portal and all official MoD channels.' },
];

const CATEGORIES = [
  { name: 'Pension', icon: '🏦', color: '#e8f5e9', border: '#a5d6a7', text: '#2e7d32' },
  { name: 'Healthcare', icon: '🏥', color: '#e3f2fd', border: '#90caf9', text: '#1565c0' },
  { name: 'Education', icon: '🎓', color: '#f3e5f5', border: '#ce93d8', text: '#7b1fa2' },
  { name: 'Employment', icon: '💼', color: '#fff8e1', border: '#ffe082', text: '#f57f17' },
  { name: 'Housing', icon: '🏠', color: '#fce4ec', border: '#f48fb1', text: '#c62828' },
  { name: 'Financial', icon: '💰', color: '#e8eaf6', border: '#9fa8da', text: '#283593' },
];

export default function HomePage({ navigate }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.getStats().then(r => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-tag">🇮🇳 Ministry of Defence · Welfare Directorate</div>
          <h1>
            Know Every Benefit<br />
            You've <span>Earned</span>
          </h1>
          <p>
            India's most comprehensive eligibility checker for ex-servicemen welfare schemes.
            Enter your service profile — get your complete entitlements in seconds.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button className="btn btn-brass btn-lg" onClick={() => navigate('check')}>
              ⚡ Check My Eligibility
            </button>
            <button className="btn btn-ghost btn-lg" style={{ color: 'rgba(255,255,255,.8)', borderColor: 'rgba(255,255,255,.25)' }} onClick={() => navigate('schemes')}>
              Browse All Schemes
            </button>
          </div>
          <div className="hero-features">
            <div className="hero-feat"><span>✓</span> 39 Schemes Covered</div>
            <div className="hero-feat"><span>✓</span> OROP-3 Updated Jul 2024</div>
            <div className="hero-feat"><span>✓</span> KSB Grants Doubled Nov 2025</div>
            <div className="hero-feat"><span>✓</span> Free · No Registration</div>
          </div>
        </div>
      </section>

      <div className="container page-wrap" style={{ paddingTop: '3rem' }}>

        {/* Live stats */}
        {stats && (
          <section style={{ marginBottom: '3rem' }} className="fade-up">
            <div className="section-tag">Live statistics</div>
            <div className="grid-4">
              <div className="stat-card">
                <div className="stat-num">{stats.totalSchemes}</div>
                <div className="stat-label">Active Schemes</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{stats.totalChecks}</div>
                <div className="stat-label">Veterans Checked</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{stats.avgEligible || '—'}</div>
                <div className="stat-label">Avg. Eligible Schemes</div>
              </div>
              <div className="stat-card">
                <div className="stat-num" style={{ fontSize: '1.4rem' }}>
                  {stats.topCategory?.category || '—'}
                </div>
                <div className="stat-label">Most Claimed Category</div>
              </div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section style={{ marginBottom: '3rem' }} className="fade-up fade-up-1">
          <div className="section-tag">How it works</div>
          <h2 style={{ marginBottom: '1.5rem' }}>Three steps to your entitlements</h2>
          <div className="grid-3">
            {[
              { n: '01', t: 'Enter service details', d: 'Branch, rank, years of service, type of discharge, disability status and personal circumstances.' },
              { n: '02', t: 'Backend processes profile', d: 'Our API runs your profile through the official DESW eligibility matrix against all 39 active schemes.' },
              { n: '03', t: 'Receive your report', d: 'Instant list of eligible schemes, benefit amounts, and the exact documents needed to apply for each.' },
            ].map(s => (
              <div key={s.n} className="card card-pad">
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800,
                  color: 'var(--olive-pale)', marginBottom: '.75rem', lineHeight: 1
                }}>{s.n}</div>
                <h4 style={{ marginBottom: '.5rem' }}>{s.t}</h4>
                <p className="text-small text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scheme categories */}
        <section style={{ marginBottom: '3rem' }} className="fade-up fade-up-2">
          <div className="section-tag">Scheme categories</div>
          <h2 style={{ marginBottom: '1.5rem' }}>What's covered</h2>
          <div className="grid-3">
            {CATEGORIES.map(c => (
              <div
                key={c.name}
                className="card"
                style={{ padding: '1.25rem', cursor: 'pointer', borderColor: c.border }}
                onClick={() => navigate('schemes')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: c.color, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0
                  }}>{c.icon}</div>
                  <div>
                    <h4 style={{ color: c.text }}>{c.name}</h4>
                    <p className="text-tiny text-muted">View all {c.name.toLowerCase()} schemes →</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ marginBottom: '3rem' }} className="fade-up fade-up-3">
          <div className="section-tag">Features</div>
          <div className="grid-2">
            {FEATURES.map(f => (
              <div key={f.title} className="card card-pad" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>{f.icon}</span>
                <div>
                  <h4 style={{ marginBottom: '.4rem' }}>{f.title}</h4>
                  <p className="text-small text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="fade-up fade-up-4">
          <div className="card" style={{ background: 'var(--navy)', border: 'none', padding: '3rem', textAlign: 'center' }}>
            <h2 style={{ color: '#fff', marginBottom: '1rem' }}>
              Your service deserves full recognition
            </h2>
            <p style={{ color: 'rgba(255,255,255,.65)', marginBottom: '2rem', maxWidth: '480px', margin: '0 auto 2rem' }}>
              Many veterans miss out on lakhs in annual benefits simply because they're unaware.
              Check your eligibility in 2 minutes.
            </p>
            <button className="btn btn-brass btn-lg" onClick={() => navigate('check')}>
              ⚡ Start Eligibility Check
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
