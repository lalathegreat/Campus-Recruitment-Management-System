import React, { useState, useEffect } from 'react';
import './StudentPortal.css';

export default function StudentKPICard({ label, value, subtext, icon, color, progress }) {
  const [displayVal, setDisplayVal] = useState('0');

  useEffect(() => {
    const cleanNum = value.toString().replace(/[^0-9]/g, '');
    const target = parseInt(cleanNum);

    if (isNaN(target)) {
      setDisplayVal(value);
      return;
    }

    let start = 0;
    const end = target;
    const duration = 600; // milliseconds
    const increment = Math.ceil(end / 20);
    const step = duration / 20;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setDisplayVal(value);
      } else {
        setDisplayVal(Math.floor(start).toLocaleString());
      }
    }, step);

    return () => clearInterval(timer);
  }, [value]);

  const isNewOffer = subtext && subtext.includes('New Offer');

  return (
    <div className="kpi-card-premium" style={{ height: '100%', justifyContent: 'space-between' }}>
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div className={`kpi-icon-container ${color}`}>
          {icon}
        </div>
      </div>
      
      <div className="kpi-value-premium" style={{ margin: '0.25rem 0' }}>{displayVal}</div>

      {progress !== undefined && (
        <div style={{ width: '100%', margin: '0.4rem 0' }}>
          <div className="progress-bar-container">
            <div className="progress-bar-fill purple" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="kpi-change-label" style={{
        color: isNewOffer ? '#10B981' : 'var(--text-muted)',
        fontWeight: isNewOffer ? 700 : 500
      }}>
        {isNewOffer && <span style={{ marginRight: '0.25rem' }}>●</span>}
        {subtext}
      </div>
    </div>
  );
}
