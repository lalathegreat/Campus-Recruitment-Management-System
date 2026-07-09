import React, { useState, useEffect } from 'react';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiFolder, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiStar, FiEye, FiTrash2, FiShare2, FiEdit2, FiExternalLink, FiDownload
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Bookmarks.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const INITIAL_JOBS = [
  { id: 'j1', name: 'Frontend Developer', comp: 'Google', loc: 'Bangalore, India', date: '2d ago', bookmarked: true },
  { id: 'j2', name: 'Data Analyst', comp: 'Microsoft', loc: 'Hyderabad, India', date: '4d ago', bookmarked: true },
  { id: 'j3', name: 'Software Engineer', comp: 'Amazon', loc: 'Pune, India', date: '5d ago', bookmarked: true },
  { id: 'j4', name: 'UI/UX Designer', comp: 'Adobe', loc: 'Noida, India', date: '1w ago', bookmarked: true },
  { id: 'j5', name: 'Backend Developer', comp: 'Salesforce', loc: 'Mumbai, India', date: '1w ago', bookmarked: true }
];

const INITIAL_COMPANIES = [
  { id: 'c1', name: 'Google', cat: 'Technology, Internet', size: '10K+ Employees', bookmarked: true },
  { id: 'c2', name: 'Microsoft', cat: 'Technology, Software', size: '10K+ Employees', bookmarked: true },
  { id: 'c3', name: 'Amazon', cat: 'E-commerce, Cloud', size: '10K+ Employees', bookmarked: true },
  { id: 'c4', name: 'Infosys', cat: 'IT Services, Consulting', size: '10K+ Employees', bookmarked: true },
  { id: 'c5', name: 'TCS', cat: 'IT Services, Consulting', size: '10K+ Employees', bookmarked: true }
];

const INITIAL_COURSES = [
  { id: 'cr1', name: 'JavaScript Fundamentals', prov: 'Coursera', pct: 75, bookmarked: true, thumb: 'JS' },
  { id: 'cr2', name: 'React - The Complete Guide', prov: 'Udemy', pct: 60, bookmarked: true, thumb: '⚛' },
  { id: 'cr3', name: 'Python for Data Science', prov: 'edX', pct: 40, bookmarked: true, thumb: '🐍' },
  { id: 'cr4', name: 'SQL - Advanced Queries', prov: 'Coursera', pct: 80, bookmarked: true, thumb: '💻' },
  { id: 'cr5', name: 'AWS Cloud Practitioner', prov: 'Udemy', pct: 30, bookmarked: true, thumb: '☁' }
];

const INITIAL_REPORTS = [
  { id: 'r1', name: 'Placement Summary Report', date: 'Generated 15 May 2025', age: '2d ago', bookmarked: true },
  { id: 'r2', name: 'Student Performance Report', date: 'Generated 14 May 2025', age: '4d ago', bookmarked: true },
  { id: 'r3', name: 'Company Analytics Report', date: 'Generated 12 May 2025', age: '5d ago', bookmarked: true },
  { id: 'r4', name: 'Placement Drive Report', date: 'Generated 10 May 2025', age: '1w ago', bookmarked: true },
  { id: 'r5', name: 'Assessment Analysis Report', date: 'Generated 08 May 2025', age: '1w ago', bookmarked: true }
];

const INITIAL_RECENT = [
  { name: 'Google', type: 'Company', date: 'Today, 10:30 AM' },
  { name: 'React - The Complete Guide', type: 'Course', date: 'Yesterday, 04:15 PM' },
  { name: 'Microsoft', type: 'Company', date: 'Yesterday, 11:20 AM' },
  { name: 'Data Structures & Algorithms', type: 'Course', date: '14 May 2025, 09:45 PM' },
  { name: 'Full Stack Developer', type: 'Job', date: '14 May 2025, 03:30 PM' },
  { name: 'Placement Summary Report', type: 'Report', date: '14 May 2025, 10:10 AM' }
];

const INITIAL_COLLECTIONS = [
  { id: 'col1', name: 'Frontend Development', count: 14 },
  { id: 'col2', name: 'Data Science Resources', count: 11 },
  { id: 'col3', name: 'Top Companies', count: 9 },
  { id: 'col4', name: 'Placement Reports', count: 8 },
  { id: 'col5', name: 'Interview Preparation', count: 7 }
];

const RECOMMENDATIONS = [
  { name: 'System Design Interview Guide', type: 'Course • Coursera', reason: 'Recommended for you', icon: '📙' },
  { name: 'Machine Learning A-Z', type: 'Course • Udemy', reason: 'Based on your interests', icon: '⚙' },
  { name: 'NVIDIA', type: 'Company • Technology', reason: 'Similar to saved companies', icon: '🟢' },
  { name: 'Backend Developer at Salesforce', type: 'Job • Salesforce', reason: 'Similar to saved jobs', icon: '☁' }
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

/* ═══ ADD BOOKMARK MODAL ══════════════════════════════════ */
function AddBookmarkModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Job');
  const [meta, setMeta] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, type, meta });
    setName('');
    setMeta('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Add to Bookmarks</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Item Name / Title</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Senior Product Designer"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Type</label>
            <select value={type} onChange={e => setType(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Job</option><option>Company</option><option>Course</option><option>Report</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Details / Company Name / Provider</label>
            <input type="text" value={meta} onChange={e => setMeta(e.target.value)} placeholder="e.g. Google or Coursera"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-add-bookmark" style={{ flex: 1, justifyContent: 'center' }}>Bookmark</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function BMNavbar({ search, setSearch, theme, setTheme, onAddClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Bookmarks Dashboard</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>All your saved content and important items in one place.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search saved jobs, companies, courses, reports..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-add-bookmark" onClick={onAddClick}><FiPlus size={14}/> Add to Bookmarks</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>23</span>
          </span>
          <span style={{ position: 'relative' }}>
            <FiMessageSquare />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>6</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>
        <div style={{ position: 'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display: 'flex', alignItems: 'center', gap: '.35rem', cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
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
export default function BookmarksDashboard() {
  const [activeTab,      setActiveTab]      = useState('bookmarks');
  const [theme,          setTheme]          = useState('light');
  const [search,         setSearch]         = useState('');
  const [isModalOpen,    setIsModalOpen]    = useState(false);

  // States
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [recentViews, setRecentViews] = useState(INITIAL_RECENT);
  const [collections, setCollections] = useState(INITIAL_COLLECTIONS);

  // Toggle Ribbon Bookmark
  const toggleBookmark = (id, type) => {
    if (type === 'Job') {
      setJobs(jobs.map(j => j.id === id ? { ...j, bookmarked: !j.bookmarked } : j));
    } else if (type === 'Company') {
      setCompanies(companies.map(c => c.id === id ? { ...c, bookmarked: !c.bookmarked } : c));
    } else if (type === 'Course') {
      setCourses(courses.map(cr => cr.id === id ? { ...cr, bookmarked: !cr.bookmarked } : cr));
    } else if (type === 'Report') {
      setReports(reports.map(r => r.id === id ? { ...r, bookmarked: !r.bookmarked } : r));
    }
  };

  const handleAddBookmark = (item) => {
    const id = Date.now().toString();
    if (item.type === 'Job') {
      setJobs([{ id, name: item.name, comp: item.meta, loc: 'Remote', date: 'Today', bookmarked: true }, ...jobs]);
    } else if (item.type === 'Company') {
      setCompanies([{ id, name: item.name, cat: item.meta || 'Industry', size: '1K+ Employees', bookmarked: true }, ...companies]);
    } else if (item.type === 'Course') {
      setCourses([{ id, name: item.name, prov: item.meta || 'Provider', pct: 0, bookmarked: true, thumb: '⭐' }, ...courses]);
    } else if (item.type === 'Report') {
      setReports([{ id, name: item.name, date: `Generated today`, age: 'Today', bookmarked: true }, ...reports]);
    }
    // Also prepend recently viewed log
    setRecentViews([{ name: item.name, type: item.type, date: 'Just now' }, ...recentViews]);
  };

  const totalBookmarks = jobs.filter(j => j.bookmarked).length +
                         companies.filter(c => c.bookmarked).length +
                         courses.filter(c => c.bookmarked).length +
                         reports.filter(r => r.bookmarked).length;

  const kpis = [
    { label: 'Total Bookmarks',  value: totalBookmarks, sub: '18.2%', positive: true, icon: '🔖', iconBg: '#ede9fe' },
    { label: 'Saved Jobs',       value: jobs.filter(j => j.bookmarked).length, sub: '16.4%', positive: true, icon: '💼', iconBg: '#dbeafe' },
    { label: 'Saved Companies',  value: companies.filter(c => c.bookmarked).length, sub: '12.7%', positive: true, icon: '🏢', iconBg: '#d1fae5' },
    { label: 'Saved Courses',    value: courses.filter(c => c.bookmarked).length, sub: '20.8%', positive: true, icon: '🎓', iconBg: '#fef3c7' },
    { label: 'Saved Reports',    value: reports.filter(r => r.bookmarked).length, sub: '14.3%', positive: true, icon: '📄', iconBg: '#fce7f3' },
    { label: 'Recently Viewed',  value: '36', sub: '10.5%', positive: true, icon: '⏱',  iconBg: '#cffafe' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <BMNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onAddClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPI CARDS */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Saved Jobs | Saved Companies | Saved Courses | Saved Reports */}
          <section className="bookmarks-grid-four-col">
            {/* Saved Jobs */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Saved Jobs</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {jobs.map(j => (
                <div className="bm-item-row" key={j.id}>
                  <div className="bm-logo-box">💼</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{j.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{j.comp} • {j.loc}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{j.date}</span>
                    <button className="ribbon-btn" onClick={() => toggleBookmark(j.id, 'Job')}>
                      <FiStar style={{ fill: j.bookmarked ? '#6D28D9' : 'none', color: '#6D28D9' }} />
                    </button>
                  </div>
                </div>
              ))}
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>View All Saved Jobs →</a>
            </div>

            {/* Saved Companies */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Saved Companies</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {companies.map(c => (
                <div className="bm-item-row" key={c.id}>
                  <div className="bm-logo-box">🏢</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{c.cat}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{c.size}</span>
                    <button className="ribbon-btn" onClick={() => toggleBookmark(c.id, 'Company')}>
                      <FiStar style={{ fill: c.bookmarked ? '#6D28D9' : 'none', color: '#6D28D9' }} />
                    </button>
                  </div>
                </div>
              ))}
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>View All Saved Companies →</a>
            </div>

            {/* Saved Courses */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Saved Courses</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {courses.map(cr => (
                <div className="bm-item-row" key={cr.id}>
                  <div className="bm-logo-box">{cr.thumb}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cr.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{cr.prov}</span>
                  </div>
                  <div style={{ width: 60, display: 'flex', flexDirection: 'column', gap: '0.2rem', marginRight: '0.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', fontWeight: 700 }}>
                      <span>{cr.pct}%</span>
                    </div>
                    <div style={{ height: 3, background: '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: '#6D28D9', width: `${cr.pct}%` }} />
                    </div>
                  </div>
                  <button className="ribbon-btn" onClick={() => toggleBookmark(cr.id, 'Course')}>
                    <FiStar style={{ fill: cr.bookmarked ? '#6D28D9' : 'none', color: '#6D28D9' }} />
                  </button>
                </div>
              ))}
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>View All Saved Courses →</a>
            </div>

            {/* Saved Reports */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Saved Reports</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {reports.map(r => (
                <div className="bm-item-row" key={r.id}>
                  <div className="bm-logo-box">📊</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</strong>
                    <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{r.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>{r.age}</span>
                    <button className="ribbon-btn" onClick={() => toggleBookmark(r.id, 'Report')}>
                      <FiStar style={{ fill: r.bookmarked ? '#6D28D9' : 'none', color: '#6D28D9' }} />
                    </button>
                  </div>
                </div>
              ))}
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>View All Saved Reports →</a>
            </div>
          </section>

          {/* ROW 3 — Recently Viewed Table | Bookmark Collections folders | AI recommendations */}
          <section className="bookmarks-grid-three-col">
            {/* Recently Viewed */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recently Viewed</h3>
                <button className="btn-export-report" style={{ padding: '0.2rem 0.5rem', fontSize: '0.68rem' }} onClick={() => setRecentViews([])}>Clear All</button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="recent-view-table">
                  <thead><tr>
                    <th>Item</th><th>Type</th><th>Last Viewed</th><th>Action</th>
                  </tr></thead>
                  <tbody>
                    {recentViews.map((r, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 700 }}>{r.name}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{r.type}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{r.date}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.35rem' }}>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiEye /></button>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6D28D9' }}><FiStar style={{ fill: '#6D28D9' }} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>View All Recently Viewed →</a>
            </div>

            {/* Folder Collections */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Bookmark Collections</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div>
                {collections.map(c => (
                  <div className="folder-row" key={c.id}>
                    <div className="folder-left">
                      <FiFolder style={{ color: '#2563EB', fontSize: '1.05rem' }} />
                      <strong style={{ fontSize: '0.78rem' }}>{c.name}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span style={{ background: '#eff6ff', color: '#2563EB', fontSize: '0.67rem', fontWeight: 700, padding: '0.12rem 0.4rem', borderRadius: 10 }}>{c.count} items</span>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiMoreVertical /></button>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}
                onClick={() => {
                  const name = prompt('Enter collection name:');
                  if (name) setCollections([...collections, { id: Date.now().toString(), name, count: 0 }]);
                }}>Manage Collections →</a>
            </div>

            {/* AI Recommendations */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>🤖 AI Recommendations</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div>
                {RECOMMENDATIONS.map((r, i) => (
                  <div className="rec-bm-card" key={i}>
                    <div className="bm-logo-box" style={{ background: '#faf5ff' }}>{r.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ fontSize: '0.77rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</strong>
                      <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)', display: 'block' }}>{r.type}</span>
                      <span style={{ fontSize: '0.64rem', color: '#10B981', display: 'block' }}>{r.reason}</span>
                    </div>
                    <button className="ribbon-btn" onClick={() => alert(`Saved ${r.name} to bookmarks.`)}>
                      <FiStar style={{ color: '#cbd5e1' }} />
                    </button>
                  </div>
                ))}
              </div>
              <a href="#" style={{ display: 'block', textAlign: 'center', fontSize: '0.74rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.85rem' }}>Explore More Recommendations →</a>
            </div>
          </section>

        </div>
      </div>

      <AddBookmarkModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddBookmark} />
    </div>
  );
}
