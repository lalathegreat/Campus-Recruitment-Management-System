import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMoreVertical, FiDownload, FiPlus,
  FiChevronLeft, FiChevronRight, FiFilter
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/PlacementDrives.css';

/* ═══ DATA ══════════════════════════════════════════════════ */
const DRIVES = [
  { logo:'🌐', company:'Google',    name:'Google STEP 2025',       role:'Software Engineer', pkg:'₹24 LPA', elig:'8.0+ CGPA', venue:'Online',    date:'05 May 2025', regDL:'10 May 2025', status:'Upcoming'  },
  { logo:'❖',  company:'Microsoft', name:'Microsoft Engage 2025',  role:'SDE Intern',        pkg:'₹18 LPA', elig:'7.0+ CGPA', venue:'Bangalore', date:'15 May 2025', regDL:'15 May 2025', status:'Upcoming'  },
  { logo:'▲',  company:'Amazon',    name:'Amazon Campus Drive',    role:'SDE I',             pkg:'₹22 LPA', elig:'7.5+ CGPA', venue:'Hyderabad', date:'25 Apr 2025', regDL:'20 Apr 2025', status:'Ongoing'   },
  { logo:'Ad', company:'Adobe',     name:'Adobe India Hiring',     role:'Software Engineer', pkg:'₹16 LPA', elig:'7.0+ CGPA', venue:'Noida',     date:'18 Apr 2025', regDL:'15 Apr 2025', status:'Ongoing'   },
  { logo:'Or', company:'Oracle',    name:'Oracle Youth Hiring',    role:'Associate Developer',pkg:'₹12 LPA',elig:'6.5+ CGPA', venue:'Pune',      date:'05 Apr 2025', regDL:'05 Apr 2025', status:'Completed' },
  { logo:'If', company:'Infosys',   name:'Infosys Specialist',     role:'Systems Engineer',  pkg:'₹9 LPA',  elig:'6.0+ CGPA', venue:'Mysore',    date:'28 Mar 2025', regDL:'20 Mar 2025', status:'Completed' },
  { logo:'TCS',company:'TCS',       name:'TCS Ninja Drive',        role:'Asst System Eng',   pkg:'₹7 LPA',  elig:'6.0+ CGPA', venue:'Online',    date:'15 Mar 2025', regDL:'10 Mar 2025', status:'Completed' },
];

const STATUS_CHART = { labels:['Upcoming','Ongoing','Completed','Cancelled'], values:[12,5,25,0], colors:['#2563EB','#F59E0B','#10B981','#EF4444'] };

const TIMELINE_STEPS = [
  { label:'Registration Open',  date:'10 Apr 2025', state:'done' },
  { label:'Assessment',         date:'18 Apr 2025', state:'done' },
  { label:'Technical Interview',date:'25 Apr 2025', state:'active', num:'3' },
  { label:'HR Interview',       date:'28 Apr 2025', state:'pending', num:'4' },
  { label:'Offer Release',      date:'02 May 2025', state:'pending', num:'5' },
  { label:'Joining',            date:'15 May 2025', state:'pending', num:'6' },
];

const MONTHLY_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHLY_DATA   = {
  upcoming:   [5,6,8,10,12,14,11,10,9,8,7,6],
  completed:  [3,4,6,8,10,12,9,8,8,7,6,5],
  registrations:[200,280,360,420,480,500,440,420,380,340,300,260],
  offers:     [40,55,75,90,105,115,95,88,82,72,62,50],
};

const BRANCH_DATA = {
  labels:['Computer Science','Information Technology','Electronics','Mechanical','Civil','Electrical','Others'],
  values:[36.1,21.5,10.7,9.0,6.3,7.2,9.2],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444','#8B5CF6','#0891b2']
};

const REG_PROGRESS = [
  { label:'Registered',  val:6842, max:6842, pct:100, color:'#2563EB' },
  { label:'Eligible',    val:5840, max:6842, pct:85,  color:'#6D28D9' },
  { label:'Verified',    val:4890, max:6842, pct:72,  color:'#10B981' },
  { label:'Shortlisted', val:3080, max:6842, pct:45,  color:'#F59E0B' },
  { label:'Interviewed', val:1850, max:6842, pct:27,  color:'#EF4444' },
  { label:'Selected',    val: 820, max:6842, pct:12,  color:'#8B5CF6' },
];

const ACTIVITIES = [
  { icon:'🌐', color:'#dbeafe', text:'Google added new drive: Google STEP 2025',   time:'2h ago' },
  { icon:'❖',  color:'#ede9fe', text:'Microsoft registration started',              time:'4h ago' },
  { icon:'▲',  color:'#d1fae5', text:'Amazon technical assessment scheduled',       time:'1d ago' },
  { icon:'Ad', color:'#fef3c7', text:'Adobe HR interviews completed',               time:'2d ago' },
  { icon:'Or', color:'#dbeafe', text:'Oracle offers released to 45 students',       time:'3d ago' },
  { icon:'If', color:'#d1fae5', text:'Infosys drive completed successfully',        time:'5d ago' },
];

const UPCOMING_SCHED = [
  { logo:'🌐', company:'Google',    name:'Google STEP 2025',      pkg:'₹24 LPA', date:'05 May 2025', venue:'Online',    branches:'CSE, IT' },
  { logo:'❖',  company:'Microsoft', name:'Microsoft Engage 2025', pkg:'₹18 LPA', date:'15 May 2025', venue:'Bangalore', branches:'CSE, IT, ECE' },
  { logo:'▲',  company:'Amazon',    name:'Amazon Campus Drive',   pkg:'₹22 LPA', date:'25 May 2025', venue:'Hyderabad', branches:'CSE, IT' },
  { logo:'IBM',company:'IBM',       name:'IBM Early Talent',      pkg:'₹14 LPA', date:'28 May 2025', venue:'Pune',      branches:'All Branches' },
];

const AI_INSIGHTS = [
  { icon:'💰', bg:'#eff6ff', text:'Highest package offered this month: ₹24 LPA by Google.' },
  { icon:'🏢', bg:'#fef3c7', text:'Most active hiring company: Amazon (10 Drives).' },
  { icon:'👥', bg:'#d1fae5', text:'Highest student registration: Google STEP 2025 (1,356).' },
  { icon:'📅', bg:'#ede9fe', text:'Recommended drive schedule: Tuesdays & Thursdays.' },
  { icon:'🎓', bg:'#fee2e2', text:'Departments with highest placement rate: CSE (72%), IT (64%).' },
  { icon:'📈', bg:'#eff6ff', text:'Predicted hiring trends: Increase in June 2025.' },
];

const TOP_COS = [
  { logo:'🌐', name:'Google',    positions:12, pkg:'₹24 LPA', selected:48 },
  { logo:'❖',  name:'Microsoft', positions:10, pkg:'₹18 LPA', selected:36 },
  { logo:'▲',  name:'Amazon',    positions:15, pkg:'₹22 LPA', selected:52 },
  { logo:'Ad', name:'Adobe',     positions:8,  pkg:'₹16 LPA', selected:28 },
  { logo:'Or', name:'Oracle',    positions:9,  pkg:'₹12 LPA', selected:32 },
  { logo:'If', name:'Infosys',   positions:20, pkg:'₹9 LPA',  selected:120 },
  { logo:'TCS',name:'TCS',       positions:18, pkg:'₹7 LPA',  selected:98 },
  { logo:'IBM',name:'IBM',       positions:7,  pkg:'₹14 LPA', selected:29 },
  { logo:'Cap',name:'Capgemini', positions:11, pkg:'₹8 LPA',  selected:60 },
];

/* ═══ ANIMATED COUNTER ════════════════════════════════════ */
function AnimNum({ target }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[,%₹\s]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setD(target); return; }
    let cur = 0; const steps = 28; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setD(target); }
      else { setD(Math.floor(cur).toLocaleString()); }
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
        {positive ? '↑' : '↓'} {sub}
      </div>
    </div>
  );
}

/* ═══ DRIVES TABLE ════════════════════════════════════════ */
function DrivesTable({ data }) {
  const [rows,    setRows]    = useState(data);
  const [search,  setSearch]  = useState('');
  const [page,    setPage]    = useState(1);
  const [filter,  setFilter]  = useState('All Drives');
  const [sortCol, setSortCol] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const PER = 7;

  const filtered = rows.filter(r => {
    const matchF = filter === 'All Drives' || r.status === filter;
    const matchS = r.company.toLowerCase().includes(search.toLowerCase()) ||
                   r.name.toLowerCase().includes(search.toLowerCase());
    return matchF && matchS;
  });
  const paged = filtered.slice((page - 1) * PER, page * PER);
  const pages = Math.ceil(filtered.length / PER);

  const sort = col => {
    const asc = sortCol === col ? !sortAsc : true;
    setSortCol(col); setSortAsc(asc);
    setRows([...rows].sort((a, b) => asc ? (a[col] > b[col] ? 1 : -1) : (a[col] < b[col] ? 1 : -1)));
  };

  const badge = s => {
    const cls = { Upcoming:'ds-upcoming', Ongoing:'ds-ongoing', Completed:'ds-completed', Cancelled:'ds-cancelled' };
    return <span className={cls[s] || 'ds-upcoming'}>{s}</span>;
  };

  const Th = ({ col, children }) => (
    <th onClick={() => sort(col)}>{children} {sortCol === col ? (sortAsc ? '▲' : '▼') : ''}</th>
  );

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      <div style={{ padding:'1rem 1.25rem', borderBottom:'1px solid var(--border)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'.6rem' }}>
          <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>All Placement Drives</h3>
          <div className="drives-filter-bar">
            <select value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }} className="drives-filter-select">
              {['All Drives','Upcoming','Ongoing','Completed','Cancelled'].map(o => <option key={o}>{o}</option>)}
            </select>
            <button className="btn-export-drive" style={{ padding:'.28rem .65rem', fontSize:'.75rem' }}><FiFilter size={12} /> Filter</button>
            <div style={{ position:'relative' }}>
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search drives..."
                style={{ padding:'.3rem .7rem .3rem 1.8rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.75rem', outline:'none', width:150 }} />
              <FiSearch style={{ position:'absolute', left:'.5rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'.8rem' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ overflowX:'auto', maxHeight:320, overflowY:'auto' }}>
        <table className="drives-table">
          <thead>
            <tr>
              <Th col="company">Company</Th>
              <Th col="name">Drive Name</Th>
              <Th col="role">Role</Th>
              <Th col="pkg">Package</Th>
              <Th col="elig">Eligibility</Th>
              <Th col="venue">Venue</Th>
              <Th col="date">Date</Th>
              <Th col="regDL">Reg. Deadline</Th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
                    <span style={{ width:22, height:22, borderRadius:4, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.8rem' }}>{r.logo}</span>
                    <strong style={{ fontSize:'.79rem' }}>{r.company}</strong>
                  </div>
                </td>
                <td style={{ maxWidth:160, overflow:'hidden', textOverflow:'ellipsis' }}>{r.name}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.role}</td>
                <td style={{ color:'#2563EB', fontWeight:700 }}>{r.pkg}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.elig}</td>
                <td>{r.venue}</td>
                <td style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>📅 {r.date}</td>
                <td style={{ fontSize:'.73rem', color: r.status === 'Upcoming' ? '#EF4444' : 'var(--text-muted)', fontWeight: r.status === 'Upcoming' ? 700 : 400 }}>{r.regDL}</td>
                <td>{badge(r.status)}</td>
                <td><button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:'1rem' }}><FiMoreVertical /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ padding:'.55rem 1.25rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>Showing 1 to {Math.min(PER, filtered.length)} of {filtered.length} of 42 drives</span>
        <div style={{ display:'flex', gap:'.35rem', alignItems:'center' }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronLeft size={12}/></button>
          {Array.from({ length: Math.min(pages, 5) }, (_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}
              style={{ width:24, height:24, borderRadius:4, border:'1px solid var(--border)', background: page === i + 1 ? '#2563EB' : '#fff', color: page === i + 1 ? '#fff' : 'var(--text-main)', cursor:'pointer', fontSize:'.72rem', fontWeight:600 }}>
              {i + 1}
            </button>
          ))}
          {pages > 5 && <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>... {pages}</span>}
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronRight size={12}/></button>
        </div>
      </div>
    </div>
  );
}

/* ═══ STATUS DOUGHNUT ═════════════════════════════════════ */
function StatusDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = STATUS_CHART.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:STATUS_CHART.labels, datasets:[{ data:STATUS_CHART.values, backgroundColor:STATUS_CHART.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Drive Status Distribution</h3>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:150, height:150, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.5rem' }}>{total}</strong>
            <span style={{ fontSize:'.6rem', color:'var(--text-muted)' }}>Total Drives</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.73rem', display:'flex', flexDirection:'column', gap:'.38rem' }}>
          {STATUS_CHART.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:STATUS_CHART.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{STATUS_CHART.values[i]} ({((STATUS_CHART.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ DRIVE TIMELINE ══════════════════════════════════════ */
function DriveTimeline() {
  const [active, setActive] = useState('Google STEP 2025');
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Placement Drive Timeline</h3>
        <span style={{ fontSize:'.72rem', color:'#2563EB', fontWeight:600, background:'#eff6ff', padding:'.2rem .6rem', borderRadius:20 }}>In Progress</span>
      </div>
      <div className="timeline-track">
        {TIMELINE_STEPS.map((s, i) => (
          <div key={i} className={`timeline-step ${s.state}`}>
            <div className="timeline-circle">
              {s.state === 'done' ? '✓' : s.num || i + 1}
            </div>
            <div className="timeline-label">{s.label}</div>
            <div className="timeline-date">{s.date}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop:'.5rem', fontSize:'.75rem', color:'var(--text-muted)', display:'flex', alignItems:'center', gap:'.4rem' }}>
        <span style={{ fontWeight:700, color:'var(--text-main)' }}>{active}</span>
        <span>is currently in Technical Interview stage</span>
      </div>
    </div>
  );
}

/* ═══ MONTHLY LINE CHART ══════════════════════════════════ */
function MonthlyChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Year');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels: MONTHLY_LABELS,
        datasets:[
          { label:'Upcoming',    data:MONTHLY_DATA.upcoming,    borderColor:'#6D28D9', backgroundColor:'rgba(109,40,217,.07)', fill:true, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Completed',   data:MONTHLY_DATA.completed,   borderColor:'#10B981', backgroundColor:'transparent',           fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Registrations',data:MONTHLY_DATA.registrations,borderColor:'#2563EB',backgroundColor:'rgba(37,99,235,.05)', fill:true, tension:.4, borderWidth:1.5, pointRadius:2, yAxisID:'y1' },
          { label:'Offers',      data:MONTHLY_DATA.offers,      borderColor:'#F59E0B', backgroundColor:'transparent',           fill:false, tension:.4, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, padding:12, font:{ size:10 } } } },
        scales:{
          y:   { grid:{ color:'#f1f5f9' }, max:45, ticks:{ stepSize:10 }, position:'left' },
          y1:  { display:false, max:600 },
          x:   { grid:{ display:false } }
        }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Monthly Placement Drives</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:200 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ DRIVE CALENDAR ══════════════════════════════════════ */
function DriveCalendar() {
  const [month, setMonth] = useState(4); const year = 2025;
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const driveDays   = new Set([5, 15, 25]);
  const assessDays  = new Set([8, 18, 28]);
  const offerDays   = new Set([2, 12, 22]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInM  = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: daysInPrev - i, cur:false });
  for (let i = 1; i <= daysInM; i++) cells.push({ day: i, cur:true });
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - daysInM - firstDay + 1, cur:false });

  const cls = (c) => {
    if (!c.cur) return 'dc-cell other-month';
    if (c.day === 15) return 'dc-cell today';
    if (driveDays.has(c.day)) return 'dc-cell drive-date';
    if (assessDays.has(c.day)) return 'dc-cell assess-date';
    if (offerDays.has(c.day)) return 'dc-cell offer-date';
    return 'dc-cell';
  };

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.75rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Drive Calendar</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View Calendar</a>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.5rem' }}>
        <button onClick={() => setMonth(m => Math.max(0, m - 1))} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)' }}><FiChevronLeft size={14}/></button>
        <span style={{ fontSize:'.82rem', fontWeight:700 }}>{MONTHS[month]} {year}</span>
        <div style={{ display:'flex', gap:'.4rem', alignItems:'center' }}>
          <button onClick={() => setMonth(m => Math.min(11, m + 1))} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)' }}><FiChevronRight size={14}/></button>
          <span style={{ fontSize:'.7rem', fontWeight:700, background:'#eff6ff', color:'#2563EB', padding:'.1rem .4rem', borderRadius:4 }}>Today</span>
        </div>
      </div>
      <div className="dc-grid">
        {DAYS.map(d => <div key={d} className="dc-hd">{d}</div>)}
        {cells.map((c, i) => <div key={i} className={cls(c)}>{c.day}</div>)}
      </div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'.65rem', marginTop:'.65rem', fontSize:'.65rem', fontWeight:600 }}>
        <span style={{ display:'flex', alignItems:'center', gap:.3+'rem' }}><span style={{ width:8, height:8, borderRadius:'50%', background:'#2563EB', display:'inline-block' }}></span>Drive Dates</span>
        <span style={{ display:'flex', alignItems:'center', gap:.3+'rem' }}><span style={{ width:8, height:8, borderRadius:'50%', background:'#F59E0B', display:'inline-block' }}></span>Assessment Dates</span>
        <span style={{ display:'flex', alignItems:'center', gap:.3+'rem' }}><span style={{ width:8, height:8, borderRadius:'50%', background:'#10B981', display:'inline-block' }}></span>Offer Release Dates</span>
      </div>
    </div>
  );
}

/* ═══ BRANCH DOUGHNUT ═════════════════════════════════════ */
function BranchDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:BRANCH_DATA.labels, datasets:[{ data:BRANCH_DATA.values, backgroundColor:BRANCH_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'60%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem' }}>Branch-wise Participation</h3>
      <div style={{ height:150, position:'relative' }}><canvas ref={ref} /></div>
      <div style={{ display:'flex', flexDirection:'column', gap:'.25rem', marginTop:'.75rem' }}>
        {BRANCH_DATA.labels.map((l, i) => (
          <div key={l} style={{ display:'flex', alignItems:'center', gap:'.4rem', fontSize:'.7rem' }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:BRANCH_DATA.colors[i], flexShrink:0 }} />
            <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
            <span style={{ fontWeight:700 }}>{BRANCH_DATA.values[i]}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ REGISTRATION PROGRESS ═══════════════════════════════ */
function RegProgress() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem' }}>Drive Registration Progress</h3>
      {REG_PROGRESS.map(r => (
        <div className="prog-bar-item" key={r.label}>
          <span className="prog-bar-label">{r.label}</span>
          <div className="prog-bar-track"><div className="prog-bar-fill" style={{ width:`${r.pct}%`, background:r.color }} /></div>
          <span className="prog-bar-val">{r.val.toLocaleString()} ({r.pct}%)</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ RECENT ACTIVITIES ═══════════════════════════════════ */
function RecentActivities() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Recent Placement Activities</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {ACTIVITIES.map((a, i) => (
        <div className="act-item" key={i}>
          <div style={{ width:26, height:26, borderRadius:6, background:a.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.85rem', flexShrink:0 }}>{a.icon}</div>
          <div style={{ flex:1 }}>
            <p style={{ margin:0, fontSize:'.77rem', lineHeight:1.4 }}>{a.text}</p>
          </div>
          <span style={{ fontSize:'.68rem', color:'var(--text-muted)', flexShrink:0 }}>{a.time}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ UPCOMING SCHEDULE ═══════════════════════════════════ */
function UpcomingSchedule() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Upcoming Placement Schedule</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'.65rem' }}>
        {UPCOMING_SCHED.map((s, i) => (
          <div className="sched-card" key={i}>
            <div style={{ display:'flex', alignItems:'center', gap:'.6rem', marginBottom:'.35rem' }}>
              <span style={{ fontSize:'1.1rem' }}>{s.logo}</span>
              <div style={{ flex:1 }}>
                <strong style={{ fontSize:'.8rem', display:'block' }}>{s.company} – {s.name}</strong>
                <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>{s.venue} · {s.branches}</span>
              </div>
              <span style={{ fontSize:'.8rem', fontWeight:700, color:'#2563EB' }}>{s.pkg}</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>📅 {s.date}</span>
              <button className="btn-view-drive">View Drive</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ AI INSIGHTS ═════════════════════════════════════════ */
function AIInsights() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'.4rem' }}>🤖 AI Placement Drive Insights</h3>
      <div style={{ flex:1 }}>
        {AI_INSIGHTS.map((a, i) => (
          <div className="ai-dr-row" key={i}>
            <div style={{ width:24, height:24, borderRadius:5, background:a.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.75rem', flexShrink:0 }}>{a.icon}</div>
            <p style={{ fontSize:'.77rem', color:'var(--text-main)', lineHeight:1.4, margin:0 }}>{a.text}</p>
          </div>
        ))}
      </div>
      <button onClick={() => alert('Generating AI Report...')}
        style={{ marginTop:'1.1rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.52rem 1rem', fontWeight:700, fontSize:'.78rem', cursor:'pointer', width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'.4rem' }}
        onMouseEnter={e => e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e => e.currentTarget.style.background='#6D28D9'}>
        🤖 Generate AI Report
      </button>
    </div>
  );
}

/* ═══ TOP HIRING COMPANIES GRID ═══════════════════════════ */
function TopHiringGrid() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Top Hiring Companies</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(120px, 1fr))', gap:'.75rem' }}>
        {TOP_COS.map((c, i) => (
          <div className="co-hire-card" key={i}>
            <span style={{ fontSize:'1.3rem' }}>{c.logo}</span>
            <strong style={{ fontSize:'.8rem' }}>{c.name}</strong>
            <span style={{ fontSize:'.68rem', color:'var(--text-muted)' }}>{c.positions} Positions</span>
            <span style={{ fontSize:'.7rem', color:'#2563EB', fontWeight:700 }}>{c.pkg}</span>
            <span style={{ fontSize:'.68rem', color:'#10B981', fontWeight:600 }}>{c.selected} Selected</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function PDNavbar({ search, setSearch, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Placement Drives Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Manage all campus recruitment drives efficiently.</span>
        </div>
      </div>

      <div className="top-navbar-search" style={{ maxWidth:360 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search placement drives, companies..." value={search} onChange={e => setSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'.85rem', fontSize:'.68rem', fontWeight:700, background:'#f8fafc', padding:'.15rem .35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="btn-create-drive" onClick={() => alert('Create Placement Drive...')}><FiPlus size={14}/> Create Placement Drive</button>
        <button className="btn-export-drive" onClick={() => alert('Exporting...')}><FiDownload size={14}/> Export</button>

        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>9</span>
          </span>
          <span style={{ position:'relative' }}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>12</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>

        <div style={{ position:'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#2563EB', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'.8rem' }}>AV</div>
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
export default function PlacementDrivesDashboard() {
  const [activeTab, setActiveTab] = useState('placement-drives');
  const [theme,     setTheme]     = useState('light');
  const [search,    setSearch]    = useState('');

  const kpis = [
    { label:'Total Placement Drives',   value:'42',    sub:'12.5% vs last month', positive:true,  icon:'🗂', iconBg:'#dbeafe' },
    { label:'Upcoming Drives',          value:'12',    sub:'8.3% vs last month',  positive:true,  icon:'📅', iconBg:'#ede9fe' },
    { label:'Ongoing Drives',           value:'5',     sub:'2.1% vs last month',  positive:true,  icon:'⚡', iconBg:'#fef3c7' },
    { label:'Completed Drives',         value:'25',    sub:'19.7% vs last month', positive:true,  icon:'✅', iconBg:'#d1fae5' },
    { label:'Participating Companies',  value:'146',   sub:'10.3% vs last month', positive:true,  icon:'🏢', iconBg:'#dbeafe' },
    { label:'Students Registered',      value:'6,842', sub:'18.8% vs last month', positive:true,  icon:'👥', iconBg:'#cffafe' },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <PDNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Table | Status Doughnut */}
          <section style={{ display:'grid', gridTemplateColumns:'6.5fr 3.5fr', gap:'1.5rem', alignItems:'start' }}>
            <DrivesTable data={DRIVES} />
            <StatusDoughnut />
          </section>

          {/* ROW 3 — Timeline | Monthly Chart | Drive Calendar */}
          <section style={{ display:'grid', gridTemplateColumns:'3fr 4fr 3fr', gap:'1.5rem' }}>
            <DriveTimeline />
            <MonthlyChart />
            <DriveCalendar />
          </section>

          {/* ROW 4 — Top Hiring Companies */}
          <TopHiringGrid />

          {/* ROW 5 — Branch Doughnut | Reg Progress | Activities | Schedule | AI Insights */}
          <section style={{ display:'grid', gridTemplateColumns:'2fr 2.5fr 2.5fr 3fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <BranchDoughnut />
            <RegProgress />
            <RecentActivities />
            <UpcomingSchedule />
            <AIInsights />
          </section>

        </div>
      </div>
    </div>
  );
}
