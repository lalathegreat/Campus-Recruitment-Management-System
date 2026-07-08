import React from 'react';
import './Dashboard.css';

export default function NotificationCard({ data }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px',
      padding: '1.5rem', boxShadow: 'var(--shadow-sm)', height: '100%'
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        System Notifications
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {data.map((item, index) => (
          <div key={index} style={{
            display: 'flex', flexDirection: 'column', gap: '0.15rem', paddingBottom: '0.6rem',
            borderBottom: index < data.length - 1 ? '1px solid #f1f5f9' : 'none',
            position: 'relative'
          }}>
            <div style={{
              fontSize: '0.8rem',
              fontWeight: item.unread ? 700 : 500,
              color: item.unread ? 'var(--text-main)' : 'var(--text-muted)'
            }}>
              {item.text}
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.time}</span>
            {item.unread && (
              <span style={{
                width: '6px', height: '6px', background: '#2563EB', borderRadius: '50%',
                position: 'absolute', top: '6px', right: 0
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
