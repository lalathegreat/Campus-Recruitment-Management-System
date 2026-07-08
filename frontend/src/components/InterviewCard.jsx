import React from 'react';
import './Dashboard.css';

export default function InterviewCard({ data }) {
  return (
    <div className="timeline-card-wrapper">
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        Upcoming Interviews
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {data.map((item, index) => (
          <div key={index} className="timeline-item-premium">
            {/* Avatar Circle */}
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: '#eff6ff', color: '#2563EB', fontWeight: 700,
              display: 'flex', alignItems: 'center', justify: 'center', fontSize: '0.8rem',
              border: '1px solid #bfdbfe', marginRight: '0.75rem'
            }}>
              {item.photo}
            </div>

            {/* Information */}
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{item.name}</strong>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {item.company} &bull; {item.type} ({item.round})
              </div>
            </div>

            {/* Actions */}
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f59e0b', display: 'block', marginBottom: '0.2rem' }}>
                🕒 {item.time}
              </span>
              <button 
                onClick={() => alert(`Connecting to ${item.company} panel for ${item.name}...`)}
                style={{
                  padding: '0.3rem 0.6rem', background: '#2563EB', color: '#ffffff',
                  border: 'none', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                  cursor: 'pointer', transition: 'background-color 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1d4ed8'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#2563EB'}
              >
                Join Meeting
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
