import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMail, FiCalendar, FiSettings, FiCheckSquare,
  FiFilter, FiMoreVertical, FiChevronLeft, FiChevronRight, FiArchive,
  FiFolder, FiActivity
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Notifications.css';

/* ═══ SAMPLE NOTIFICATIONS DATA ═════════════════════════════ */
const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Application Received',
    desc: 'Rahul Sharma has applied for Software Engineer role at Google.',
    time: '10:30 AM',
    date: '15 May 2025, 10:30 AM',
    category: 'New Application',
    icon: '👤',
    iconBg: '#ede9fe',
    unread: true,
    important: false,
    mention: false,
    details: {
      candidate: 'Rahul Sharma',
      role: 'Software Engineer',
      company: 'Google',
      appliedOn: '15 May 2025, 10:30 AM',
      appId: 'APP-2025-15842'
    }
  },
  {
    id: 2,
    title: 'New Company Registered',
    desc: 'Tech Mahindra has registered on the platform.',
    time: '09:45 AM',
    date: '15 May 2025, 09:45 AM',
    category: 'Company Registration',
    icon: '🏢',
    iconBg: '#d1fae5',
    unread: true,
    important: false,
    mention: false,
    details: {
      candidate: 'N/A',
      role: 'Partner Company',
      company: 'Tech Mahindra',
      appliedOn: '15 May 2025, 09:45 AM',
      appId: 'COMP-2025-0814'
    }
  },
  {
    id: 3,
    title: 'New Job Opening Posted',
    desc: 'Microsoft posted a new job opening for Data Analyst.',
    time: '09:15 AM',
    date: '15 May 2025, 09:15 AM',
    category: 'Job Opening',
    icon: '💼',
    iconBg: '#fef3c7',
    unread: true,
    important: true,
    mention: false,
    details: {
      candidate: 'N/A',
      role: 'Data Analyst',
      company: 'Microsoft',
      appliedOn: '15 May 2025, 09:15 AM',
      appId: 'JOB-2025-9981'
    }
  },
  {
    id: 4,
    title: 'Interview Scheduled',
    desc: 'Interview scheduled with Priya Patel on 16 May 2025.',
    time: 'Yesterday',
    date: '14 May 2025, 03:00 PM',
    category: 'Interview Schedule',
    icon: '📅',
    iconBg: '#fce7f3',
    unread: true,
    important: true,
    mention: false,
    details: {
      candidate: 'Priya Patel',
      role: 'SDE Intern',
      company: 'Microsoft',
      appliedOn: '14 May 2025, 03:00 PM',
      appId: 'INT-2025-0211'
    }
  },
  {
    id: 5,
    title: 'Resume Shortlisted',
    desc: "Aman Verma's resume has been shortlisted by Amazon.",
    time: 'Yesterday',
    date: '14 May 2025, 11:30 AM',
    category: 'Resume Shortlist',
    icon: '📄',
    iconBg: '#dbeafe',
    unread: true,
    important: false,
    mention: false,
    details: {
      candidate: 'Aman Verma',
      role: 'Data Engineer',
      company: 'Amazon',
      appliedOn: '14 May 2025, 11:30 AM',
      appId: 'APP-2025-9912'
    }
  },
  {
    id: 6,
    title: 'Upcoming Placement Drive',
    desc: 'Google Placement Drive 2025 starts on 20 May 2025.',
    time: '14 May 2025',
    date: '14 May 2025, 10:00 AM',
    category: 'Placement Drive',
    icon: '⚠',
    iconBg: '#fee2e2',
    unread: false,
    important: true,
    mention: false,
    details: {
      candidate: 'All Candidates',
      role: 'STEP Internship',
      company: 'Google',
      appliedOn: '14 May 2025, 10:00 AM',
      appId: 'DRIVE-2025-101'
    }
  },
  {
    id: 7,
    title: 'You were mentioned',
    desc: 'Priya Patel mentioned you in a comment.',
    time: '13 May 2025',
    date: '13 May 2025, 04:30 PM',
    category: 'Mention',
    icon: '💬',
    iconBg: '#ede9fe',
    unread: true,
    important: false,
    mention: true,
    details: {
      candidate: 'Priya Patel',
      role: 'IT Engineering',
      company: 'TalentBridge Platform',
      appliedOn: '13 May 2025, 04:30 PM',
      appId: 'MNT-198302'
    }
  },
  {
    id: 8,
    title: 'New Announcement',
    desc: 'Orientation session for 2025 batch on 18 May 2025.',
    time: '12 May 2025',
    date: '12 May 2025, 11:00 AM',
    category: 'Announcement',
    icon: '🔔',
    iconBg: '#fef3c7',
    unread: false,
    important: false,
    mention: false,
    details: {
      candidate: 'All Students',
      role: 'TPO Presentation',
      company: 'TalentBridge AI',
      appliedOn: '12 May 2025, 11:00 AM',
      appId: 'ANN-2025-001'
    }
  }
];

const OVERVIEW_CHART = {
  labels: ['Applications', 'Interviews', 'Drives', 'Jobs', 'Others'],
  values: [40, 28, 24, 20, 16],
  colors: ['#6D28D9', '#2563EB', '#10B981', '#F59E0B', '#EF4444']
};

const ACTIVITIES = [
  { text: '5 new applications received', time: '10:30 AM', color: '#6D28D9' },
  { text: '2 interviews scheduled', time: '09:45 AM', color: '#2563EB' },
  { text: '1 placement drive updated', time: 'Yesterday', color: '#10B981' },
  { text: '3 resumes shortlisted', time: 'Yesterday', color: '#F59E0B' },
];

/* ═══ ANIMATED COUNTER ════════════════════════════════════ */
function AnimNum({ target }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[,%]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setD(target); return; }
    let cur = 0; const steps = 30; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setD(target); }
      else setD(Math.floor(cur).toLocaleString());
    }, 600 / steps);
    return () => clearInterval(t);
  }, [target]);
  return <>{d}</>;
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

/* ═══ OVERVIEW DOUGHNUT ═══════════════════════════════════ */
function OverviewDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = OVERVIEW_CHART.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:OVERVIEW_CHART.labels, datasets:[{ data:OVERVIEW_CHART.values, backgroundColor:OVERVIEW_CHART.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'62%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem' }}>Notification Overview</h3>
      <div style={{ display:'flex', gap:'1.25rem', alignItems:'center' }}>
        <div style={{ width:120, height:120, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.3rem' }}>{total}</strong>
            <span style={{ fontSize:'.56rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.72rem', display:'flex', flexDirection:'column', gap:'.32rem' }}>
          {OVERVIEW_CHART.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:OVERVIEW_CHART.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{OVERVIEW_CHART.values[i]} ({((OVERVIEW_CHART.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function NTNavbar({ search, setSearch, theme, setTheme, onMarkAllRead }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Notifications</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Stay updated with important alerts and activities.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth:340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search notifications, alerts, updates..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display:'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-notif-secondary" style={{ padding: '0.38rem 0.85rem', fontSize: '0.78rem' }} onClick={onMarkAllRead}>
          <FiCheckSquare size={13} /> Mark all as read
        </button>
        <button className="chat-btn-icon" onClick={() => alert('Opening notifications settings...')}><FiSettings size={15} /></button>
        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justify:'center', color:'#fff', fontSize:'0.6rem', fontWeight:700 }}>23</span>
          </span>
          <span style={{ position:'relative' }}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justify:'center', color:'#fff', fontSize:'0.6rem', fontWeight:700 }}>8</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>
        <div style={{ position:'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#2563EB', color:'#fff', display:'flex', alignItems:'center', justify:'center', fontWeight:700, fontSize:'0.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize:'.85rem', color:'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position:'absolute', right:0, top:'110%', width:148, background:'#fff', border:'1px solid var(--border)', borderRadius:6, boxShadow:'var(--shadow-md)', zIndex:1000, overflow:'hidden' }}>
              <a href="#" style={{ display:'block', padding:'.45rem 1rem', fontSize:'.78rem', color:'var(--text-main)', textDecoration:'none' }} onClick={() => setOpen(false)}>My Profile</a>
              <a href="/login" style={{ display:'block', padding:'.45rem 1rem', fontSize:'.78rem', color:'#EF4444', textDecoration:'none', borderTop:'1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function NotificationsDashboard() {
  const [activeTab,    setActiveTab]    = useState('notifications');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [selectedId,   setSelectedId]   = useState(1);
  const [notifications,setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filterTab,    setFilterTab]    = useState('All');

  const selectedNotif = notifications.find(n => n.id === selectedId) || notifications[0];

  const handleMarkRead = id => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  // Filter notifications list
  const filteredNotifs = notifications.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) ||
                          n.desc.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filterTab === 'Unread') return n.unread;
    if (filterTab === 'Important') return n.important;
    if (filterTab === 'Mentions') return n.mention;
    return true;
  });

  const unreadCount = notifications.filter(n => n.unread).length;
  const importantCount = notifications.filter(n => n.important).length;
  const mentionsCount = notifications.filter(n => n.mention).length;

  const kpis = [
    { label:'Total Notifications',   value:'128', sub:'18.2%', positive:true,  icon:'🔔', iconBg:'#ede9fe' },
    { label:'Unread Notifications',  value:unreadCount, sub:'12.5%', positive:true,  icon:'✉',  iconBg:'#dbeafe' },
    { label:'This Week',             value:'45',  sub:'9.3%',  positive:true,  icon:'✅', iconBg:'#d1fae5' },
    { label:'Important',             value:importantCount, sub:'-8.7%', positive:false, icon:'⚠',  iconBg:'#fef3c7' },
    { label:'Today',                 value:'8',   sub:'5.6%',  positive:true,  icon:'📅', iconBg:'#fce7f3' },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <NTNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onMarkAllRead={handleMarkAllRead} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Left List | Center Details | Right panel */}
          <section className="notifications-grid">
            
            {/* LEFT PANEL: Notification List */}
            <div className="notif-left-panel">
              <div className="notif-panel-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '0.98rem', fontWeight: 800 }}>
                    All Notifications
                    <span style={{ background: '#6D28D9', color: '#fff', fontSize: '0.72rem', padding: '0.15rem 0.45rem', borderRadius: '12px', marginLeft: '0.4rem' }}>{unreadCount}</span>
                  </h3>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button className="btn-notif-secondary" style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}><FiFilter size={11} /> Filter</button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiMoreVertical /></button>
                  </div>
                </div>
              </div>

              <div className="notif-tabs">
                <button className={`notif-tab ${filterTab === 'All' ? 'active' : ''}`} onClick={() => setFilterTab('All')}>
                  All
                </button>
                <button className={`notif-tab ${filterTab === 'Unread' ? 'active' : ''}`} onClick={() => setFilterTab('Unread')}>
                  Unread <span className="notif-tab-badge">{unreadCount}</span>
                </button>
                <button className={`notif-tab ${filterTab === 'Important' ? 'active' : ''}`} onClick={() => setFilterTab('Important')}>
                  Important <span className="notif-tab-badge">{importantCount}</span>
                </button>
                <button className={`notif-tab ${filterTab === 'Mentions' ? 'active' : ''}`} onClick={() => setFilterTab('Mentions')}>
                  Mentions <span className="notif-tab-badge">{mentionsCount}</span>
                </button>
              </div>

              <div className="notif-list">
                {filteredNotifs.map(n => (
                  <div key={n.id} className={`notif-card ${selectedId === n.id ? 'selected' : ''}`} onClick={() => setSelectedId(n.id)}>
                    <div className="notif-icon-box" style={{ background: n.iconBg }}>{n.icon}</div>
                    <div className="notif-content">
                      <div className="notif-title-row">
                        <span className="notif-card-title">{n.title}</span>
                        <span className="notif-card-time">{n.time}</span>
                      </div>
                      <p className="notif-card-desc" style={{ margin: 0 }}>{n.desc}</p>
                    </div>
                    {n.unread && <span className="notif-unread-dot" />}
                  </div>
                ))}
                <button className="btn-load-more-notif" onClick={() => alert('Loading more notifications...')}>Load More Notifications ↓</button>
              </div>
            </div>

            {/* CENTER PANEL: Notification Details */}
            <div className="notif-center-panel">
              <div className="notif-details-header">
                <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 800 }}>Notification Details</h4>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <button className="chat-btn-icon" onClick={() => setSelectedId(p => Math.max(1, p - 1))}><FiChevronLeft /></button>
                  <button className="chat-btn-icon" onClick={() => setSelectedId(p => Math.min(notifications.length, p + 1))}><FiChevronRight /></button>
                  <button className="chat-btn-icon"><FiMoreVertical /></button>
                </div>
              </div>

              {selectedNotif ? (
                <div className="notif-details-body">
                  <div className="notif-details-large-icon" style={{ background: selectedNotif.iconBg }}>
                    {selectedNotif.icon}
                  </div>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.2rem' }}>{selectedNotif.title}</strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.75rem' }}>{selectedNotif.date}</span>
                  <span className="notif-details-tag">{selectedNotif.category}</span>

                  <p className="notif-details-desc">{selectedNotif.desc}</p>

                  <div className="notif-info-box">
                    <div className="notif-info-row">
                      <span className="notif-info-label">Candidate Name</span>
                      <span className="notif-info-value">{selectedNotif.details.candidate}</span>
                    </div>
                    <div className="notif-info-row">
                      <span className="notif-info-label">Job Role</span>
                      <span className="notif-info-value">{selectedNotif.details.role}</span>
                    </div>
                    <div className="notif-info-row">
                      <span className="notif-info-label">Company</span>
                      <span className="notif-info-value">{selectedNotif.details.company}</span>
                    </div>
                    <div className="notif-info-row">
                      <span className="notif-info-label">Applied On</span>
                      <span className="notif-info-value">{selectedNotif.details.appliedOn}</span>
                    </div>
                    <div className="notif-info-row">
                      <span className="notif-info-label">Application ID</span>
                      <span className="notif-info-value">{selectedNotif.details.appId}</span>
                    </div>
                  </div>

                  <button className="btn-notif-primary" onClick={() => alert(`Navigating to ${selectedNotif.details.appId}...`)}>View Application</button>
                  {selectedNotif.unread && (
                    <button className="btn-notif-secondary" onClick={() => handleMarkRead(selectedNotif.id)}>✓ Mark as Read</button>
                  )}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', marginTop: '4rem' }}>Select a notification to view details</p>
              )}
            </div>

            {/* RIGHT PANEL: Analytics & Quick Actions */}
            <div className="notif-right-panel">
              
              <OverviewDoughnut />

              {/* Quick Filters */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Filters</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
                  {[['👤 Applications', 40], ['📅 Interviews', 28], ['⚡ Placement Drives', 24], ['💼 Job Openings', 20], ['⚙ System Updates', 16]].map(([lbl, val]) => (
                    <div className="notif-filter-item" key={lbl}>
                      <span>{lbl}</span>
                      <span className="notif-filter-count">{val}</span>
                    </div>
                  ))}
                  <a href="#" style={{ fontSize: '0.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, display: 'block', marginTop: '0.2rem' }}>View All Categories →</a>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
                <div className="notif-action-grid">
                  <button className="notif-action-btn" onClick={handleMarkAllRead}><FiCheckSquare /> Mark all read</button>
                  <button className="notif-action-btn" onClick={() => alert('Settings...')}><FiSettings /> Settings</button>
                  <button className="notif-action-btn" onClick={() => alert('Email Prefs...')}><FiMail /> Email Prefs</button>
                  <button className="notif-action-btn" onClick={() => alert('Viewing archives...')}><FiArchive /> View Archive</button>
                </div>
              </div>

              {/* Recent Activity timeline */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Recent Activity</h3>
                  <a href="#" style={{ fontSize: '0.72rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {ACTIVITIES.map((a, i) => (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.76rem' }} key={i}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: a.color, marginTop: '0.3rem', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{a.text}</span>
                      </div>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{a.time}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </section>

        </div>
      </div>
    </div>
  );
}
