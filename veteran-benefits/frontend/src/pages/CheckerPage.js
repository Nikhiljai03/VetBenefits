// src/pages/CheckerPage.js
import React, { useState } from 'react';
import { api } from '../api/client';

const STEPS = [
  { n: 1, label: 'Service' },
  { n: 2, label: 'Medical' },
  { n: 3, label: 'Personal' },
];

const INIT = {
  branch: '', rankCat: '', serviceYears: '', discharge: '',
  award: 'none', pensionStatus: '',
  disabilityStatus: 'none', disabilityPct: '0',
  isKia: false, isWw2: false, isTrainingDisabled: false, needsAttendant: false,
  ageRange: '', housingNeed: false, employmentSeeking: false,
  hasSpouse: false, hasChildren: false, hasDisabledChild: false, isWidow: false,
};

function Stepper({ step }) {
  return (
    <div className="stepper">
      {STEPS.map((s, i) => (
        <React.Fragment key={s.n}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className={`step-dot ${step === s.n ? 'active' : step > s.n ? 'done' : ''}`}>
              {step > s.n ? '✓' : s.n}
            </div>
            <span className={`step-label ${step === s.n ? 'active' : ''}`}>{s.label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`step-connector ${step > s.n ? 'done' : ''}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function Field({ label, children, required }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}{required && <span style={{ color: 'var(--red)', marginLeft: 3 }}>*</span>}</label>
      {children}
    </div>
  );
}

export default function CheckerPage({ navigate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INIT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const tog = (k) => setForm(f => ({ ...f, [k]: !f[k] }));

  const validateStep = () => {
    if (step === 1) {
      if (!form.branch)       return 'Please select Branch of Service';
      if (!form.rankCat)      return 'Please select Rank Category';
      if (!form.serviceYears) return 'Please select Years of Service';
      if (!form.discharge)    return 'Please select Discharge Type';
      if (!form.pensionStatus)return 'Please select Pension Status';
    }
    if (step === 3) {
      if (!form.ageRange) return 'Please select Age Range';
    }
    return '';
  };

  const next = () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    setStep(s => s + 1);
    window.scrollTo({ top: 0 });
  };

  const submit = async () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      console.log('[CheckerPage] Submitting profile:', form);
      const res = await api.checkEligibility(form);
      console.log('[CheckerPage] API response:', res);
      navigate('results', { results: res, profile: form });
    } catch (e) {
      console.error('[CheckerPage] API error:', e);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page-wrap">
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        {/* Page header */}
        <div style={{ marginBottom: '2rem' }} className="fade-up">
          <div className="section-tag">Step {step} of 3</div>
          <h2>Eligibility Check</h2>
          <p className="text-muted text-small" style={{ marginTop: '.5rem' }}>
            All fields marked <span style={{ color: 'var(--red)' }}>*</span> are required. Your data is stored securely and used only for eligibility matching.
          </p>
        </div>

        <Stepper step={step} />

        {/* Progress bar */}
        <div className="progress-bar" style={{ marginBottom: '2rem' }}>
          <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }} />
        </div>

        {/* Error banner */}
        {error && (
          <div className="alert alert-warn" style={{ marginBottom: '1.5rem' }}>
            ⚠️ {error}
          </div>
        )}

        {/* ── STEP 1: SERVICE ── */}
        {step === 1 && (
          <div className="fade-up">
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div className="card-header">
                <h3>🎖️ Service Identity</h3>
              </div>
              <div className="card-pad">
                <div className="grid-2">
                  <Field label="Branch of Service" required>
                    <select className="form-control" value={form.branch} onChange={e => set('branch', e.target.value)}>
                      <option value="">Select branch…</option>
                      <option value="army">Indian Army</option>
                      <option value="navy">Indian Navy</option>
                      <option value="airforce">Indian Air Force</option>
                      <option value="coastguard">Indian Coast Guard</option>
                      <option value="ta">Territorial Army</option>
                      <option value="ar">Assam Rifles</option>
                      <option value="mns">Military Nursing Service (MNS)</option>
                    </select>
                  </Field>
                  <Field label="Rank Category" required>
                    <select className="form-control" value={form.rankCat} onChange={e => set('rankCat', e.target.value)}>
                      <option value="">Select rank category…</option>
                      <option value="officer">Commissioned Officer</option>
                      <option value="jco">JCO (Junior Commissioned Officer)</option>
                      <option value="or">Other Ranks / PBOR</option>
                      <option value="honorary">Honorary Commissioned Officer</option>
                    </select>
                  </Field>
                  <Field label="Years of Qualifying Service" required>
                    <select className="form-control" value={form.serviceYears} onChange={e => set('serviceYears', e.target.value)}>
                      <option value="">Select years…</option>
                      <option value="lt5">Less than 5 years</option>
                      <option value="5to10">5 – 10 years</option>
                      <option value="10to15">10 – 15 years</option>
                      <option value="15to20">15 – 20 years</option>
                      <option value="gt20">More than 20 years</option>
                    </select>
                  </Field>
                  <Field label="Type of Discharge" required>
                    <select className="form-control" value={form.discharge} onChange={e => set('discharge', e.target.value)}>
                      <option value="">Select discharge type…</option>
                      <option value="honorable">Honorable Retirement</option>
                      <option value="medical">Medical Board (Invalided Out)</option>
                      <option value="vrs">VRS (Voluntary Retirement)</option>
                      <option value="premature">Premature Retirement</option>
                      <option value="compulsory">Compulsory Retirement</option>
                      <option value="dismissal">Dismissal</option>
                    </select>
                  </Field>
                  <Field label="Gallantry Award (if any)">
                    <select className="form-control" value={form.award} onChange={e => set('award', e.target.value)}>
                      <option value="none">None</option>
                      <option value="pvc">Param Vir Chakra (PVC)</option>
                      <option value="mvc">Maha Vir Chakra (MVC)</option>
                      <option value="vrc">Vir Chakra (VrC)</option>
                      <option value="sena">Sena / Nao Sena / Vayu Sena Medal</option>
                      <option value="other">Other Commendation</option>
                    </select>
                  </Field>
                  <Field label="Pension Status" required>
                    <select className="form-control" value={form.pensionStatus} onChange={e => set('pensionStatus', e.target.value)}>
                      <option value="">Select…</option>
                      <option value="pensioner">Drawing Pension (PPO issued)</option>
                      <option value="non-pensioner">Non-Pensioner ESM</option>
                    </select>
                  </Field>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" onClick={next}>Continue →</button>
            </div>
          </div>
        )}

        {/* ── STEP 2: MEDICAL ── */}
        {step === 2 && (
          <div className="fade-up">
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div className="card-header">
                <h3>🏥 Disability & Medical Status</h3>
              </div>
              <div className="card-pad">
                <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  <Field label="Disability Status">
                    <select className="form-control" value={form.disabilityStatus} onChange={e => set('disabilityStatus', e.target.value)}>
                      <option value="none">No Disability</option>
                      <option value="attributable">Attributable to Service</option>
                      <option value="aggravated">Aggravated by Service</option>
                      <option value="war">War Injury / Battle Casualty</option>
                      <option value="nana">NANA (Neither Attributable Nor Aggravated)</option>
                    </select>
                  </Field>
                  <Field label="Disability Percentage">
                    <select className="form-control" value={form.disabilityPct} onChange={e => set('disabilityPct', e.target.value)}>
                      <option value="0">0% (No Disability)</option>
                      <option value="lt20">Below 20%</option>
                      <option value="20to50">20% – 50%</option>
                      <option value="51to75">51% – 75%</option>
                      <option value="76to100">76% – 100%</option>
                    </select>
                  </Field>
                </div>
                <hr className="divider" />
                <p className="form-label" style={{ marginBottom: '1rem' }}>Special Circumstances</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { k: 'isKia',              l: '⚔️ Killed in action / War widow / Battle casualty NOK' },
                    { k: 'isWw2',              l: '🎖️ World War II veteran' },
                    { k: 'isTrainingDisabled', l: '🏥 Invalided during training (service on/after 04.01.2019)' },
                    { k: 'needsAttendant',     l: '♿ Requires constant attendant (100% disabled)' },
                  ].map(({ k, l }) => (
                    <label key={k} className="checkbox-label">
                      <input type="checkbox" checked={form[k]} onChange={() => tog(k)} />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button className="btn btn-ghost" onClick={() => { setStep(1); setError(''); }}>← Back</button>
              <button className="btn btn-primary" onClick={next}>Continue →</button>
            </div>
          </div>
        )}

        {/* ── STEP 3: PERSONAL ── */}
        {step === 3 && (
          <div className="fade-up">
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div className="card-header">
                <h3>👤 Personal & Family Details</h3>
              </div>
              <div className="card-pad">
                <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  <Field label="Current Age Range" required>
                    <select className="form-control" value={form.ageRange} onChange={e => set('ageRange', e.target.value)}>
                      <option value="">Select age range…</option>
                      <option value="lt40">Below 40</option>
                      <option value="40to50">40 – 50</option>
                      <option value="50to60">50 – 60</option>
                      <option value="60to65">60 – 65</option>
                      <option value="gt65">Above 65</option>
                    </select>
                  </Field>
                </div>
                <hr className="divider" />
                <p className="form-label" style={{ marginBottom: '1rem' }}>Needs & Dependents</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { k: 'housingNeed',       l: '🏠 Seeking housing / house repair assistance' },
                    { k: 'employmentSeeking', l: '💼 Seeking government employment / resettlement' },
                    { k: 'hasSpouse',         l: '💍 Have a spouse / partner' },
                    { k: 'hasChildren',       l: '👶 Have children / wards (for scholarship/education schemes)' },
                    { k: 'hasDisabledChild',  l: '♿ Have a disabled child' },
                    { k: 'isWidow',           l: '🕊️ Applicant is a War Widow (Veer Nari)' },
                  ].map(({ k, l }) => (
                    <label key={k} className="checkbox-label">
                      <input type="checkbox" checked={form[k]} onChange={() => tog(k)} />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
              🔒 Your data is submitted to our secure backend, matched against the official scheme database, and stored with an anonymised session ID. No personal identifiable information is shared.
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button className="btn btn-ghost" onClick={() => { setStep(2); setError(''); }}>← Back</button>
              <button className="btn btn-brass btn-lg" onClick={submit} disabled={loading}>
                {loading ? (
                  <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Processing…</>
                ) : '⚡ Check My Eligibility'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
