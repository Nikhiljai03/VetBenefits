// src/components/SchemeCard.js
import React, { useState } from 'react';

const CAT_CLASS = {
  'Pension': 'pension', 'Healthcare': 'healthcare', 'Education': 'education',
  'Employment': 'employment', 'Housing': 'housing', 'Financial': 'financial',
  'Concessions': 'concessions', 'Taxation': 'taxation',
  'Administration': 'administration', 'Welfare': 'welfare',
};

const BADGE_CLASS = {
  'Pension': 'badge-pension', 'Healthcare': 'badge-healthcare',
  'Education': 'badge-education', 'Employment': 'badge-employment',
  'Housing': 'badge-housing', 'Financial': 'badge-financial',
  'Concessions': 'badge-concessions', 'Taxation': 'badge-taxation',
  'Administration': 'badge-administration', 'Welfare': 'badge-welfare',
};

export default function SchemeCard({ scheme, index = 0 }) {
  const [docsOpen, setDocsOpen] = useState(false);
  const catClass = CAT_CLASS[scheme.category] || '';

  return (
    <div
      className={`scheme-card ${catClass} fade-up`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      {/* Header row */}
      <div className="flex justify-between items-center gap-2" style={{ marginBottom: '.75rem' }}>
        <div>
          <span
            className="text-mono text-tiny text-muted"
            style={{ letterSpacing: '.06em', marginBottom: '2px', display: 'block' }}
          >
            Scheme {scheme.id}
          </span>
          <h4 style={{ fontSize: '1rem', lineHeight: 1.3 }}>{scheme.name}</h4>
        </div>
        <span className={`badge ${BADGE_CLASS[scheme.category] || ''}`}>
          {scheme.category}
        </span>
      </div>

      {/* Description */}
      <p className="text-small text-muted" style={{ lineHeight: 1.65 }}>
        {scheme.description}
      </p>

      {/* Amount pill */}
      {scheme.amount_info && (
        <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {Object.entries(scheme.amount_info).map(([k, v]) => (
            <span key={k} className="amount-pill">
              💰 {k !== 'all' && <span style={{ opacity: .7 }}>{k}:</span>} {v}
            </span>
          ))}
        </div>
      )}

      {/* Authority */}
      {scheme.authority && (
        <p className="text-tiny text-muted" style={{ marginTop: '8px' }}>
          Authority: <strong>{scheme.authority}</strong>
        </p>
      )}

      {/* Documents toggle */}
      {scheme.documents && scheme.documents.length > 0 && (
        <>
          <button className="docs-toggle" onClick={() => setDocsOpen(!docsOpen)}>
            <span>{docsOpen ? '▲' : '▼'}</span>
            Required documents ({scheme.documents.length})
          </button>
          {docsOpen && (
            <ul className="docs-list">
              {scheme.documents.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* Application link */}
      {scheme.application_url && (
        <div style={{ marginTop: '10px' }}>
          <a
            href={scheme.application_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            style={{ fontSize: '.75rem' }}
          >
            Apply Online ↗
          </a>
        </div>
      )}
    </div>
  );
}
