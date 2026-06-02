// src/pages/SchemesPage.js
import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import SchemeCard from '../components/SchemeCard';

export default function SchemesPage({ navigate }) {
  const [schemes, setSchemes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getSchemes(), api.getCategories()])
      .then(([s, c]) => {
        setSchemes(s.data);
        setCategories(['All', ...c.data]);
      })
      .catch(e => setError('Could not load schemes: ' + e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = schemes.filter(s => {
    const matchCat = activeFilter === 'All' || s.category === activeFilter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.id.includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="container page-wrap">
      <div className="fade-up" style={{ marginBottom: '2rem' }}>
        <div className="section-tag">Complete database</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2>All Government Schemes</h2>
            <p className="text-muted text-small" style={{ marginTop: '.5rem' }}>
              {schemes.length} active schemes · DESW, KSB, DGR · Updated June 2026
            </p>
          </div>
          <button className="btn btn-brass" onClick={() => navigate('check')}>
            ⚡ Check My Eligibility
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="fade-up" style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search schemes by name, category, or keyword…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 480, fontSize: '1rem' }}
        />
      </div>

      {/* Filter pills */}
      <div className="filter-row fade-up">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-pill${activeFilter === cat ? ' active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem' }} />
          <p className="text-muted">Loading scheme database…</p>
        </div>
      )}

      {error && (
        <div className="alert alert-warn" style={{ marginBottom: '1.5rem' }}>
          ⚠️ {error}
          <br /><small>Make sure the backend API is running: <code>cd backend && npm start</code></small>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-muted text-small" style={{ marginBottom: '1rem' }}>
            Showing {filtered.length} of {schemes.length} schemes
            {search && ` matching "${search}"`}
          </p>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No matches</h3>
              <p className="text-muted">Try a different search term or category.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filtered.map((scheme, i) => (
                <SchemeCard key={scheme.id} scheme={scheme} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
