import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import './StudentPortal.css';

export default function RadarChart() {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = canvasRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['DSA', 'System Design', 'DBMS', 'OS', 'CN', 'Web Dev'],
          datasets: [
            {
              label: 'Your Score',
              data: [88, 72, 85, 78, 80, 92],
              backgroundColor: 'rgba(109, 40, 217, 0.2)', // Purple accent
              borderColor: '#6D28D9',
              borderWidth: 2,
              pointBackgroundColor: '#6D28D9'
            },
            {
              label: 'Industry Average',
              data: [75, 65, 78, 70, 72, 80],
              backgroundColor: 'rgba(107, 114, 128, 0.1)', // Grey accent
              borderColor: '#6B7280',
              borderWidth: 1.5,
              pointBackgroundColor: '#6B7280'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 10,
                font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' }
              }
            }
          },
          scales: {
            r: {
              angleLines: { color: '#e2e8f0' },
              grid: { color: '#e2e8f0' },
              ticks: { display: false },
              pointLabels: {
                font: { family: 'Plus Jakarta Sans', size: 10, weight: '700' }
              }
            }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div className="radar-card-wrapper">
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        Skill Radar
      </h3>
      <div style={{ height: '220px', position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
