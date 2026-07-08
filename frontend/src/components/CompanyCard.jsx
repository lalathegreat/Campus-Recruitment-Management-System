import React from 'react';
import './Dashboard.css';

export default function CompanyCard({ name, logo, openJobs, studentsHired, avgPackage }) {
  return (
    <div className="company-card-premium">
      <div className="company-logo-circle">
        {logo}
      </div>
      <strong style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{name}</strong>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Open Roles: <strong style={{ color: 'var(--text-main)' }}>{openJobs}</strong>
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Placed Count: <strong style={{ color: '#10B981' }}>{studentsHired}</strong>
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Avg CTC: <strong style={{ color: '#2563EB' }}>{avgPackage}</strong>
      </div>
    </div>
  );
}
