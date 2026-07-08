import React, { useContext, useEffect, useState } from 'react';
import { AuthContext, API_URL } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function AdminDashboard() {
  const { token } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [userPage, setUserPage] = useState(1);
  const [userPagesTotal, setUserPagesTotal] = useState(1);
  const [logPage, setLogPage] = useState(1);
  const [logPagesTotal, setLogPagesTotal] = useState(1);

  useEffect(() => {
    loadAdminStats();
    loadUsers();
    loadAuditLogs();
  }, [userPage, logPage]);

  const loadAdminStats = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/analytics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setAnalytics(data.stats);
    } catch (err) {
      console.error(err);
    }
  };

  const loadUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/users?page=${userPage}&limit=5`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setUsersList(data.users);
        setUserPagesTotal(data.pagination.pages);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadAuditLogs = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/audit-logs?page=${logPage}&limit=6`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setAuditLogs(data.logs);
        setLogPagesTotal(data.pagination.pages);
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId, currentActive) => {
    try {
      const res = await fetch(`${API_URL}/admin/users/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userId, isActive: !currentActive })
      });
      const data = await res.json();
      if (data.success) {
        loadUsers();
        loadAuditLogs(); // reload logs to show triggered change
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !analytics) {
    return <Layout title="Admin Control Center"><p>Loading system logs...</p></Layout>;
  }

  const { totalUsers, roleBreakdown, applicationStats } = analytics;

  return (
    <Layout title="System Administration & Audit Grid">
      {/* Admin KPIs */}
      <div className="dashboard-grid">
        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Registered Accounts</h3>
            <p>{totalUsers}</p>
          </div>
          <div className="kpi-icon primary">👤</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Audit Actions Logs</h3>
            <p>{auditLogs.length}</p>
          </div>
          <div className="kpi-icon danger">📜</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Company HR Accounts</h3>
            <p>{roleBreakdown.find(r => r.name === 'Company HR')?.count || 0}</p>
          </div>
          <div className="kpi-icon success">🏢</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-info">
            <h3>Total Job Applications</h3>
            <p>{applicationStats.reduce((sum, item) => sum + parseInt(item.count), 0)}</p>
          </div>
          <div className="kpi-icon warning">📁</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* User manager panel */}
        <div className="table-container" style={{ margin: 0 }}>
          <div className="table-controls"><h3>User Account Management</h3></div>
          <table className="data-table">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Status</th>
                <th>Toggle Action</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map(userItem => (
                <tr key={userItem.id}>
                  <td>
                    <strong>{userItem.full_name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{userItem.email}</div>
                  </td>
                  <td><span className="badge unplaced">{userItem.role_name}</span></td>
                  <td>
                    <span className={`badge ${userItem.is_active ? 'approved' : 'rejected'}`}>
                      {userItem.is_active ? 'Active' : 'Banned'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className={`btn ${userItem.is_active ? 'btn-danger' : 'btn-success'}`}
                      style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                      onClick={() => handleToggleUserStatus(userItem.id, userItem.is_active)}
                    >
                      {userItem.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div style={{ padding: '0.5rem 1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'end', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} disabled={userPage === 1} onClick={() => setUserPage(p => p - 1)}>Prev</button>
            <span style={{ alignSelf: 'center', fontSize: '0.8rem' }}>Page {userPage} of {userPagesTotal}</span>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} disabled={userPage === userPagesTotal} onClick={() => setUserPage(p => p + 1)}>Next</button>
          </div>
        </div>

        {/* Live trigger logs */}
        <div className="table-container" style={{ margin: 0 }}>
          <div className="table-controls"><h3>System Trigger Audit Trail</h3></div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Audit Action</th>
                <th>Data Modification Context (JSON)</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log, i) => (
                <tr key={i}>
                  <td>
                    <strong style={{ fontSize: '0.85rem' }}>{log.action_type}</strong>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Table: {log.table_name}</div>
                  </td>
                  <td style={{ fontSize: '0.75rem', fontFamily: 'monospace', maxWidth: '300px', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                    <div style={{ color: 'var(--danger)' }}>Old: {log.old_values}</div>
                    <div style={{ color: 'var(--success)' }}>New: {log.new_values}</div>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(log.changed_at).toLocaleDateString()}
                    <div style={{ fontSize: '0.7rem' }}>{new Date(log.changed_at).toLocaleTimeString()}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div style={{ padding: '0.5rem 1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'end', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} disabled={logPage === 1} onClick={() => setLogPage(p => p - 1)}>Prev</button>
            <span style={{ alignSelf: 'center', fontSize: '0.8rem' }}>Page {logPage} of {logPagesTotal}</span>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }} disabled={logPage === logPagesTotal} onClick={() => setLogPage(p => p + 1)}>Next</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
