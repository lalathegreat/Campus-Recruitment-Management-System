import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiUsers, FiCpu, FiServer, FiSettings, FiCheckSquare, FiAlertCircle
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Admin.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  users:    [4000, 4800, 5600, 6800, 7500, 8200, 9000, 9800, 10500, 11200, 12000, 12845],
  students: [3000, 3500, 4000, 4800, 5200, 5800, 6200, 6800, 7200, 7800, 8300, 8746],
  companies:[400,  500,  600,  700,  800,  850,  900,  950,  1000,  1100,  1150,  1248],
  apps:     [6000, 7500, 9000, 11000, 13000, 15000, 17000, 19000, 21000, 22000, 23500, 24389]
};

const DISTRIBUTION_DATA = {
  labels: ['Students', 'Recruiters', 'Placement Officers', 'Admins', 'Alumni'],
  values: [8746, 2156, 1254, 489, 200],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const SYSTEM_HEALTH = [
  { name: 'Database', status: 'Healthy', color: '#10B981' },
  { name: 'Server', status: 'Healthy', color: '#10B981' },
  { name: 'Storage', status: 'Healthy', color: '#10B981' },
  { name: 'API Services', status: 'Healthy', color: '#10B981' },
  { name: 'Email Service', status: 'Healthy', color: '#10B981' },
  { name: 'Backup Status', status: 'Healthy', color: '#10B981' },
  { name: 'Security', status: 'Healthy', color: '#10B981' },
  { name: 'Browser Support', status: 'Healthy', color: '#10B981' }
];

const LOGINS = [
  { name: 'Rahul Sharma', role: 'Student', time: '2 mins ago' },
  { name: 'Priya Patel',   role: 'Recruiter', time: '8 mins ago' },
  { name: 'Amit Verma',   role: 'Placement Officer', time: '15 mins ago' },
  { name: 'TechNova Solutions', role: 'Company', time: '30 mins ago' },
  { name: 'Neha Singh',   role: 'Student', time: '45 mins ago' },
  { name: 'Arjun Mehta',  role: 'Student', time: '1 hour ago' },
  { name: 'Karan Shah',   role: 'Recruiter', time: '2 hours ago' }
];

const RECENT_ACTIVITIES = [
  { activity: 'New student registered', user: 'Rahul Sharma', role: 'Student', action: 'Registration', time: '2 mins ago' },
  { activity: 'Company profile updated', user: 'TechNova Solutions', role: 'Recruiter', action: 'Update', time: '10 mins ago' },
  { activity: 'Job opening created', user: 'Priya Patel', role: 'Recruiter', action: 'Create', time: '15 mins ago' },
  { activity: 'Interview scheduled', user: 'Amit Verma', role: 'Placement Officer', action: 'Schedule', time: '25 mins ago' },
  { activity: 'Application shortlisted', user: 'Neha Singh', role: 'Placement Officer', action: 'Shortlist', time: '30 mins ago' },
  { activity: 'Offer letter generated', user: 'Oracle India', role: 'Recruiter', action: 'Generate', time: '45 mins ago' },
  { activity: 'Placement drive created', user: 'Admin User', role: 'Administrator', action: 'Create', time: '1 hour ago' },
  { activity: 'System backup completed', user: 'System', role: 'Automated', action: 'Backup', time: '2 hours ago' }
];

const APPS_STATUS = {
  labels: ['Applied', 'Shortlisted', 'Interview', 'Offered', 'Rejected'],
  values: [12846, 5432, 3856, 1724, 531],
  colors: ['#2563EB', '#10B981', '#F59E0B', '#6D28D9', '#EF4444']
};

const ANNOUNCEMENTS = [
  { name: 'Scheduled Maintenance', date: '15 May', desc: 'System will be under maintenance on 18 May 2025, 02:00 AM.', pri: 'Critical', bg: '#fee2e2', tc: '#ef4444' },
  { name: 'New Feature Released', date: '14 May', desc: 'AI Resume Analyzer v2.0 is now live.', pri: 'Info', bg: '#dbeafe', tc: '#2563EB' },
  { name: 'Placement Drive Update', date: '13 May', desc: 'Google Campus Drive 2025 registered.', pri: 'High', bg: '#fef3c7', tc: '#d97706' },
  { name: 'Security Update', date: '12 May', desc: 'Two-factor authentication is now mandatory.', pri: 'High', bg: '#fef3c7', tc: '#d97706' }
];

const TOP_COMPANIES = {
  labels: ['Google', 'Microsoft', 'Amazon', 'Adobe', 'Infosys'],
  values: [486, 382, 356, 298, 245]
};

const DEPARTMENTS = {
  labels: ['Engineering', 'Technology', 'Analytics', 'Marketing', 'Finance', 'Human Resources', 'Design', 'Sales'],
  values: [1256, 856, 456, 298, 196, 102, 87, 65]
};

const QUICK_ACTIONS = [
  { title: 'Add New User', desc: 'Create new user account', icon: '👤', bg: '#ede9fe' },
  { title: 'Add New Company', desc: 'Register new company', icon: '🏢', bg: '#eff6ff' },
  { title: 'Create Job Opening', desc: 'Post a new job', icon: '💼', bg: '#fee2e2' },
  { title: 'Manage Drives', desc: 'Create / manage drives', icon: '📅', bg: '#d1fae5' },
  { title: 'System Settings', desc: 'Configure platform settings', icon: '⚙️', bg: '#fef3c7' },
  { title: 'Generate Report', desc: 'Download system reports', icon: '📈', bg: '#e0f2fe' },
  { title: 'View Audit Logs', desc: 'Monitor system activities', icon: '📋', bg: '#faf5ff' },
  { title: 'Backup Now', desc: 'Run system backup', icon: '☁️', bg: '#ffe4e6' }
];

/* ═══ HELPERS ════════════════════════════════════════════════ */
function AnimNum({ target }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[^0-9.]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setD(target); return; }
    let cur = 0; const steps = 28; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setD(target); }
      else setD(Math.floor(cur).toLocaleString());
    }, 600 / steps);
    return () => clearInterval(t);
  }, [target]);
  return <>{d}</>;
}

function roleBadgeClass(r) {
  const badges = { Student: 'role-badge-student', Recruiter: 'role-badge-admin', 'Placement Officer': 'role-badge-tpo', Administrator: 'role-badge-admin', Company: 'role-badge-tpo' };
  return badges[r] || 'role-badge-student';
}

/* ═══ KPI CARD ════════════════════════════════════════════ */
function KPICard({ label, value, sub, positive = true, icon, iconBg }) {
  return (
    <div className="kpi-card-premium">
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div style={{ width:36, height:36, borderRadius:9, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem' }}>{icon}</div>
      </div>
      <div className="kpi-value-premium"><AnimNum target={value} /></div>
      <div style={{ fontSize:'.72rem', fontWeight:600, color: positive ? '#10B981' : '#EF4444', marginTop:'.15rem' }}>
        {positive ? '↑' : '↓'} {sub} vs last month
      </div>
    </div>
  );
}

/* ═══ PLATFORM OVERVIEW LINE CHART ════════════════════════ */
function PlatformChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          { label: 'Users',        data: OVERVIEW_DATA.users,    borderColor: '#6D28D9', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Students',     data: OVERVIEW_DATA.students, borderColor: '#2563EB', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Companies',    data: OVERVIEW_DATA.companies,borderColor: '#10B981', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Applications', data: OVERVIEW_DATA.apps,     borderColor: '#F59E0B', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'start', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 25000 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Platform Overview</h3>
        <select style={{ padding: '.2rem .4rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.71rem', background: '#fff' }}>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ height: 200 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ USER DISTRIBUTION DOUGHNUT CHART ════════════════════ */
function DistributionChart() {
  const ref = useRef(null); const inst = useRef(null);
  const total = DISTRIBUTION_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: DISTRIBUTION_DATA.labels, datasets: [{ data: DISTRIBUTION_DATA.values, backgroundColor: DISTRIBUTION_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '1rem' }}>User Distribution</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total Users</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {DISTRIBUTION_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: DISTRIBUTION_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{DISTRIBUTION_DATA.values[i]} ({((DISTRIBUTION_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ APPLICATIONS BY STATUS DOUGHNUT CHART ═══════════════ */
function AppsStatusChart() {
  const ref = useRef(null); const inst = useRef(null);
  const total = APPS_STATUS.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: APPS_STATUS.labels, datasets: [{ data: APPS_STATUS.values, backgroundColor: APPS_STATUS.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Applications by Status</h3>
        <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 120, height: 120, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.25rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize: '.55rem', color: 'var(--text-muted)' }}>Total Applications</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
          {APPS_STATUS.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: APPS_STATUS.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{APPS_STATUS.values[i]} ({((APPS_STATUS.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ TOP COMPANIES BAR CHART ═════════════════════════════ */
function TopCompaniesChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: TOP_COMPANIES.labels,
        datasets: [{ data: TOP_COMPANIES.values, backgroundColor: '#6D28D9', borderRadius: 4 }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { grid: { color: '#f1f5f9' } }, y: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Companies</h3>
        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ DEPARTMENTS BAR CHART ═══════════════════════════════ */
function DepartmentChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: DEPARTMENTS.labels,
        datasets: [{ data: DEPARTMENTS.values, backgroundColor: '#2563EB', borderRadius: 4 }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { grid: { color: '#f1f5f9' } }, y: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Job Openings by Department</h3>
        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ USER GROWTH VERTICAL BAR CHART ══════════════════════ */
function UserGrowthChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: MONTHS,
        datasets: [{ data: [120, 200, 150, 300, 250, 400, 350, 450, 500, 600, 550, 750], backgroundColor: '#10B981', borderRadius: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>User Growth</h3>
        <select style={{ padding: '.2rem .4rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.71rem', background: '#fff' }}>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ RECENT ACTIVITIES TABLE ═════════════════════════════ */
function RecentActivitiesTable({ data }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER = 8;
  const filtered = data.filter(a => a.user.toLowerCase().includes(search.toLowerCase()) || a.activity.toLowerCase().includes(search.toLowerCase()));
  const paged = filtered.slice((page - 1) * PER, page * PER);

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Activities</h3>
        <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search activities..."
              style={{ padding: '.3rem .7rem .3rem 1.8rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.75rem', outline: 'none', width: 150 }} />
            <FiSearch style={{ position: 'absolute', left: '.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '.8rem' }} />
          </div>
          <a href="#" style={{ fontSize: '.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="admin-activity-table">
          <thead><tr>
            <th>Activity</th><th>User</th><th>Role</th><th>Action</th><th>Time</th>
          </tr></thead>
          <tbody>
            {paged.map((a, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700 }}>{a.activity}</td>
                <td>{a.user}</td>
                <td><span className={roleBadgeClass(a.role)}>{a.role}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{a.action}</td>
                <td style={{ color: 'var(--text-muted)' }}>{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ ADD USER MODAL ══════════════════════════════════════ */
function AddUserModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [email, setEmail] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, role, email });
    setName('');
    setEmail('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Add New User</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Amit Kumar"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. amit@college.edu"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>System Role</label>
            <select value={role} onChange={e => setRole(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Student</option><option>Recruiter</option><option>Placement Officer</option><option>Administrator</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-add-new-dropdown" style={{ flex: 1, justifyContent: 'center' }}>Save User</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function ADNavbar({ search, setSearch, theme, setTheme, onAddClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Admin Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Monitor platform performance and manage system operations.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search users, students, companies..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-add-new-dropdown" onClick={onAddClick}><FiPlus size={14}/> Add New</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>23</span>
          </span>
          <span style={{ position: 'relative' }}>
            <FiMessageSquare />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>7</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>
        <div style={{ position: 'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display: 'flex', alignItems: 'center', gap: '.35rem', cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AD</div>
            <FiChevronDown style={{ fontSize: '.85rem', color: 'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position: 'absolute', right: 0, top: '110%', width: 148, background: '#fff', border: '1px solid var(--border)', borderRadius: 6, boxShadow: 'var(--shadow-md)', zIndex: 1000, overflow: 'hidden' }}>
              <a href="#" style={{ display: 'block', padding: '.45rem 1rem', fontSize: '.78rem', color: 'var(--text-main)', textDecoration: 'none' }} onClick={() => setOpen(false)}>My Profile</a>
              <a href="/login" style={{ display: 'block', padding: '.45rem 1rem', fontSize: '.78rem', color: '#EF4444', textDecoration: 'none', borderTop: '1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function AdminDashboard() {
  const [activeTab,    setActiveTab]    = useState('dashboard');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [usersCount,   setUsersCount]   = useState(12845);
  const [studentCount, setStudentCount] = useState(8746);
  const [compCount,    setCompCount]    = useState(1248);
  const [actList,      setActList]      = useState(RECENT_ACTIVITIES);
  const [isModalOpen,  setIsModalOpen]  = useState(false);

  const kpis = [
    { label: 'Total Users',      value: usersCount,   sub: '15.2%', positive: true, icon: '👤', iconBg: '#ede9fe' },
    { label: 'Students',         value: studentCount, sub: '13.8%', positive: true, icon: '👨‍🎓', iconBg: '#cffafe' },
    { label: 'Companies',        value: compCount,    sub: '10.6%', positive: true, icon: '🏢', iconBg: '#d1fae5' },
    { label: 'Job Openings',     value: '2,356',      sub: '18.4%', positive: true, icon: '💼', iconBg: '#fef3c7' },
    { label: 'Applications',     value: '24,389',     sub: '21.3%', positive: true, icon: '📁', iconBg: '#fee2e2' },
    { label: 'Placement Drives', value: '156',        sub: '9.7%',  positive: true, icon: '📅', iconBg: '#e0f2fe' }
  ];

  const handleAddUser = newUser => {
    setUsersCount(c => c + 1);
    if (newUser.role === 'Student') setStudentCount(s => s + 1);
    const newAct = {
      activity: `New user ${newUser.name} created`,
      user: newUser.name,
      role: newUser.role,
      action: 'Create',
      time: 'Just now'
    };
    setActList([newAct, ...actList]);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} mode="admin" />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <ADNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onAddClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Platform Overview | User Distribution | System Health | Recent Logins */}
          <section className="admin-grid-four-col">
            <PlatformChart />
            <DistributionChart />
            {/* System Health */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>System Health</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {SYSTEM_HEALTH.map(s => (
                  <div key={s.name} style={{ display: 'flex', alignItems: 'center', justify: 'space-between', fontSize: '0.74rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <FiServer style={{ color: 'var(--text-muted)' }} />
                      <strong style={{ color: 'var(--text-main)' }}>{s.name}</strong>
                    </div>
                    <span className="status-badge-healthy">{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Logins */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justify: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Logins</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
                {LOGINS.slice(0, 5).map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.74rem' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#ede9fe', color: '#6D28D9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.65rem' }}>
                      {l.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.name}</strong>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{l.time}</span>
                    </div>
                    <span className="role-badge-admin" style={{ padding: '0.1rem 0.3rem', fontSize: '0.6rem' }}>{l.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROW 3 — Recent Activities Table | Applications Status | System Announcements */}
          <section className="admin-grid-three-col">
            <RecentActivitiesTable data={actList} />
            <AppsStatusChart />
            {/* System Announcements */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>System Announcements</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {ANNOUNCEMENTS.map((a, i) => (
                  <div key={i} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '0.55rem' }}>
                    <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '0.76rem' }}>{a.name}</strong>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{a.date}</span>
                    </div>
                    <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', margin: 0 }}>{a.desc}</p>
                    <span style={{ display: 'inline-block', padding: '0.08rem 0.35rem', background: a.bg, color: a.tc, fontSize: '0.6rem', fontWeight: 700, borderRadius: 4, marginTop: '0.25rem' }}>{a.pri}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROW 4 — Top Companies | Job Openings Dept | User Growth | Quick Actions */}
          <section className="admin-grid-four-col">
            <TopCompaniesChart />
            <DepartmentChart />
            <UserGrowthChart />
            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {QUICK_ACTIONS.map((a, i) => (
                  <div key={i} className="assess-action-card"
                    onClick={() => {
                      if (a.title === 'Add New User') setIsModalOpen(true);
                      else alert(`${a.title} flow...`);
                    }}>
                    <span style={{ fontSize: '1.2rem', background: a.bg, width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '.3rem' }}>{a.icon}</span>
                    <strong style={{ fontSize: '0.72rem', color: 'var(--text-main)', display: 'block' }}>{a.title}</strong>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{a.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>

      <AddUserModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddUser} />
    </div>
  );
}
