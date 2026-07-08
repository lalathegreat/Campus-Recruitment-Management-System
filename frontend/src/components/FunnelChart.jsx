import React from 'react';
import './Dashboard.css';

export default function FunnelChart() {
  const data = [
    { label: 'Applications', value: '6,227', fillWidth: '100%' },
    { label: 'Shortlisted', value: '3,245', fillWidth: '52%' },
    { label: 'Interviewed', value: '2,046', fillWidth: '33%' },
    { label: 'Offers Issued', value: '1,312', fillWidth: '21%' },
    { label: 'Placed Students', value: '5,218', fillWidth: '84%' }
  ];

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px',
      padding: '1.5rem', boxShadow: 'var(--shadow-sm)', height: '100%'
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        Application Funnel
      </h3>
      <div className="funnel-container">
        {data.map((item, idx) => (
          <div className="funnel-bar-item" key={idx}>
            <div className="funnel-bar-fill" style={{ width: item.fillWidth }} />
            <div className="funnel-bar-text">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
