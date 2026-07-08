import React, { useState } from 'react';
import './Dashboard.css';

export default function Table({ data }) {
  const [jobs, setJobs] = useState(data);
  const [sortField, setSortField] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field) => {
    const isAsc = sortField === field ? !sortAsc : true;
    setSortField(field);
    setSortAsc(isAsc);

    const sorted = [...jobs].sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      if (field === 'package') {
        valA = parseFloat(a.package.replace(/[^0-9.]/g, ''));
        valB = parseFloat(b.package.replace(/[^0-9.]/g, ''));
      }

      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });

    setJobs(sorted);
  };

  return (
    <div className="table-container" style={{ margin: 0 }}>
      <div className="table-controls" style={{ borderBottom: '1px solid var(--border)', padding: '1.25rem 1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Recent Job Openings</h3>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('company')} style={{ cursor: 'pointer' }}>Company {sortField === 'company' ? (sortAsc ? '▲' : '▼') : ''}</th>
            <th onClick={() => handleSort('position')} style={{ cursor: 'pointer' }}>Position {sortField === 'position' ? (sortAsc ? '▲' : '▼') : ''}</th>
            <th onClick={() => handleSort('package')} style={{ cursor: 'pointer' }}>Package {sortField === 'package' ? (sortAsc ? '▲' : '▼') : ''}</th>
            <th onClick={() => handleSort('location')} style={{ cursor: 'pointer' }}>Location {sortField === 'location' ? (sortAsc ? '▲' : '▼') : ''}</th>
            <th onClick={() => handleSort('applications')} style={{ cursor: 'pointer' }}>Applicants {sortField === 'applications' ? (sortAsc ? '▲' : '▼') : ''}</th>
            <th>Deadline</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, index) => (
            <tr key={index} style={{ transition: 'background-color 0.2s' }}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span style={{
                    width: '28px', height: '28px', borderRadius: '6px', background: 'var(--primary-light)',
                    color: 'var(--primary)', display: 'flex', alignItems: 'center', justify: 'center',
                    fontSize: '1rem', fontWeight: 'bold'
                  }}>{job.logo}</span>
                  <strong>{job.company}</strong>
                </div>
              </td>
              <td>{job.position}</td>
              <td><span style={{ color: '#2563EB', fontWeight: 700 }}>{job.package}</span></td>
              <td>{job.location}</td>
              <td><strong>{job.applications}</strong></td>
              <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{job.deadline}</td>
              <td><span className="badge approved">{job.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
