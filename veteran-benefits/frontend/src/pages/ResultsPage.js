// src/pages/ResultsPage.js
import React, { useState } from 'react';
import SchemeCard from '../components/SchemeCard';

const CAT_COLORS = {
  'Pension': '#2e7d32', 'Healthcare': '#1565c0', 'Education': '#7b1fa2',
  'Employment': '#f57f17', 'Housing': '#c62828', 'Financial': '#283593',
  'Concessions': '#558b2f', 'Taxation': '#e65100', 'Administration': '#37474f', 'Welfare': '#880e4f',
};

const RANK_LABELS = { officer: 'Commissioned Officer', jco: 'JCO', or: 'Other Ranks / PBOR', honorary: 'Honorary Officer' };
const BRANCH_LABELS = { army: 'Indian Army', navy: 'Indian Navy', airforce: 'Indian Air Force', coastguard: 'Coast Guard', ta: 'Territorial Army', ar: 'Assam Rifles', mns: 'MNS' };
const DISCHARGE_LABELS = { honorable: 'Honorable Retirement', medical: 'Medical Board', vrs: 'Voluntary Retirement', premature: 'Premature Retirement', compulsory: 'Compulsory Retirement', dismissal: 'Dismissal' };

export default function ResultsPage({ navigate, results, profile }) {
  const [activeFilter, setActiveFilter] = useState('All');

  if (!results) {
    return (
      <div className="container page-wrap" style={{ textAlign: 'center', paddingTop: '8rem' }}>
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No results yet</h3>
          <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Run an eligibility check first to see your results.</p>
          <button className="btn btn-primary" onClick={() => navigate('check')}>Start Check</button>
        </div>
      </div>
    );
  }

  const schemes = results.data || [];
  const summary = results.summary || {};
  const byCategory = summary.byCategory || {};
  const categories = ['All', ...Object.keys(byCategory)];

  const filtered = activeFilter === 'All'
    ? schemes
    : schemes.filter(s => s.category === activeFilter);

  const totalMonthly = schemes.filter(s =>
    s.category === 'Pension' && s.amount_info
  ).length;

  return (
    <div className="container page-wrap">

      {/* Results header */}
      <div className="fade-up" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="section-tag">✅ Eligibility Report</div>
            <h2>You qualify for {summary.total} schemes</h2>
            <p className="text-muted text-small" style={{ marginTop: '.5rem' }}>
              Session: <code>{results.sessionId?.slice(0, 8)}…</code> · Processed {new Date().toLocaleDateString('en-IN')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>🖨️ Print Report</button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('check')}>↩ New Check</button>
          </div>
        </div>
      </div>

      {/* Profile summary card */}
      <div className="card fade-up" style={{ marginBottom: '1.5rem', background: 'var(--navy)', border: 'none' }}>
        <div className="card-pad" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="text-tiny" style={{ color: 'var(--olive-pale)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Your Profile</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                BRANCH_LABELS[profile?.branch],
                RANK_LABELS[profile?.rankCat],
                DISCHARGE_LABELS[profile?.discharge],
                profile?.serviceYears ? `${profile.serviceYears} yrs svc` : null,
                profile?.disabilityStatus !== 'none' ? `${profile.disabilityStatus} disability` : null,
              ].filter(Boolean).map(t => (
                <span key={t} style={{
                  background: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.85)',
                  borderRadius: 6, padding: '3px 10px', fontSize: '.78rem',
                  fontFamily: 'var(--font-display)', fontWeight: 600
                }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--brass-light)', lineHeight: 1 }}>{summary.total}</div>
              <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.55)', marginTop: 4 }}>Total Schemes</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: '#81c784', lineHeight: 1 }}>{byCategory['Pension'] || 0}</div>
              <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.55)', marginTop: 4 }}>Pension Types</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: '#90caf9', lineHeight: 1 }}>{Object.keys(byCategory).length}</div>
              <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.55)', marginTop: 4 }}>Categories</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div className="fade-up" style={{ marginBottom: '1.5rem' }}>
        <div className="grid-4">
          {Object.entries(byCategory).map(([cat, count]) => (
            <div
              key={cat}
              className="card"
              style={{
                padding: '.875rem', cursor: 'pointer', borderLeft: `4px solid ${CAT_COLORS[cat] || '#999'}`,
                background: activeFilter === cat ? 'var(--olive-muted)' : 'var(--surface)'
              }}
              onClick={() => setActiveFilter(cat)}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: CAT_COLORS[cat], lineHeight: 1 }}>{count}</div>
              <div style={{ fontSize: '.75rem', color: 'var(--slate)', marginTop: 3 }}>{cat}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter pills */}
      <div className="filter-row fade-up">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-pill${activeFilter === cat ? ' active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat} {cat !== 'All' && byCategory[cat] ? `(${byCategory[cat]})` : cat === 'All' ? `(${summary.total})` : ''}
          </button>
        ))}
      </div>

      {/* Schemes list */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <p>No schemes in this category.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map((scheme, i) => (
            <SchemeCard key={scheme.id} scheme={scheme} index={i} />
          ))}
        </div>
      )}

      {/* Bottom notice */}
      <div className="alert alert-info" style={{ marginTop: '2rem' }}>
        <span>ℹ️</span>
        <div>
          <strong>Official disclaimer:</strong> This report is for guidance only. Final eligibility is determined by the relevant sanctioning authority (PCDA Allahabad, KSB, Record Office, DGR). Please contact your nearest Zila Sainik Board (ZSB) for application assistance. Data sourced from DESW, MoD circulars, and KSB notifications verified June 2026.
        </div>
      </div>
    </div>
  );
}
