import React from 'react';
import './Dashboard.css';

export default function ActivityTimeline({ data }) {
  return (
    <div className="stretch-timeline-card">
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        Latest Placement Activities Timeline
      </h3>
      <div className="stretch-timeline">
        {data.map((item, idx) => (
          <div className="stretch-timeline-item" key={idx}>
            <div className="stretch-timeline-dot">{idx + 1}</div>
            <div>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>{item.time}</span>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginTop: '0.2rem', lineHeight: '1.3' }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
