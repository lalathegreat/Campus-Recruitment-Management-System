import React, { useState } from 'react';
import './Dashboard.css';

export default function Calendar({ events }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="calendar-widget-premium">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Placement Calendar</h3>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2563EB' }}>August 2026</span>
      </div>

      <div className="calendar-days-grid">
        {/* Headers */}
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
          <div key={idx} className="calendar-day-header">{day}</div>
        ))}

        {/* Month grid */}
        {Array.from({ length: 30 }, (_, index) => {
          const dayNum = String(index + 1);
          const hasEvent = events[dayNum];
          return (
            <div
              key={index}
              onClick={() => hasEvent && setSelectedEvent({ day: dayNum, ...hasEvent })}
              className={`calendar-day-cell ${hasEvent ? 'has-event' : ''}`}
            >
              {dayNum}
            </div>
          );
        })}
      </div>

      {/* Legend Indicators */}
      <div style={{
        display: 'flex', gap: '0.85rem', fontSize: '0.7rem', color: 'var(--text-muted)',
        marginTop: '1.25rem', justifyContent: 'center', borderTop: '1px solid var(--border)',
        paddingTop: '0.75rem'
      }}>
        <span><span style={{ color: '#2563EB', marginRight: '0.2rem' }}>●</span> Drives</span>
        <span><span style={{ color: '#F59E0B', marginRight: '0.2rem' }}>●</span> Interviews</span>
        <span><span style={{ color: '#10B981', marginRight: '0.2rem' }}>●</span> Tests</span>
        <span><span style={{ color: '#8B5CF6', marginRight: '0.2rem' }}>●</span> Events</span>
      </div>

      {/* Selected Event Details Modal */}
      {selectedEvent && (
        <div style={{
          marginTop: '1rem', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px',
          padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <strong style={{ fontSize: '0.85rem', color: '#1e3a8a' }}>📅 Aug {selectedEvent.day}: {selectedEvent.company}</strong>
            <div style={{ fontSize: '0.75rem', color: '#1d4ed8' }}>{selectedEvent.type} Round at {selectedEvent.time}</div>
          </div>
          <button 
            onClick={() => setSelectedEvent(null)}
            style={{ background: 'transparent', border: 'none', color: '#2563EB', fontWeight: 'bold', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
