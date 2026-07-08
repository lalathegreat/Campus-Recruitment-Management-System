import React from 'react';
import { FiCheck, FiLock } from 'react-icons/fi';
import './StudentPortal.css';

export default function PlacementJourney() {
  const steps = [
    { label: 'Profile', sub: 'Completed', status: 'completed', content: <FiCheck /> },
    { label: 'Applications', sub: 'Completed', status: 'completed', content: <FiCheck /> },
    { label: 'Assessments', sub: 'Completed', status: 'completed', content: <FiCheck /> },
    { label: 'Interviews', sub: 'In Progress', status: 'active', content: '4' },
    { label: 'Offer', sub: 'Pending', status: 'pending', content: <FiLock /> }
  ];

  return (
    <div className="journey-pathway">
      {steps.map((step, idx) => (
        <div key={idx} className={`journey-step ${step.status}`}>
          <div className="journey-step-circle">
            {step.content}
          </div>
          <span className="journey-step-label">{step.label}</span>
          <span className="journey-step-sub" style={{
            color: step.status === 'completed' ? '#10B981' : step.status === 'active' ? '#2563EB' : '#94a3b8'
          }}>
            {step.sub}
          </span>
        </div>
      ))}
    </div>
  );
}
