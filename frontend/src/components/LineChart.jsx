import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import './Dashboard.css';

export default function LineChart({ timeRange, setTimeRange }) {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      // Generate realistic metrics
      let labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      let placements = [120, 240, 480, 720, 950, 1200];
      let applications = [450, 900, 1800, 2400, 3100, 3800];
      let interviews = [180, 320, 640, 850, 1100, 1400];
      let offers = [90, 180, 360, 580, 780, 950];

      if (timeRange === 'Last 30 Days') {
        labels = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'];
        placements = [150, 320, 480, 610];
        applications = [500, 1100, 1500, 1800];
        interviews = [200, 450, 610, 750];
        offers = [110, 240, 380, 520];
      } else if (timeRange === '1 Year') {
        labels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        placements = [80, 120, 240, 400, 610, 850, 990, 1120, 1200, 1250, 1310, 1420];
        applications = [300, 480, 900, 1500, 2100, 2900, 3400, 3800, 4100, 4300, 4500, 4800];
        interviews = [120, 180, 320, 580, 850, 1100, 1300, 1450, 1550, 1600, 1650, 1720];
        offers = [60, 90, 180, 310, 480, 650, 780, 880, 950, 980, 1020, 1100];
      }

      const ctx = canvasRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            { label: 'Placed Students', data: placements, borderColor: '#10B981', backgroundColor: 'transparent', tension: 0.3, borderWidth: 3 },
            { label: 'Offers Issued', data: offers, borderColor: '#3B82F6', backgroundColor: 'transparent', tension: 0.3, borderWidth: 2.5 },
            { label: 'Interviews', data: interviews, borderColor: '#F59E0B', backgroundColor: 'transparent', tension: 0.3, borderWidth: 2 },
            { label: 'Applications', data: applications, borderColor: '#8b5cf6', backgroundColor: 'transparent', tension: 0.3, borderWidth: 2 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { 
            legend: { 
              position: 'bottom', 
              labels: { 
                boxWidth: 12, 
                padding: 15,
                font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' } 
              } 
            } 
          },
          scales: {
            y: { grid: { borderDash: [4, 4], color: '#f1f5f9' }, ticks: { font: { size: 10 } } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [timeRange]);

  return (
    <div className="chart-overview-card">
      <div className="chart-header-premium">
        <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Interactive Placement Overview</h3>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          style={{
            padding: '0.4rem 0.85rem', border: '1px solid var(--border)', borderRadius: '6px',
            fontSize: '0.8rem', fontWeight: 600, background: '#fff', outline: 'none', cursor: 'pointer'
          }}
        >
          <option value="Last 30 Days">Last 30 Days</option>
          <option value="6 Months">Last 6 Months</option>
          <option value="1 Year">1 Year</option>
        </select>
      </div>
      <div style={{ height: '320px', position: 'relative' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
