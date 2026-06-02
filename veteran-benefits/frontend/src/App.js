// src/App.js
import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import CheckerPage from './pages/CheckerPage';
import ResultsPage from './pages/ResultsPage';
import SchemesPage from './pages/SchemesPage';
import StatsPage from './pages/StatsPage';
import Navbar from './components/Navbar';
import './index.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [results, setResults] = useState(null);
  const [profile, setProfile] = useState(null);

  const navigate = (p, data = {}) => {
    setPage(p);
    if (data.results) setResults(data.results);
    if (data.profile) setProfile(data.profile);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar currentPage={page} navigate={navigate} />
      {page === 'home'    && <HomePage    navigate={navigate} />}
      {page === 'check'   && <CheckerPage navigate={navigate} />}
      {page === 'results' && <ResultsPage navigate={navigate} results={results} profile={profile} />}
      {page === 'schemes' && <SchemesPage navigate={navigate} />}
      {page === 'stats'   && <StatsPage   navigate={navigate} />}
    </div>
  );
}
