import React, { useState, useEffect } from 'react';
import './Dashboard.css';

export default function KPICard({ label, value, change, icon, color }) {
  const [displayVal, setDisplayVal] = useState('0');

  useEffect(() => {
    // Clean format from comma or strings
    const cleanNum = value.toString().replace(/[^0-9]/g, '');
    const target = parseInt(cleanNum);

    if (isNaN(target)) {
      setDisplayVal(value);
      return;
    }

    let start = 0;
    const end = target;
    const duration = 800; // milliseconds
    const increment = Math.ceil(end / 30);
    const step = duration / 30;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setDisplayVal(value); // final formatted value
      } else {
        setDisplayVal(Math.floor(start).toLocaleString());
      }
    }, step);

    return () => clearInterval(timer);
  }, [value]);

  const isPositive = change.includes('▲') || change.startsWith('+') || change.includes('Rate');

  return (
    <div className="kpi-card-premium">
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div className={`kpi-icon-container ${color}`}>
          {icon}
        </div>
      </div>
      <div className="kpi-value-premium">{displayVal}</div>
      <div className="kpi-change-label" style={{
        color: isPositive ? '#10B981' : change === 'Today' || change === 'Action Required' ? '#EF4444' : '#F59E0B'
      }}>
        {change}
      </div>
    </div>
  );
}
