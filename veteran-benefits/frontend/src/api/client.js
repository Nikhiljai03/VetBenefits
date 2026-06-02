// src/api/client.js — All API calls to the backend
const BASE = 'http://localhost:3001/api';

async function request(path, options = {}) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.error || `HTTP ${res.status}`);
    return json;
  } catch(e) {
    if (e.message.includes('fetch') || e.message.includes('Failed')) {
      throw new Error('Cannot reach backend. Make sure "npm start" is running in the backend folder on port 3001.');
    }
    throw e;
  }
}

export const api = {
  health:           ()           => request('/health'),
  getSchemes:       (category)  => request(`/schemes${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  getScheme:        (id)        => request(`/schemes/${id}`),
  checkEligibility: (profile)   => request('/check', { method: 'POST', body: JSON.stringify(profile) }),
  getResults:       (sessionId) => request(`/results/${sessionId}`),
  getStats:         ()          => request('/stats'),
  getCategories:    ()          => request('/categories'),
};
