import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { AuthContext, API_URL } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { registerUser } = useContext(AuthContext);

  // States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [roleId, setRoleId] = useState('5'); // Default to Student role (ID 5)
  const [rolesList, setRolesList] = useState([]);

  // Student specific
  const [regNum, setRegNum] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [branch, setBranch] = useState('');
  const [batchYear, setBatchYear] = useState('');

  // Recruiter specific
  const [companyId, setCompanyId] = useState('');
  const [companies, setCompanies] = useState([]);
  const [designation, setDesignation] = useState('');

  // Status handlers
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Sync role query param if present
  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'Recruiter') {
      setRoleId('4'); // Recruiter ID 4
    }
  }, [searchParams]);

  // Load Roles and Companies on load
  useEffect(() => {
    // In production, fetch roles dynamically. Here we set them statically based on schema mapping:
    setRolesList([
      { id: '5', name: 'Student' },
      { id: '4', name: 'Recruiter' },
      { id: '3', name: 'Company HR' },
      { id: '2', name: 'Placement Officer' }
    ]);

    fetch(`${API_URL}/public/companies`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCompanies(data.companies);
          if (data.companies.length > 0) setCompanyId(data.companies[0].id);
        }
      });
  }, []);

  const getSelectedRoleName = () => {
    const selected = rolesList.find(r => r.id === roleId);
    return selected ? selected.name : '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const payload = {
      email,
      password,
      fullName,
      roleId: parseInt(roleId)
    };

    const roleName = getSelectedRoleName();
    if (roleName === 'Student') {
      payload.registrationNumber = regNum;
      payload.cgpa = parseFloat(cgpa);
      payload.branch = branch;
      payload.batchYear = parseInt(batchYear);
    } else if (roleName === 'Recruiter' || roleName === 'Company HR') {
      payload.companyId = parseInt(companyId);
      payload.designation = designation;
    } else if (roleName === 'Placement Officer') {
      payload.branch = branch; // Represents academic department
    }

    try {
      const data = await registerUser(payload);
      if (data.success) {
        setSuccessMsg('Account registered successfully! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setErrorMsg(data.message || 'Registration failed.');
      }
    } catch (err) {
      setErrorMsg('Server connection failed. Try again.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--bg-primary) 100%)',
      padding: '2rem 1rem'
    }}>
      <div className="form-card" style={{ maxWidth: '600px', margin: 0 }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>Create Account</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Join the TalentBridge AI platform</p>

        {errorMsg && (
          <div style={{
            padding: '0.75rem 1rem',
            background: 'var(--danger-light)',
            color: 'var(--danger)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            fontWeight: '500'
          }}>
            ⚠️ {errorMsg}
          </div>
        )}

        {successMsg && (
          <div style={{
            padding: '0.75rem 1rem',
            background: 'var(--success-light)',
            color: 'var(--success)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            fontWeight: '500'
          }}>
            🎉 {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" required placeholder="e.g. John Doe" value={fullName} onChange={e => setFullName(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" required placeholder="e.g. john@domain.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" required placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Registering As</label>
              <select className="form-control" value={roleId} onChange={e => setRoleId(e.target.value)}>
                {rolesList.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Conditional Profile Fields */}
          {getSelectedRoleName() === 'Student' && (
            <div style={{
              background: 'var(--bg-primary)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              margin: '1.5rem 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)' }}>Academic Profile Details</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Registration/Roll Number</label>
                  <input type="text" className="form-control" required placeholder="CS2023001" value={regNum} onChange={e => setRegNum(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Current CGPA</label>
                  <input type="number" step="0.01" max="10.00" className="form-control" required placeholder="e.g. 8.75" value={cgpa} onChange={e => setCgpa(e.target.value)} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Branch / Specialization</label>
                  <input type="text" className="form-control" required placeholder="e.g. Computer Science" value={branch} onChange={e => setBranch(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Graduation Batch Year</label>
                  <input type="number" className="form-control" required placeholder="e.g. 2027" value={batchYear} onChange={e => setBatchYear(e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {(getSelectedRoleName() === 'Recruiter' || getSelectedRoleName() === 'Company HR') && (
            <div style={{
              background: 'var(--bg-primary)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              margin: '1.5rem 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)' }}>Recruiter Details</h4>
              
              {companies.length === 0 ? (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ⚠️ No companies registered. Please submit company details on the <Link to="/">landing page</Link> first.
                </div>
              ) : (
                <div className="form-group">
                  <label className="form-label">Select Company</label>
                  <select className="form-control" value={companyId} onChange={e => setCompanyId(e.target.value)}>
                    {companies.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Designation / Role</label>
                <input type="text" className="form-control" required placeholder="e.g. Technical Recruiter" value={designation} onChange={e => setDesignation(e.target.value)} />
              </div>
            </div>
          )}

          {getSelectedRoleName() === 'Placement Officer' && (
            <div style={{
              background: 'var(--bg-primary)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              margin: '1.5rem 0'
            }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Academic Department</label>
                <input type="text" className="form-control" required placeholder="e.g. Computer Science & Engineering" value={branch} onChange={e => setBranch(e.target.value)} />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', marginTop: '1rem' }}>
            Register Securely
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Login</Link>
        </div>
      </div>
    </div>
  );
}
