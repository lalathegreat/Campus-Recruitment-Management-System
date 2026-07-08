import React, { useState, useEffect, useRef } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import StudentNavbar from '../components/StudentNavbar';
import StudentKPICard from '../components/StudentKPICard';
import PlacementJourney from '../components/PlacementJourney';
import RadarChart from '../components/RadarChart';
import { Chart } from 'chart.js/auto';
import { 
  FiBookOpen, FiBriefcase, FiCalendar, FiAward, FiCheckCircle, 
  FiChevronRight, FiCpu, FiBookmark, FiSend, FiCheckSquare, FiEye 
} from 'react-icons/fi';
import '../components/StudentPortal.css';
import '../components/Dashboard.css';

// Mock datasets satisfying the reference image values exactly
const kpis = [
  { label: 'Profile Strength', value: '85%', subtext: 'Keep improving!', icon: <FiBookOpen />, color: 'purple', progress: 85 },
  { label: 'Applications', value: '18', subtext: '12 Applied | 6 In Progress', icon: <FiBriefcase />, color: 'green' },
  { label: 'Interviews', value: '4', subtext: '2 Upcoming | 2 Completed', icon: <FiCalendar />, color: 'blue' },
  { label: 'Assessments', value: '7', subtext: '5 Completed | 2 Pending', icon: <FiAward />, color: 'orange' },
  { label: 'Offers', value: '1', subtext: '1 New Offer', icon: <FiCheckCircle />, color: 'emerald' }
];

const interviewsList = [
  { company: 'Amazon', logo: '▲', position: 'SDE Intern', date: '24 May 2024', time: '10:00 AM', round: 'Technical Round' },
  { company: 'Microsoft', logo: '❖', position: 'Software Engineer', date: '25 May 2024', time: '2:00 PM', round: 'HR Round' },
  { company: 'Google', logo: '🌐', position: 'STEP Intern', date: '27 May 2024', time: '11:30 AM', round: 'Technical Round' },
  { company: 'TCS Digital', logo: '◼', position: 'Ninja', date: '28 May 2024', time: '9:00 AM', round: 'Coding Round' }
];

const recommendations = [
  { company: 'Google', logo: '🌐', role: 'Software Engineer Intern', location: 'Google • Bangalore', salary: '₹20 LPA', time: '2 days ago' },
  { company: 'Microsoft', logo: '❖', role: 'SDE Intern', location: 'Microsoft • Hyderabad', salary: '₹18 LPA', time: '3 days ago' },
  { company: 'Amazon', logo: '▲', role: 'Data Analyst Intern', location: 'Amazon • Bangalore', salary: '₹16 LPA', time: '5 days ago' },
  { company: 'Adobe', logo: 'A', role: 'Research Intern', location: 'Adobe • Noida', salary: '₹12 LPA', time: '1 week ago' }
];

const activities = [
  { desc: 'Application Submitted', detail: 'Google SDE Intern', time: '2 hours ago', icon: <FiSend />, color: 'blue' },
  { desc: 'Assessment Completed', detail: 'Microsoft SDE Intern', time: '1 day ago', icon: <FiCheckSquare />, color: 'green' },
  { desc: 'Interview Scheduled', detail: 'Amazon Data Analyst Intern', time: '2 days ago', icon: <FiCalendar />, color: 'purple' },
  { desc: 'Profile Viewed', detail: 'TCS Digital Profile', time: '3 days ago', icon: <FiEye />, color: 'cyan' },
  { desc: 'Offer Received', detail: 'Infosys System Engineer', time: '5 days ago', icon: <FiAward />, color: 'red' }
];

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [themeMode, setThemeMode] = useState('light');
  const [globalSearch, setGlobalSearch] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);

  // Chart refs
  const journeyChartRef = useRef(null);
  const statusChartRef = useRef(null);
  const journeyInstance = useRef(null);
  const statusInstance = useRef(null);

  // Initialize Line & Doughnut Charts
  useEffect(() => {
    // 1. Line Chart
    if (journeyChartRef.current) {
      if (journeyInstance.current) journeyInstance.current.destroy();

      const ctx = journeyChartRef.current.getContext('2d');
      journeyInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Score',
            data: [200, 310, 480, 560, 620, 746],
            borderColor: '#8B5CF6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            fill: true,
            tension: 0.3,
            borderWidth: 2.5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { max: 1000, min: 0, grid: { color: '#f1f5f9' }, ticks: { stepSize: 250 } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    // 2. Doughnut Chart
    if (statusChartRef.current) {
      if (statusInstance.current) statusInstance.current.destroy();

      const ctx = statusChartRef.current.getContext('2d');
      statusInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Applied', 'Shortlisted', 'Assessment', 'Rejected'],
          datasets: [{
            data: [12, 4, 2, 0],
            backgroundColor: ['#2563EB', '#10B981', '#F59E0B', '#EF4444'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          cutout: '70%'
        }
      });
    }

    return () => {
      if (journeyInstance.current) journeyInstance.current.destroy();
      if (statusInstance.current) statusInstance.current.destroy();
    };
  }, []);

  return (
    <div style={{
      display: 'flex', 
      minHeight: '100vh', 
      background: themeMode === 'light' ? '#f8fafc' : '#0f172a',
      color: themeMode === 'light' ? '#0f172a' : '#f8fafc',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      {/* Sidebar */}
      <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        {/* Navbar */}
        <StudentNavbar 
          themeMode={themeMode} 
          setThemeMode={setThemeMode} 
          globalSearch={globalSearch} 
          setGlobalSearch={setGlobalSearch} 
          setAiChatOpen={setAiChatOpen} 
          aiChatOpen={aiChatOpen} 
        />

        {/* Dashboard Body */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '70px' }}>
          
          {/* ROW 1: 5 KPI CARDS & PLACEMENT SCORE CARD */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1rem' }}>
            {kpis.map((kpi, idx) => (
              <StudentKPICard 
                key={idx}
                label={kpi.label}
                value={kpi.value}
                subtext={kpi.subtext}
                icon={kpi.icon}
                color={kpi.color}
                progress={kpi.progress}
              />
            ))}

            {/* Placement Score Card */}
            <div className="kpi-card-premium" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexDirection: 'row' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid #8B5CF6', display: 'flex', alignItems: 'center', justify: 'center' }}>
                <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#8B5CF6' }}>74.6%</span>
              </div>
              <div>
                <span className="kpi-title" style={{ display: 'block' }}>Placement Score</span>
                <strong style={{ fontSize: '1.25rem', display: 'block', color: 'var(--text-main)' }}>746 <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/1000</span></strong>
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#10B981' }}>Excellent</span>
              </div>
            </div>
          </section>

          {/* SECOND ROW: PLACEMENT PROGRESS | UPCOMING INTERVIEWS | AI INSIGHTS */}
          <section className="dashboard-grid-three-col">
            {/* Column 1: Placement Progress (Line Chart + Journey) */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Placement Progress</h3>
                <select style={{ padding: '0.3rem 0.6rem', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, background: '#fff' }}>
                  <option>This Year</option>
                </select>
              </div>

              {/* Step indicator */}
              <PlacementJourney />

              {/* Line chart */}
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', margin: '1rem 0 0.5rem' }}>Your Placement Journey</span>
              <div style={{ height: '170px', position: 'relative' }}>
                <canvas ref={journeyChartRef} />
                <span style={{ position: 'absolute', top: 5, right: 5, background: '#8B5CF6', color: '#fff', fontSize: '0.65rem', fontWeight: 'bold', padding: '0.15rem 0.35rem', borderRadius: '4px' }}>746</span>
              </div>
            </div>

            {/* Column 2: Upcoming Interviews */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Upcoming Interviews</h3>
                <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: '#2563EB', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); alert('View all interviews'); }}>View All</a>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                {interviewsList.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontSize: '1.1rem', border: '1px solid #cbd5e1' }}>{item.logo}</span>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '0.8rem', display: 'block' }}>{item.company}</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.position}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-main)', display: 'block' }}>{item.date}</span>
                      <span style={{ fontSize: '0.65rem', color: '#2563EB', fontWeight: 'bold', background: '#eff6ff', padding: '0.1rem 0.35rem', borderRadius: '4px' }}>{item.round}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="gradient-drive-btn" style={{ background: '#2563EB', borderColor: '#2563EB', marginTop: '1rem' }} onClick={() => alert('View interviews')}>
                View All Interviews
              </button>
            </div>

            {/* Column 3: AI Career Insights */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', justify: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  🤖 AI Career Insights
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                      <span>Top Skill to Focus</span>
                      <strong>System Design</strong>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill blue" style={{ width: '82%' }} />
                    </div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textAlign: 'right', marginTop: '0.15rem' }}>82% Demanded</span>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                      <span>Resume Match Score</span>
                      <strong>78%</strong>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill green" style={{ width: '78%' }} />
                    </div>
                  </div>

                  <div style={{ padding: '0.6rem', background: '#fff7ed', borderRadius: '8px', border: '1px solid #ffedd5', display: 'flex', alignItems: 'center', justify: 'space-between', cursor: 'pointer' }} onClick={() => alert('Action plan details!')}>
                    <div>
                      <span style={{ fontSize: '0.65rem', color: '#f97316', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>Next Best Step</span>
                      <strong style={{ fontSize: '0.8rem', color: '#ea580c' }}>Improve DSA Skills</strong>
                    </div>
                    <FiChevronRight style={{ color: '#ea580c' }} />
                  </div>
                </div>
              </div>

              <button className="gradient-drive-btn" style={{ background: '#6D28D9', borderColor: '#6D28D9', color: '#fff', marginTop: '1rem', display: 'flex', alignItems: 'center', justify: 'center', gap: '0.35rem' }} onClick={() => setAiChatOpen(true)}>
                <FiCpu /> Ask AI Assistant
              </button>
            </div>
          </section>

          {/* THIRD ROW: JOB RECOMMENDATIONS | SKILL RADAR | APPLICATION STATUS */}
          <section className="dashboard-grid-three-col">
            {/* Column 1: Job Recommendations */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Recent Job Recommendations</h3>
                <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: '#2563EB', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); alert('View all recommended jobs'); }}>View All</a>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {recommendations.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: idx < recommendations.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '6px', background: '#eff6ff', display: 'flex', alignItems: 'center', justify: 'center', fontSize: '1.15rem' }}>{item.logo}</span>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '0.85rem', display: 'block' }}>{item.role}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', color: '#10B981', background: '#d1fae5', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 700 }}>{item.salary}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.time}</span>
                      <FiBookmark style={{ cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => alert('Bookmarked!')} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Radar Chart */}
            <RadarChart />

            {/* Column 3: Application Status */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Application Status</h3>
                <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: '#2563EB', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); alert('View application details'); }}>View All</a>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
                <div style={{ height: '140px', width: '140px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <canvas ref={statusChartRef} />
                  <div style={{ position: 'absolute', textAlign: 'center' }}>
                    <strong style={{ fontSize: '1.25rem', display: 'block' }}>18</strong>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Total</span>
                  </div>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.75rem' }}>
                  <div><span style={{ color: '#2563EB', marginRight: '0.25rem' }}>●</span> Applied: 12 (66.7%)</div>
                  <div><span style={{ color: '#10B981', marginRight: '0.25rem' }}>●</span> Shortlisted: 4 (22.2%)</div>
                  <div><span style={{ color: '#F59E0B', marginRight: '0.25rem' }}>●</span> Assessment: 2 (11.1%)</div>
                  <div><span style={{ color: '#EF4444', marginRight: '0.25rem' }}>●</span> Rejected: 0 (0%)</div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM ROW: RECENT ACTIVITY (70%) | PLACEMENT DRIVE CARD (30%) */}
          <section className="dashboard-grid-three-col" style={{ gridTemplateColumns: '7fr 3fr' }}>
            
            {/* Recent Activity Timeline */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Recent Activity</h3>
              <div className="stretch-timeline">
                {activities.map((item, idx) => (
                  <div className="stretch-timeline-item" key={idx}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%', background: '#f8fafc',
                      border: '2px solid #2563EB', color: '#2563EB', display: 'flex',
                      alignItems: 'center', justify: 'center', fontSize: '0.9rem', marginBottom: '0.5rem',
                      zIndex: 1
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>{item.time}</span>
                      <strong style={{ fontSize: '0.8rem', color: 'var(--text-main)', display: 'block', marginTop: '0.15rem' }}>{item.desc}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scheduled Placement Drive Card */}
            <div className="gradient-drive-card">
              <div>
                <span className="gradient-drive-title">Scheduled Placement Drive</span>
                <h3 className="gradient-drive-company">Infosys</h3>
                <div className="gradient-drive-details">
                  <span>📅 6 June 2024</span>
                  <span>💻 Mode: Online Test</span>
                </div>
              </div>
              <button className="gradient-drive-btn" onClick={() => alert('Loading Infosys Drive Details...')}>
                View Drive Details →
              </button>
            </div>
          </section>

        </div>
      </div>

      {/* Chat Widget Copilot */}
      <ChatWidget isOpen={aiChatOpen} onClose={() => setAiChatOpen(false)} />

    </div>
  );
}
