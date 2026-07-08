import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import './Dashboard.css';

export default function DoughnutChart({ type, title }) {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      let data = [5218, 1420, 940, 680, 168];
      let labels = ['Placed', 'Offers Issued', 'Interviewed', 'Shortlisted', 'Applied'];
      let colors = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];

      if (type === 'branch') {
        data = [420, 280, 180, 110, 90];
        labels = ['CSE', 'IT', 'ECE', 'ME', 'EEE'];
        colors = ['#2563EB', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];
      }

      const ctx = canvasRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data,
            backgroundColor: colors,
            hoverOffset: 4,
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                boxWidth: 10,
                padding: 10,
                font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' }
              }
            }
          },
          cutout: '65%'
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [type]);

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px',
      padding: '1.5rem', boxShadow: 'var(--shadow-sm)', height: '100%', display: 'flex', flexDirection: 'column'
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        {title}
      </h3>
      <div style={{ height: '200px', position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
