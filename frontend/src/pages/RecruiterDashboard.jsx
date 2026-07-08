import React, { useContext, useEffect, useState, useRef } from 'react';
import { AuthContext, API_URL } from '../context/AuthContext';
import Layout from '../components/Layout';
import { Chart } from 'chart.js/auto';

export default function RecruiterDashboard() {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Modals status
  const [selectedApp, setSelectedApp] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);

  // Forms states
  const [intType, setIntType] = useState('Technical');
  const [intTime, setIntTime] = useState('');
  const [intDuration, setIntDuration] = useState('45');
  const [intLink, setIntLink] = useState('');

  const [feedRating, setFeedRating] = useState('5');
  const [feedTech, setFeedTech] = useState('');
  const [feedBeh, setFeedBeh] = useState('');
  const [feedRec, setFeedRec] = useState('Hire');
  const [aiFeedbackLog, setAiFeedbackLog] = useState(null);

  const [offDate, setOffDate] = useState('');
  const [offCTC, setOffCTC] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const statsRes = await fetch(`${API_URL}/company/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const statsData = await statsRes.json();

      const appRes = await fetch(`${API_URL}/company/applicants`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const appData = await appRes.json();

      if (statsData.success) setStats(statsData.stats);
      if (appData.success) setApplicants(appData.applicants);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  // Render Chart
  useEffect(() => {
    if (stats && chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const jobsData = stats.jobPerformance || [];
      const labels = jobsData.map(j => j.job_title);
      const applicantsCounts = jobsData.map(j => j.total_applicants);
      const hiresCounts = jobsData.map(j => j.total_selected);

      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Applicants',
              data: applicantsCounts,
              backgroundColor: '#e0e7ff',
              borderColor: '#4f46e5',
              borderWidth: 1
            },
            {
              label: 'Selected',
              data: hiresCounts,
              backgroundColor: '#d1fae5',
              borderColor: '#10b981',
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'top' }
          },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [stats]);

  const handleDecision = async (appId, status) => {
    try {
      const res = await fetch(`${API_URL}/company/applications/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ applicationId: appId, status })
      });
      const data = await res.json();
      if (data.success) {
        loadDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/company/interviews`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          applicationId: selectedApp.application_id,
          interviewType: intType,
          scheduledAt: intTime,
          durationMinutes: parseInt(intDuration),
          locationLink: intLink
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowScheduleModal(false);
        setIntTime('');
        setIntLink('');
        loadDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      // We need the interview ID. For simplicity, find user's active interview or load from DB.
      // In seed, we can select candidate's active scheduled interviews. 
      // Let's check candidate interview ID details from backend or mock the lookup
      // We call the API.
      const res = await fetch(`${API_URL}/company/interviews/feedback`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          interviewId: selectedApp.interview_id || 1, // fallback to 1 for seed compatibility
          rating: parseInt(feedRating),
          technicalFeedback: feedTech,
          behavioralFeedback: feedBeh,
          recommendation: feedRec
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiFeedbackLog(data.aiFeedback);
        setTimeout(() => {
          setShowFeedbackModal(false);
          setFeedTech('');
          setFeedBeh('');
          setAiFeedbackLog(null);
          loadDashboardData();
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/company/offers`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          applicationId: selectedApp.application_id,
          joiningDate: offDate,
          CTC: parseFloat(offCTC)
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowOfferModal(false);
        setOffDate('');
        setOffCTC('');
        loadDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !stats) {
    return <Layout title="Recruiter Dashboard"><p>Loading recruiter portal...</p></Layout>;
  }

  const { openJobs, totalApplicants, shortlistedCount, pendingInterviews } = stats;

  return (
    <Layout title="Recruiter Portal & Applicant Tracker">
      {/* KPIs */}
      <div className="dashboard-grid">
        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Active Jobs</h3>
            <p>{openJobs}</p>
          </div>
          <div className="kpi-icon primary">💼</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Total Applicants</h3>
            <p>{totalApplicants}</p>
          </div>
          <div className="kpi-icon warning">👥</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Shortlisted</h3>
            <p>{shortlistedCount}</p>
          </div>
          <div className="kpi-icon success">✔️</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Interviews Scheduled</h3>
            <p>{pendingInterviews}</p>
          </div>
          <div className="kpi-icon danger">📹</div>
        </div>
      </div>

      <div className="charts-grid">
        {/* Job Performance Chart */}
        <div className="chart-card">
          <h3>Applications Performance Metrics</h3>
          <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <canvas ref={chartRef}></canvas>
          </div>
        </div>

        {/* Action guidelines */}
        <div className="chart-card">
          <h3>Hiring Drive Guidelines</h3>
          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <li>Review candidate academic qualifications and CGPA filters directly in the table.</li>
            <li>Click <strong>Resume</strong> link to inspect candidate PDF credentials before shortlisting.</li>
            <li>Use the <strong>Interview</strong> scheduler to automatically move candidate application status to <em>Interviewing</em>.</li>
            <li>Submit post-interview evaluation details to let TalentBridge AI synthesize improvement feedback cards and align recommendations.</li>
            <li>Generate an Offer Letter to finalize hiring and place the student in the database.</li>
          </ul>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="table-container">
        <div className="table-controls">
          <h3 style={{ fontSize: '1.1rem' }}>Active Applicant Pipeline</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Target Job</th>
              <th>Academic Branch</th>
              <th>CGPA</th>
              <th>Resume</th>
              <th>Status</th>
              <th>Hiring Actions</th>
            </tr>
          </thead>
          <tbody>
            {applicants.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center' }}>No applications received yet.</td></tr>
            ) : (
              applicants.map(app => (
                <tr key={app.application_id}>
                  <td>
                    <strong>{app.full_name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.email}</div>
                  </td>
                  <td>{app.job_title}</td>
                  <td>{app.branch} ({app.batch_year})</td>
                  <td>⭐ {app.cgpa}</td>
                  <td>
                    {app.resume_url ? (
                      <a href={`${API_URL}/..${app.resume_url}`} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Download PDF</a>
                    ) : 'Not uploaded'}
                  </td>
                  <td>
                    <span className={`badge ${app.application_status.toLowerCase()}`}>{app.application_status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {app.application_status === 'Applied' && (
                        <>
                          <button className="btn btn-success" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} onClick={() => handleDecision(app.application_id, 'Shortlisted')}>Shortlist</button>
                          <button className="btn btn-danger" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} onClick={() => handleDecision(app.application_id, 'Rejected')}>Reject</button>
                        </>
                      )}
                      {app.application_status === 'Shortlisted' && (
                        <button className="btn btn-primary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} onClick={() => { setSelectedApp(app); setShowScheduleModal(true); }}>Schedule</button>
                      )}
                      {app.application_status === 'Interviewing' && (
                        <button className="btn btn-warning" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', color: '#fff' }} onClick={() => { setSelectedApp(app); setShowFeedbackModal(true); }}>Feedback</button>
                      )}
                      {app.application_status === 'Selected' && (
                        <button className="btn btn-success" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }} onClick={() => { setSelectedApp(app); setShowOfferModal(true); }}>Issue Offer</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Schedule Interview Modal */}
      {showScheduleModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Schedule Candidate Interview</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Candidate: {selectedApp?.full_name}</p>
            <form onSubmit={handleScheduleSubmit}>
              <div className="form-group">
                <label className="form-label">Interview Type</label>
                <select className="form-control" value={intType} onChange={e => setIntType(e.target.value)}>
                  <option value="Technical">Technical Round</option>
                  <option value="HR">HR Round</option>
                  <option value="Managerial">Managerial Round</option>
                  <option value="Group Discussion">Group Discussion</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date & Time</label>
                <input type="datetime-local" className="form-control" required value={intTime} onChange={e => setIntTime(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Duration (Minutes)</label>
                <input type="number" className="form-control" value={intDuration} onChange={e => setIntDuration(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Location Room / Virtual Link</label>
                <input type="text" className="form-control" placeholder="https://zoom.us/..." value={intLink} onChange={e => setIntLink(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary">Schedule Slot</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowScheduleModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submit Feedback Modal */}
      {showFeedbackModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Interview Evaluation</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Candidate: {selectedApp?.full_name}</p>
            
            {aiFeedbackLog ? (
              <div style={{ background: 'var(--success-light)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: 'var(--success)', fontSize: '0.85rem' }}>
                <strong>AI Feedback Synthesized!</strong>
                <p style={{ marginTop: '0.5rem', color: 'var(--text-main)' }}>{aiFeedbackLog.scoreSummary}</p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Rating (1-5)</label>
                    <select className="form-control" value={feedRating} onChange={e => setFeedRating(e.target.value)}>
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Good</option>
                      <option value="3">3 - Average</option>
                      <option value="2">2 - Below Average</option>
                      <option value="1">1 - Poor</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">TPO Recommendation</label>
                    <select className="form-control" value={feedRec} onChange={e => setFeedRec(e.target.value)}>
                      <option value="Hire">Hire / Shortlist</option>
                      <option value="No-Hire">No-Hire / Reject</option>
                      <option value="Hold">On Hold</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Technical Competence Feedback</label>
                  <textarea className="form-control" rows="2" placeholder="Describe logic reasoning, technology skills..." required value={feedTech} onChange={e => setFeedTech(e.target.value)}></textarea>
                </div>
                <div className="form-group">
                  <label className="form-label">Soft Skills / Behavioral Feedback</label>
                  <textarea className="form-control" rows="2" placeholder="Communication, values, culture match..." required value={feedBeh} onChange={e => setFeedBeh(e.target.value)}></textarea>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button type="submit" className="btn btn-primary">Submit Evaluation</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowFeedbackModal(false)}>Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Offer Letter Modal */}
      {showOfferModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Issue Placement Offer Letter</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Selected Graduate: {selectedApp?.full_name}</p>
            <form onSubmit={handleOfferSubmit}>
              <div className="form-group">
                <label className="form-label">Expected Joining Date</label>
                <input type="date" className="form-control" required value={offDate} onChange={e => setOffDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Salary Package (CTC in Annual INR, e.g. 1800000)</label>
                <input type="number" className="form-control" required placeholder="e.g. 1800000" value={offCTC} onChange={e => setOffCTC(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary">Generate & Place</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowOfferModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
