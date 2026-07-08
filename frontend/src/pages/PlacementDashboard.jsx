import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import KPICard from '../components/KPICard';
import LineChart from '../components/LineChart';
import DoughnutChart from '../components/DoughnutChart';
import Table from '../components/Table';
import InterviewCard from '../components/InterviewCard';
import NotificationCard from '../components/NotificationCard';
import CompanyCard from '../components/CompanyCard';
import Calendar from '../components/Calendar';
import FunnelChart from '../components/FunnelChart';
import ActivityTimeline from '../components/ActivityTimeline';
import ChatWidget from '../components/ChatWidget';
import '../components/Dashboard.css';

// Mock datasets matching the reference image values exactly
const kpis = [
  { label: 'Total Students', value: '8,426', change: '▲ 12.4% Registered Students', icon: '🎓', color: 'blue' },
  { label: 'Active Companies', value: '146', change: '▲ 8.3% Hiring Companies', icon: '🏢', color: 'green' },
  { label: 'Open Positions', value: '387', change: '▲ 18.7% Active Job Openings', icon: '💼', color: 'purple' },
  { label: 'Students Placed', value: '5,218', change: '▲ 16.5% Placement Rate 82%', icon: '🏆', color: 'emerald' },
  { label: 'Pending Applications', value: '1,847', change: 'Review Required', icon: '📄', color: 'orange' },
  { label: 'Upcoming Interviews', value: '94', change: 'Today', icon: '📅', color: 'red' }
];

const jobs = [
  { company: 'Google', logo: '🌐', position: 'Software Engineer', package: '₹24 LPA', location: 'Bangalore', applications: 320, deadline: '25 May 2024', status: 'Active' },
  { company: 'Microsoft', logo: '❖', position: 'SDE Intern', package: '₹18 LPA', location: 'Hyderabad', applications: 234, deadline: '20 May 2024', status: 'Active' },
  { company: 'Amazon', logo: '▲', position: 'Data Analyst', package: '₹16 LPA', location: 'Bangalore', applications: 278, deadline: '18 May 2024', status: 'Active' },
  { company: 'Infosys', logo: '◆', position: 'System Engineer', package: '₹8.5 LPA', location: 'Pune', applications: 410, deadline: '30 May 2024', status: 'Active' },
  { company: 'Deloitte', logo: 'D', position: 'Analyst', package: '₹7.6 LPA', location: 'Hyderabad', applications: 189, deadline: '22 May 2024', status: 'Active' }
];

const interviews = [
  { name: 'Riya Sharma', company: 'Google', logo: '🌐', time: '10:00 AM', type: 'Technical', round: 'Technical Round', photo: 'RS' },
  { name: 'Arjun Patel', company: 'Microsoft', logo: '❖', time: '11:30 AM', type: 'HR', round: 'HR Round', photo: 'AP' },
  { name: 'Sneha Iyer', company: 'Amazon', logo: '▲', time: '02:00 PM', type: 'Technical', round: 'Technical Round', photo: 'SI' },
  { name: 'Rahul Mehta', company: 'TCS', logo: '◼', time: '04:30 PM', type: 'Managerial', round: 'Managerial Round', photo: 'RM' }
];

const hiringCompanies = [
  { name: 'Google', logo: '🌐', openJobs: 12, studentsHired: 56, avgPackage: '24 LPA' },
  { name: 'Microsoft', logo: '❖', openJobs: 8, studentsHired: 48, avgPackage: '22 LPA' },
  { name: 'Amazon', logo: '▲', openJobs: 15, studentsHired: 42, avgPackage: '20 LPA' },
  { name: 'Infosys', logo: '◆', openJobs: 42, studentsHired: 38, avgPackage: '8.5 LPA' },
  { name: 'TCS', logo: '◼', openJobs: 56, studentsHired: 32, avgPackage: '7.2 LPA' }
];

const notifications = [
  { text: 'New job posted by Google', time: '2 min ago', type: 'job', unread: true },
  { text: 'Interview scheduled for Riya Sharma', time: '15 min ago', type: 'interview', unread: true },
  { text: 'Resume of Arjun Patel approved', time: '2 hrs ago', type: 'approved', unread: false },
  { text: 'Offer accepted by Sneha Iyer', time: '2 hrs ago', type: 'offer', unread: false },
  { text: 'Accenture is visiting on 24 May', time: '3 hrs ago', type: 'drive', unread: false }
];

const activities = [
  { desc: 'Ananya Singh applied for Software Engineer position', time: '2 min ago' },
  { desc: 'Google shortlisted Riya Sharma for Technical round', time: '10 min ago' },
  { desc: 'Arjun Patel uploaded updated resume PDF', time: '20 min ago' },
  { desc: 'Microsoft scheduled a new placement drive', time: '1 hr ago' },
  { desc: 'Sneha Iyer completed interview with Amazon', time: '2 hrs ago' },
  { desc: 'Admin approved new company registration request', time: '3 hrs ago' }
];

const calendarEvents = {
  '5': { company: 'Google', type: 'Coding Test', time: '10:00 AM' },
  '12': { company: 'Microsoft', type: 'System Design', time: '11:00 AM' },
  '18': { company: 'Amazon', type: 'Interview Dates', time: '09:00 AM' },
  '24': { company: 'TCS', type: 'Company Visits', time: '11:30 AM' }
};

export default function PlacementDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [themeMode, setThemeMode] = useState('light');
  const [timeRange, setTimeRange] = useState('6 Months');
  const [globalSearch, setGlobalSearch] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(true); // Default open/docked in the bottom-right grid
  const [showDriveModal, setShowDriveModal] = useState(false);
  const [driveName, setDriveName] = useState('');
  const [driveDate, setDriveDate] = useState('');

  const handleCreateDriveSubmit = (e) => {
    e.preventDefault();
    if (!driveName || !driveDate) return;
    alert(`Placement Drive "${driveName}" created successfully for ${driveDate}!`);
    setShowDriveModal(false);
    setDriveName('');
    setDriveDate('');
  };

  return (
    <div style={{
      display: 'flex', 
      minHeight: '100vh', 
      background: themeMode === 'light' ? '#f8fafc' : '#0f172a',
      color: themeMode === 'light' ? '#0f172a' : '#f8fafc',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      {/* Sidebar Component */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        {/* Navbar Component */}
        <Navbar 
          themeMode={themeMode} 
          setThemeMode={setThemeMode} 
          globalSearch={globalSearch} 
          setGlobalSearch={setGlobalSearch} 
          setAiChatOpen={setAiChatOpen} 
          aiChatOpen={aiChatOpen} 
        />

        {/* Scrollable Dashboard Body */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '70px' }}>
          
          {/* ROW 1: KPI CARDS */}
          <section className="kpi-row">
            {kpis.map((kpi, idx) => (
              <KPICard 
                key={idx}
                label={kpi.label}
                value={kpi.value}
                change={kpi.change}
                icon={kpi.icon}
                color={kpi.color}
              />
            ))}
          </section>

          {/* ROW 2: LINE CHART | AI INSIGHTS | INTERVIEWS TIMELINE (3-COLUMNS SPLIT) */}
          <section className="dashboard-grid-three-col">
            {/* Column 1: Placement Overview */}
            <LineChart timeRange={timeRange} setTimeRange={setTimeRange} />

            {/* Column 2: AI Insights */}
            <div className="ai-insights-premium">
              <div>
                <h3 className="ai-insights-title">✨ AI Placement Insights</h3>
                <ul className="ai-insights-list">
                  <li className="ai-insights-item">
                    <span>Highest Hiring Sector</span>
                    <strong>Full Stack Development</strong>
                  </li>
                  <li className="ai-insights-item">
                    <span>Most In-demand Skill</span>
                    <strong>JavaScript</strong>
                  </li>
                  <li className="ai-insights-item">
                    <span>Resume Completion Rate</span>
                    <strong>68% (Improve by 15%)</strong>
                  </li>
                  <li className="ai-insights-item">
                    <span>Interview Success Prediction</span>
                    <strong>75% Likely to receive offer</strong>
                  </li>
                  <li className="ai-insights-item">
                    <span>Top Hiring Company</span>
                    <strong>Google (56 offers)</strong>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => setAiChatOpen(true)}
                style={{
                  width: '100%', padding: '0.65rem', border: 'none', borderRadius: '8px', background: '#2563EB',
                  color: '#fff', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: '0.2s', marginTop: '1rem'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#1d4ed8'}
                onMouseLeave={e => e.currentTarget.style.background = '#2563EB'}>
                View AI Recommendations
              </button>
            </div>

            {/* Column 3: Upcoming Interviews */}
            <InterviewCard data={interviews} />
          </section>

          {/* ROW 3: RECENT JOBS TABLE | PROGRESS DOUGHNUT | NOTIFICATIONS CARD (3-COLUMNS SPLIT) */}
          <section className="dashboard-grid-three-col">
            {/* Column 1: Table */}
            <Table data={jobs} />

            {/* Column 2: Placement Progress */}
            <DoughnutChart type="progress" title="Placement Progress" />

            {/* Column 3: Notifications */}
            <NotificationCard data={notifications} />
          </section>

          {/* ROW 4: CORPORATE PARTNERS & BRANCH CHART | CALENDAR & FUNNEL | AI ASSISTANT CARD (3-COLUMNS SPLIT) */}
          <section className="dashboard-grid-three-col">
            
            {/* Column 1: Partners + Branch Distribution */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Top Hiring Companies</h3>
                <div className="hiring-companies-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
                  {hiringCompanies.map((c, index) => (
                    <CompanyCard 
                      key={index}
                      name={c.name}
                      logo={c.logo}
                      openJobs={c.openJobs}
                      studentsHired={c.studentsHired}
                      avgPackage={c.avgPackage}
                    />
                  ))}
                </div>
              </div>
              <DoughnutChart type="branch" title="Branch-wise Placement" />
            </div>

            {/* Column 2: Funnel + Calendar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <FunnelChart />
              <Calendar events={calendarEvents} />
            </div>

            {/* Column 3: AI Assistant Chat Widget (Docked Inline Card Grid) */}
            <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', minHeight: '380px', boxShadow: 'var(--shadow-sm)' }}>
              {/* Header */}
              <div style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)', color: '#ffffff', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>AI Assistant</strong>
                  <div style={{ fontSize: '0.65rem', color: '#bfdbfe' }}>Online • Copilot Active</div>
                </div>
                <button style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => alert('Feature details')}>+</button>
              </div>

              {/* Chat Body & Input */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
                <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="chat-bubble ai">
                    Hi Arjun! I'm your AI placement assistant. How can I help you today?
                  </div>
                </div>

                {/* Preset Prompt Buttons */}
                <div style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', background: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
                    <button className="chat-suggested-pill" onClick={() => alert('Analyzing Placement Performance')}>Analyze performance</button>
                    <button className="chat-suggested-pill" onClick={() => alert('Scanning High-Risk Profiles')}>Find high-risk students</button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem' }}>
                    <button className="chat-suggested-pill" onClick={() => alert('Generating TPO reports')}>Generate report</button>
                    <button className="chat-suggested-pill" onClick={() => alert('Recommending Candidates')}>Recommend top students</button>
                  </div>
                </div>

                {/* Form Input */}
                <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }} style={{ padding: '0.75rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', background: '#ffffff' }}>
                  <input type="text" placeholder="Ask me anything..." style={{ flex: 1, padding: '0.45rem', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.8rem', outline: 'none' }} />
                  <button type="submit" style={{ padding: '0.45rem 0.85rem', background: '#2563EB', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>Send</button>
                </form>
              </div>
            </div>

          </section>

          {/* ROW 5: STRETCH LATEST ACTIVITIES TIMELINE */}
          <ActivityTimeline data={activities} />

        </div>
      </div>

      {/* CREATE DRIVE MODAL */}
      {showDriveModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '450px' }}>
            <h3 style={{ marginBottom: '1.25rem' }}>Launch Placement Drive</h3>
            <form onSubmit={handleCreateDriveSubmit}>
              <div className="form-group">
                <label className="form-label">Drive Identifier Name</label>
                <input type="text" className="form-control" required placeholder="e.g. Google Summer Hiring 2026" value={driveName} onChange={e => setDriveName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Start Target Date</label>
                <input type="date" className="form-control" required value={driveDate} onChange={e => setDriveDate(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Initialize</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowDriveModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
