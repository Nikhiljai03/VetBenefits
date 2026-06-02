// src/pages/StatsPage.js
import React, { useState, useEffect } from 'react';
import { api } from '../api/client';

const BRANCH_LABELS = { army: 'Army', navy: 'Navy', airforce: 'Air Force', coastguard: 'Coast Guard', ta: 'Territorial Army', ar: 'Assam Rifles', mns: 'MNS' };
const RANK_LABELS   = { officer: 'Officer', jco: 'JCO', or: 'Other Ranks', honorary: 'Honorary' };
const DC_LABELS     = { honorable: 'Honorable', medical: 'Medical Board', vrs: 'VRS', premature: 'Premature', compulsory: 'Compulsory', dismissal: 'Dismissal' };

export default function StatsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getStats()
      .then(r => setStats(r.data))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container page-wrap">
      <div className="fade-up" style={{ marginBottom: '2rem' }}>
        <div className="section-tag">Live analytics</div>
        <h2>System Statistics</h2>
        <p className="text-muted text-small" style={{ marginTop: '.5rem' }}>
          Real-time data from the eligibility check database
        </p>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem' }} />
          <p className="text-muted">Loading statistics…</p>
        </div>
      )}

      {error && (
        <div className="alert alert-warn" style={{ marginBottom: '1.5rem' }}>
          ⚠️ {error} — Make sure the backend is running.
        </div>
      )}

      {stats && (
        <>
          {/* Top-line stats */}
          <div className="grid-4 fade-up" style={{ marginBottom: '2rem' }}>
            {[
              { n: stats.totalChecks, l: 'Total Eligibility Checks', icon: '🔍' },
              { n: stats.totalSchemes, l: 'Active Schemes in DB', icon: '📋' },
              { n: stats.avgEligible ?? '—', l: 'Avg. Schemes Per Veteran', icon: '⚡' },
              { n: stats.topCategory?.category ?? '—', l: 'Most Matched Category', icon: '🏆' },
            ].map(s => (
              <div key={s.l} className="stat-card fade-up">
                <div style={{ fontSize: '1.6rem', marginBottom: '.5rem' }}>{s.icon}</div>
                <div className="stat-num" style={{ fontSize: typeof s.n === 'string' && s.n.length > 6 ? '1.2rem' : '2rem' }}>{s.n}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Recent checks table */}
          {stats.recentChecks && stats.recentChecks.length > 0 && (
            <div className="card fade-up fade-up-1" style={{ marginBottom: '2rem' }}>
              <div className="card-header">
                <h3>Recent Eligibility Checks</h3>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
                      {['Branch', 'Rank', 'Discharge', 'Submitted'].map(h => (
                        <th key={h} style={{
                          padding: '10px 16px', textAlign: 'left',
                          fontFamily: 'var(--font-display)', fontSize: '.72rem',
                          fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
                          color: 'var(--slate)'
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentChecks.map((r, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 16px', fontSize: '.9rem' }}>
                          {BRANCH_LABELS[r.branch] || r.branch || '—'}
                        </td>
                        <td style={{ padding: '10px 16px', fontSize: '.9rem' }}>
                          {RANK_LABELS[r.rank_category] || r.rank_category || '—'}
                        </td>
                        <td style={{ padding: '10px 16px', fontSize: '.9rem' }}>
                          {DC_LABELS[r.discharge_type] || r.discharge_type || '—'}
                        </td>
                        <td style={{ padding: '10px 16px', fontSize: '.85rem', color: 'var(--slate)', fontFamily: 'var(--font-mono)' }}>
                          {new Date(r.submitted_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* No data yet */}
          {stats.totalChecks === 0 && (
            <div className="alert alert-info fade-up">
              ℹ️ No eligibility checks have been run yet. Be the first — <a href="#check" onClick={e => { e.preventDefault(); }} style={{ color: 'var(--navy-mid)', fontWeight: 600 }}>run a check now</a>.
            </div>
          )}

          {/* API info */}
          <div className="card fade-up fade-up-2" style={{ marginTop: '1.5rem' }}>
            <div className="card-header"><h3>🔌 API Endpoints</h3></div>
            <div className="card-pad">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { method: 'GET',  path: '/api/health',          desc: 'Health check & scheme count' },
                  { method: 'GET',  path: '/api/schemes',         desc: 'List all active schemes (+ ?category=Pension)' },
                  { method: 'GET',  path: '/api/schemes/:id',     desc: 'Single scheme with full document list' },
                  { method: 'POST', path: '/api/check',           desc: 'Submit veteran profile → returns eligible schemes' },
                  { method: 'GET',  path: '/api/results/:session',desc: 'Retrieve past results by session ID' },
                  { method: 'GET',  path: '/api/stats',           desc: 'System analytics and recent checks' },
                  { method: 'GET',  path: '/api/categories',      desc: 'List all scheme categories' },
                ].map(e => (
                  <div key={e.path} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '.72rem', fontWeight: 600,
                      padding: '2px 8px', borderRadius: 4, flexShrink: 0,
                      background: e.method === 'GET' ? '#e3f2fd' : '#e8f5e9',
                      color: e.method === 'GET' ? '#1565c0' : '#2e7d32',
                    }}>{e.method}</span>
                    <code style={{ fontSize: '.82rem', flex: '0 0 auto' }}>{e.path}</code>
                    <span className="text-muted text-small">{e.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
