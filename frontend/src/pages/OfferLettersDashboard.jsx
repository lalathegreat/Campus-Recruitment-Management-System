import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiFileText, FiUpload, FiSettings, FiCheckCircle
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Offers.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  accepted: [10,18,15,22,20,30,28,35,32,40,38,70],
  pending:  [5,10,8,12,10,15,12,18,15,20,18,18],
  sent:     [15,30,25,36,32,48,42,55,50,62,58,98],
  declined: [2,4,3,5,4,6,5,7,6,8,7,8],
  expired:  [1,2,2,3,2,4,3,4,3,5,4,6]
};

const TOP_COMPANIES = {
  labels: ['Google', 'Microsoft', 'Amazon', 'Adobe', 'Oracle', 'Infosys', 'TCS', 'Capgemini', 'IBM', 'Accenture'],
  values: [28, 22, 18, 12, 10, 8, 7, 6, 5, 4]
};

const INITIAL_OFFERS = [
  { id: 'OFF-2025-128', name: 'Rahul Sharma', comp: 'Google',    role: 'Software Engineer', ctc: '28.00', date: '12 May 2025', expiry: '27 May 2025', status: 'Accepted' },
  { id: 'OFF-2025-127', name: 'Priya Patel',   comp: 'Microsoft', role: 'Data Analyst',     ctc: '16.50', date: '11 May 2025', expiry: '26 May 2025', status: 'Accepted' },
  { id: 'OFF-2025-126', name: 'Arjun Mehta',  comp: 'Amazon',    role: 'SDE Intern',        ctc: '12.00', date: '10 May 2025', expiry: '25 May 2025', status: 'Pending' },
  { id: 'OFF-2025-125', name: 'Neha Singh',   comp: 'Adobe',     role: 'UI/UX Designer',    ctc: '14.00', date: '09 May 2025', expiry: '24 May 2025', status: 'Accepted' },
  { id: 'OFF-2025-124', name: 'Amit Verma',   comp: 'Oracle',    role: 'Backend Engineer',  ctc: '18.00', date: '08 May 2025', expiry: '23 May 2025', status: 'Pending' },
  { id: 'OFF-2025-123', name: 'Sneha Iyer',   comp: 'Infosys',   role: 'System Engineer',   ctc: '9.00',  date: '07 May 2025', expiry: '22 May 2025', status: 'Declined' },
  { id: 'OFF-2025-122', name: 'Karan Shah',   comp: 'TCS',       role: 'Data Engineer',     ctc: '11.50', date: '05 May 2025', expiry: '20 May 2025', status: 'Accepted' },
  { id: 'OFF-2025-121', name: 'Rohit Kumar',  comp: 'Capgemini', role: 'QA Engineer',       ctc: '10.00', date: '04 May 2025', expiry: '19 May 2025', status: 'Expired' }
];

const EXPIRATIONS = [
  { name: 'Arjun Mehta', comp: 'Amazon',    date: '25 May 2025', days: '3 days left', cls: 'tag-days-left' },
  { name: 'Amit Verma',   comp: 'Oracle',    date: '23 May 2025', days: '1 day left',  cls: 'tag-days-left' },
  { name: 'Sneha Iyer',   comp: 'Infosys',   date: '22 May 2025', days: 'Today',       cls: 'tag-days-today' },
  { name: 'Rohit Kumar',  comp: 'Capgemini', date: '19 May 2025', days: 'Expired',     cls: 'tag-days-exp' }
];

const TEMPLATES = [
  { name: 'Software Engineer Template', count: 12 },
  { name: 'Data Analyst Template',     count: 8 },
  { name: 'Internship Offer Template', count: 15 },
  { name: 'UI/UX Designer Template',   count: 6 }
];

const QUICK_ACTIONS = [
  { icon: '📄', bg: '#ede9fe', title: 'Create Offer Letter', desc: 'Create new offer' },
  { icon: '📤', bg: '#d1fae5', title: 'Upload Bulk Offers', desc: 'Upload multiple offers' },
  { icon: '📋', bg: '#dbeafe', title: 'Offer Templates', desc: 'Manage templates' },
  { icon: '⚙', bg: '#fee2e2', title: 'Offer Settings', desc: 'Configure settings' },
  { icon: '👥', bg: '#fce7f3', title: 'Approval Workflow', desc: 'Manage approvers' },
  { icon: '📈', bg: '#e0f2fe', title: 'Offer Analytics', desc: 'Detailed analytics' }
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

function statusClass(s) {
  const cls = { Accepted: 'as-completed', Pending: 'as-scheduled', Declined: 'as-draft', Expired: 'as-draft' };
  return cls[s] || 'as-draft';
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

/* ═══ STATUS DOUGHNUT CHART ═══════════════════════════════ */
function OfferStatusChart() {
  const ref = useRef(null); const inst = useRef(null);
  const data = [70, 18, 98, 8, 6];
  const colors = ['#10B981', '#F59E0B', '#2563EB', '#EF4444', '#64748B'];
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Accepted', 'Pending Acceptance', 'Offers Sent', 'Declined', 'Expired'],
        datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Offer Status Overview</h3>
        <select style={{ padding: '.2rem .4rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.71rem', background: '#fff' }}>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.4rem' }}>128</strong>
            <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>Total Offers</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.73rem', display: 'flex', flexDirection: 'column', gap: '.38rem' }}>
          {['Accepted (70)', 'Pending (18)', 'Sent (98)', 'Declined (8)', 'Expired (6)'].map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ TREND LINE CHART ════════════════════════════════════ */
function OfferTrendChart() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: MONTHS,
        datasets: [
          { label: 'Offers Sent', data: OVERVIEW_DATA.sent,     borderColor: '#2563EB', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Accepted',    data: OVERVIEW_DATA.accepted, borderColor: '#10B981', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
          { label: 'Declined',    data: OVERVIEW_DATA.declined, borderColor: '#EF4444', fill: false, tension: .4, borderWidth: 2, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', align: 'start', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } },
        scales: { y: { grid: { color: '#f1f5f9' }, max: 100 }, x: { grid: { display: false } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Offers Trend</h3>
        <select style={{ padding: '.2rem .4rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.71rem', background: '#fff' }}>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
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
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Top Companies by Offers</h3>
        <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
      </div>
      <div style={{ height: 180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ CREATE OFFER MODAL ═══════════════════════════════════ */
function CreateOfferModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [comp, setComp] = useState('Google');
  const [role, setRole] = useState('Software Engineer');
  const [ctc,  setCtc]  = useState('12.00');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ id: `OFF-2025-${Date.now().toString().slice(-3)}`, name, comp, role, ctc, date: 'Today', expiry: 'Next Month', status: 'Pending' });
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', width: 340, boxShadow: 'var(--shadow-lg)' }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 800 }}>Create Offer Letter</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Candidate Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rahul Sharma"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Company</label>
            <select value={comp} onChange={e => setComp(e.target.value)}
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }}>
              <option>Google</option><option>Microsoft</option><option>Amazon</option><option>Adobe</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Job Role</label>
            <input type="text" value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Software Engineer"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.74rem', fontWeight: 700 }}>Salary Package (CTC LPA)</label>
            <input type="number" step="0.1" value={ctc} onChange={e => setCtc(e.target.value)} placeholder="e.g. 12.00"
              style={{ padding: '0.45rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '0.8rem', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-create-offer" style={{ flex: 1, justifyContent: 'center' }}>Create</button>
            <button type="button" className="btn-export-report" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function OFNavbar({ search, setSearch, theme, setTheme, onCreateClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Offer Letters</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Create, manage and track offer letters and approvals.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search by candidate, job, company..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-create-offer" onClick={onCreateClick}><FiPlus size={14}/> Create Offer Letter</button>
        <button className="btn-export-report" onClick={() => alert('Uploading bulk offers...')}><FiUpload size={14}/> Upload Bulk Offers</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>18</span>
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
export default function OfferLettersDashboard() {
  const [activeTab,    setActiveTab]    = useState('offer-letters');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [tab,          setTab]          = useState('All');
  const [offersList,   setOffersList]   = useState(INITIAL_OFFERS);
  const [isModalOpen,  setIsModalOpen]  = useState(false);

  const totalOffers = offersList.length + 120; // Mock totals
  const acceptedOffers = offersList.filter(o => o.status === 'Accepted').length + 66;

  const kpis = [
    { label: 'Total Offers',        value: totalOffers, sub: '16.4%', positive: true, icon: '📄', iconBg: '#ede9fe' },
    { label: 'Offers Sent',         value: '98',        sub: '12.5%', positive: true, icon: '📤', iconBg: '#dbeafe' },
    { label: 'Pending Acceptance',  value: offersList.filter(o => o.status === 'Pending').length + 16, sub: '8.9%',  positive: true, icon: '⏱',  iconBg: '#fef3c7' },
    { label: 'Accepted',            value: acceptedOffers, sub: '18.7%', positive: true, icon: '✔️', iconBg: '#d1fae5' },
    { label: 'Declined',            value: '8',         sub: '20.0%', positive: false, icon: '❌', iconBg: '#fee2e2' },
    { label: 'Expires Soon',        value: '12',        sub: '9.1%',  positive: true, icon: '📅', iconBg: '#cffafe' }
  ];

  const filteredOffers = offersList.filter(o => {
    const matchesSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.comp.toLowerCase().includes(search.toLowerCase());
    if (tab === 'All') return matchesSearch;
    return matchesSearch && o.status === tab;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <OFNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onCreateClick={() => setIsModalOpen(true)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Offer Status Overview | Offers Trend | Top Companies horizontal bars */}
          <section className="offers-grid-three-col">
            <OfferStatusChart />
            <OfferTrendChart />
            <TopCompaniesChart />
          </section>

          {/* ROW 3 — All Offer Letters Table | Offer Summary & Expirations */}
          <section className="offers-grid-two-col">
            {/* Table */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              <div style={{ padding: '.9rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.45rem' }}>All Offer Letters</h3>
                  <div className="table-tab-bar">
                    {['All', 'Pending', 'Accepted', 'Declined', 'Expired'].map(t => (
                      <button key={t} className={`table-tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
                  <button className="btn-export-report" onClick={() => alert('Filtering offers...')} style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem' }}>Filter</button>
                  <button className="btn-export-report" onClick={() => alert('Exporting CSV...')} style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem' }}>Export</button>
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="assess-table">
                  <thead><tr>
                    <th>Offer ID</th><th>Candidate Name</th><th>Company</th><th>Job Role</th><th>CTC (LPA)</th><th>Offer Date</th><th>Expiry Date</th><th>Status</th><th>Actions</th>
                  </tr></thead>
                  <tbody>
                    {filteredOffers.map((o, i) => (
                      <tr key={i}>
                        <td style={{ color: 'var(--text-muted)' }}>{o.id}</td>
                        <td style={{ fontWeight: 700 }}>{o.name}</td>
                        <td>{o.comp}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{o.role}</td>
                        <td><strong>{o.ctc} LPA</strong></td>
                        <td style={{ color: 'var(--text-muted)' }}>{o.date}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{o.expiry}</td>
                        <td><span className={statusClass(o.status)}>{o.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.35rem' }}>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => alert(`Viewing PDF for ${o.name}...`)}><FiBookOpen /></button>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => alert(`Downloading PDF for ${o.name}...`)}><FiDownload /></button>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><FiMoreVertical /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right block: Summary + Upcoming Expirations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Offer Summary */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Offer Summary</h3>
                  <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>01 Jan 2025 - 31 Dec 2025</span>
                </div>
                <div className="sum-meta-row"><span>📨 Total Offers Sent:</span><strong>98</strong></div>
                <div className="sum-meta-row"><span>✔️ Total Accepted:</span><strong>70 (54.7%)</strong></div>
                <div className="sum-meta-row"><span>❌ Total Declined:</span><strong>8 (6.3%)</strong></div>
                <div className="sum-meta-row"><span>⏱ Pending Acceptance:</span><strong>18 (14.1%)</strong></div>
                <div className="sum-meta-row"><span>🚫 Expired Offers:</span><strong>6 (4.7%)</strong></div>
                <div className="sum-meta-row" style={{ borderBottom: 'none', paddingTop: '0.65rem', marginTop: '0.35rem' }}>
                  <span>💵 Average CTC Offered:</span><strong style={{ color: '#2563EB', fontSize: '0.9rem' }}>₹16.85 LPA</strong>
                </div>
              </div>

              {/* Upcoming Expirations */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Upcoming Expirations</h3>
                  <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
                </div>
                {EXPIRATIONS.map((e, i) => (
                  <div className="bm-item-row" key={i}>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '0.78rem', display: 'block' }}>{e.name}</strong>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{e.comp} • {e.date}</span>
                    </div>
                    <span className={e.cls}>{e.days}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROW 4 — Recent Offer Acceptance | Semicircular acceptance rate gauge | Offer Templates | Quick Actions */}
          <section className="offers-grid-four-col">
            {/* Recent Acceptance */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', justify: 'space-between' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Recent Offer Acceptance</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.45rem 0' }}>
                <div className="bm-logo-box" style={{ background: '#eff6ff' }}>👤</div>
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '0.78rem', display: 'block' }}>Rahul Sharma</strong>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block' }}>Google • Software Engineer</span>
                </div>
              </div>
              <div style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.68rem', fontWeight: 700, padding: '0.45rem', borderRadius: 8, textAlign: 'center', marginTop: '0.45rem' }}>
                ✔️ Accepted on 14 May 2025
              </div>
            </div>

            {/* Semicircular gauge acceptance rate */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.92rem', fontWeight: 700, marginBottom: '0.85rem' }}>Offer Acceptance Rate</h3>
              <div style={{ textAlign: 'center', marginTop: '0.45rem' }}>
                <svg width="150" height="75" viewBox="0 0 150 75" style={{ overflow: 'visible', display: 'block', margin: '0 auto' }}>
                  <path d="M 15 65 A 50 50 0 0 1 135 65" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 15 65 A 50 50 0 0 1 135 65" fill="none" stroke="#10B981" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${0.714 * 157} 157`} />
                  <text x="75" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">71.4%</text>
                </svg>
                <div style={{ fontSize: '0.74rem', color: '#10B981', fontWeight: 700, marginTop: '0.35rem' }}>Good Performance</div>
              </div>
            </div>

            {/* Offer templates usage */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <h3 style={{ fontSize: '.92rem', fontWeight: 700 }}>Offer Templates</h3>
                <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600 }}>View All</a>
              </div>
              {TEMPLATES.map((t, i) => (
                <div className="folder-row" key={i} style={{ padding: '0.42rem 0' }}>
                  <div className="folder-left">
                    <FiFileText style={{ color: '#6D28D9', fontSize: '0.95rem' }} />
                    <strong style={{ fontSize: '0.74rem' }}>{t.name}</strong>
                  </div>
                  <span style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{t.count} uses</span>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {QUICK_ACTIONS.map((a, i) => (
                  <div key={i} className="assess-action-card"
                    onClick={() => {
                      if (a.title === 'Create Offer Letter') setIsModalOpen(true);
                      else alert(`${a.title}...`);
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

      <CreateOfferModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={o => setOffersList([o, ...offersList])} />
    </div>
  );
}
