import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../context/AuthContext';

export default function LandingPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [companyWeb, setCompanyWeb] = useState('');
  const [companyInd, setCompanyInd] = useState('');
  const [companyDesc, setCompanyDesc] = useState('');
  const [modalMsg, setModalMsg] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/public/jobs`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setJobs(data.jobs);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch(`${API_URL}/public/companies`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setCompanies(data.companies);
      });
  }, []);

  const handleCompanySubmit = (e) => {
    e.preventDefault();
    fetch(`${API_URL}/public/companies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: companyName, website: companyWeb, industry: companyInd, description: companyDesc })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setModalMsg('Company registration submitted successfully for review!');
          setTimeout(() => {
            setShowCompanyModal(false);
            setCompanyName('');
            setCompanyWeb('');
            setCompanyInd('');
            setCompanyDesc('');
            setModalMsg('');
          }, 2000);
        } else {
          setModalMsg(data.message || 'Error registering company.');
        }
      });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Navbar */}
      <header style={{
        height: '70px',
        background: '#fff',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'between',
        padding: '0 4rem',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>TalentBridge AI</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginLeft: 'auto' }}>
          <button className="btn btn-secondary" onClick={() => setShowCompanyModal(true)}>Register Company</button>
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/register" className="btn btn-secondary">Register</Link>
        </div>
      </header>

      {/* Hero Banner */}
      <section style={{
        padding: '5rem 4rem',
        background: 'linear-gradient(135deg, #e0e7ff 0%, #ffffff 100%)',
        textAlign: 'center',
        borderBottom: '1px solid var(--border)'
      }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '1rem', fontWeight: '700' }}>
          Next-Gen AI-Powered Placement Platform
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Connect students, recruiters, and placement officers on a single unified grid. Analyze resumes, track ATS scores, and streamline interview processes.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Get Started as Student</Link>
          <Link to="/register?role=Recruiter" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>Hire Graduates</Link>
        </div>
      </section>

      {/* Main Content Area */}
      <main style={{ padding: '4rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Open Job Opportunities</h2>

        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p>No jobs open currently. Check back later!</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {jobs.map(job => (
              <div key={job.id} className="kpi-card" style={{ flexDirection: 'column', alignItems: 'start', padding: '2rem', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{job.title}</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase' }}>{job.company_name}</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineBreak: 'anywhere' }}>
                  {job.description.slice(0, 120)}...
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', width: '100%', fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  <span>📍 {job.location || 'Remote'}</span>
                  <span style={{ marginLeft: 'auto' }}>💰 {(job.salary_package / 100000).toFixed(1)} LPA</span>
                </div>
                <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>Apply Now</Link>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ background: '#fff', borderTop: '1px solid var(--border)', padding: '2rem 4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} TalentBridge AI - Full Stack College Placement System. All rights reserved.
      </footer>

      {/* Register Company Modal */}
      {showCompanyModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ marginBottom: '1.5rem' }}>Register Your Company</h3>
            {modalMsg && <div style={{ padding: '0.75rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '4px', marginBottom: '1rem' }}>{modalMsg}</div>}
            
            <form onSubmit={handleCompanySubmit}>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-control" required value={companyName} onChange={e => setCompanyName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Website URL</label>
                <input type="url" className="form-control" value={companyWeb} onChange={e => setCompanyWeb(e.target.value)} placeholder="https://example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Industry</label>
                <input type="text" className="form-control" value={companyInd} onChange={e => setCompanyInd(e.target.value)} placeholder="e.g. Technology, Finance" />
              </div>
              <div className="form-group">
                <label className="form-label">Brief Description</label>
                <textarea className="form-control" value={companyDesc} onChange={e => setCompanyDesc(e.target.value)} rows="3"></textarea>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary">Submit for Review</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCompanyModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
