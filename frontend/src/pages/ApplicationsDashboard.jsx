import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMoreVertical, FiChevronRight,
  FiFilter, FiDownload
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Applications.css';

/* ═══ DATA ══════════════════════════════════════════════════ */
const APPS_ROWS = [
  { initials:'RS', name:'Riya Sharma',   dept:'CSE – Final Year', job:'Software Engineer',    cLogo:'🌐', company:'Google',    date:'24 May 2024', status:'Shortlisted', stage:'Technical Round' },
  { initials:'AP', name:'Arjun Patel',   dept:'IT – Final Year',  job:'SDE Intern',           cLogo:'❖',  company:'Microsoft', date:'23 May 2024', status:'In Process',  stage:'HR Round' },
  { initials:'SI', name:'Sneha Iyer',    dept:'CSE – Final Year', job:'Data Analyst',         cLogo:'▲',  company:'Amazon',    date:'22 May 2024', status:'Applied',     stage:'Application' },
  { initials:'RM', name:'Rahul Mehta',   dept:'ECE – Final Year', job:'System Engineer',      cLogo:'TCS',company:'TCS',       date:'21 May 2024', status:'Shortlisted', stage:'Technical Round' },
  { initials:'AS', name:'Ananya Singh',  dept:'IT – Pre Final',   job:'Business Analyst',    cLogo:'D',  company:'Deloitte',  date:'20 May 2024', status:'In Process',  stage:'Interview Round' },
  { initials:'VN', name:'Vikram Nair',   dept:'CSE – Final Year', job:'Cloud Engineer',       cLogo:'AWS',company:'AWS',       date:'19 May 2024', status:'Rejected',    stage:'-' },
  { initials:'PV', name:'Pooja Verma',   dept:'CSE – Pre Final',  job:'Frontend Developer',  cLogo:'If', company:'Infosys',   date:'18 May 2024', status:'Applied',     stage:'Application' },
  { initials:'KM', name:'Karan Malhotra',dept:'IT – Final Year',  job:'DevOps Engineer',     cLogo:'Ac', company:'Accenture', date:'17 May 2024', status:'In Process',  stage:'Technical Round' },
];

const FUNNEL = [
  { label:'Applied',     val:2856, pct:'100%', color:'#2563EB', width:'100%' },
  { label:'Shortlisted', val:856,  pct:'30.0%',color:'#6D28D9', width:'75%'  },
  { label:'In Process',  val:512,  pct:'17.9%',color:'#F59E0B', width:'55%'  },
  { label:'Selected',    val:168,  pct:'5.9%', color:'#10B981', width:'38%'  },
  { label:'Rejected',    val:72,   pct:'2.5%', color:'#EF4444', width:'24%'  },
];

const SOURCES = [
  { label:'Company Careers Page', val:'1,256 (44.0%)', pct:88, color:'#2563EB', icon:'🏢' },
  { label:'College Portal',       val:'832 (29.1%)',   pct:66, color:'#6D28D9', icon:'🎓' },
  { label:'LinkedIn',             val:'412 (14.4%)',   pct:33, color:'#0077b5', icon:'💼' },
  { label:'Referral',             val:'256 (9.0%)',    pct:20, color:'#10B981', icon:'🤝' },
  { label:'Other',                val:'100 (3.5%)',    pct:8,  color:'#94a3b8', icon:'🔗' },
];

const TOP_JOBS = [
  { label:'Software Engineer',  val:842, max:842 },
  { label:'SDE Intern',         val:512, max:842 },
  { label:'Data Analyst',       val:382, max:842 },
  { label:'System Engineer',    val:298, max:842 },
  { label:'Frontend Developer', val:246, max:842 },
];

const TOP_COS = [
  { logo:'🌐', name:'Google',    apps:320, rate:'28.4%' },
  { logo:'❖',  name:'Microsoft', apps:234, rate:'22.3%' },
  { logo:'▲',  name:'Amazon',    apps:228, rate:'18.6%' },
  { logo:'TCS',name:'TCS',       apps:198, rate:'14.1%' },
  { logo:'If', name:'Infosys',   apps:184, rate:'12.2%' },
];

const AI_INSIGHTS = [
  { icon:'📈', bg:'#eff6ff', text:'Applications increased by 18.4% this month.' },
  { icon:'🌟', bg:'#fef3c7', text:'Google is the top hiring company this month.' },
  { icon:'💼', bg:'#d1fae5', text:'Software Engineer is the most applied role.' },
  { icon:'🎯', bg:'#ede9fe', text:'5.9% selection rate this year.' },
];

const QUICK_STATS = [
  { label:'Avg Time to Shortlist', val:'4.2 Days' },
  { label:'Avg Interview Delay',   val:'6.8 Days' },
  { label:'Offer Conversion Rate', val:'68.5%'    },
  { label:'Average Package',       val:'₹8.75 LPA'},
  { label:'Highest Package',       val:'₹52 LPA'  },
  { label:'Lowest Package',        val:'₹3.5 LPA' },
  { label:'Acceptance Rate',       val:'84.2%'    },
];

/* ═══ ANIMATED COUNTER ════════════════════════════════════ */
function AnimNum({ target }) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[,%\s]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setDisplay(target); return; }
    let cur = 0; const steps = 28; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setDisplay(target); }
      else { setDisplay(Math.floor(cur).toLocaleString()); }
    }, 600 / steps);
    return () => clearInterval(t);
  }, [target]);
  return <>{display}</>;
}

/* ═══ KPI CARD ════════════════════════════════════════════ */
function KPICard({ label, value, sub, icon, iconBg, positive = true }) {
  return (
    <div className="kpi-card-premium">
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div style={{ width:36, height:36, borderRadius:9, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.15rem' }}>{icon}</div>
      </div>
      <div className="kpi-value-premium"><AnimNum target={value} /></div>
      <div style={{ fontSize:'0.72rem', fontWeight:600, color: positive ? '#10B981' : '#EF4444', marginTop:'0.15rem' }}>
        {positive ? '↑' : '↓'} {sub}
      </div>
    </div>
  );
}

/* ═══ APPLICATIONS TABLE ══════════════════════════════════ */
function ApplicationsTable({ data }) {
  const [tab,    setTab]    = useState('All');
  const [search, setSearch] = useState('');
  const [page,   setPage]   = useState(1);
  const [sortCol,setSortCol]= useState('');
  const [sortAsc,setSortAsc]= useState(true);
  const TABS = ['All','Applied','Shortlisted','In Process','Selected','Rejected'];
  const PER  = 8;

  const filtered = data.filter(r => {
    const matchTab = tab === 'All' || r.status === tab;
    const matchSrc = r.name.toLowerCase().includes(search.toLowerCase()) ||
                     r.company.toLowerCase().includes(search.toLowerCase()) ||
                     r.job.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSrc;
  });
  const pages = Math.ceil(filtered.length / PER);
  const paged = filtered.slice((page - 1) * PER, page * PER);

  const pillClass = s => ({
    'Shortlisted': 'pill-shortlisted',
    'Applied':     'pill-applied',
    'In Process':  'pill-inprocess',
    'Selected':    'pill-selected',
    'Rejected':    'pill-rejected',
  }[s] || 'pill-applied');

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ padding:'1rem 1.25rem', borderBottom:'1px solid var(--border)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.85rem' }}>
          <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>All Applications</h3>
          <div style={{ position:'relative' }}>
            <input value={search} onChange={e=>{setSearch(e.target.value); setPage(1);}}
              placeholder="Search applications..."
              style={{ padding:'0.35rem 0.75rem 0.35rem 2rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.76rem', outline:'none', width:190 }} />
            <FiSearch style={{ position:'absolute', left:'.6rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'.85rem' }} />
          </div>
        </div>
        <div className="tab-strip">
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${tab===t?'active':''}`} onClick={()=>{setTab(t); setPage(1);}}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ overflowX:'auto', maxHeight:310, overflowY:'auto' }}>
        <table className="apps-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Job Title</th>
              <th>Company</th>
              <th>Applied On</th>
              <th>Status</th>
              <th>Stage</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.55rem' }}>
                    <div className="s-avatar">{r.initials}</div>
                    <div>
                      <div style={{ fontWeight:600, fontSize:'.8rem' }}>{r.name}</div>
                      <div style={{ fontSize:'.68rem', color:'var(--text-muted)' }}>{r.dept}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight:500 }}>{r.job}</td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.45rem' }}>
                    <span style={{ width:20, height:20, borderRadius:4, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.8rem' }}>{r.cLogo}</span>
                    <span style={{ color:'var(--text-muted)', fontSize:'.78rem' }}>{r.company}</span>
                  </div>
                </td>
                <td style={{ color:'var(--text-muted)', fontSize:'.74rem' }}>{r.date}</td>
                <td><span className={pillClass(r.status)}>{r.status}</span></td>
                <td style={{ color:'var(--text-muted)', fontSize:'.74rem' }}>{r.stage}</td>
                <td><button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:'1rem' }}><FiMoreVertical /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ padding:'.6rem 1.25rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>Showing 1 to {Math.min(PER, filtered.length)} of {filtered.length.toLocaleString()} results</span>
        <div style={{ display:'flex', gap:'.35rem' }}>
          {Array.from({ length: Math.min(pages, 5) }, (_, i) => (
            <button key={i} onClick={()=>setPage(i+1)}
              style={{ width:26, height:26, borderRadius:4, border:'1px solid var(--border)', background: page===i+1?'#2563EB':'#fff', color: page===i+1?'#fff':'var(--text-main)', cursor:'pointer', fontSize:'.74rem', fontWeight:600 }}>
              {i+1}
            </button>
          ))}
          {pages > 5 && <span style={{ fontSize:'.72rem', alignSelf:'center', color:'var(--text-muted)' }}>... {pages}</span>}
        </div>
      </div>
    </div>
  );
}

/* ═══ FUNNEL CHART ════════════════════════════════════════ */
function FunnelChart() {
  const [range, setRange] = useState('This Year');
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Application Funnel</h3>
        <select value={range} onChange={e=>setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.74rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>

      <div style={{ display:'flex', gap:'1.25rem' }}>
        {/* Funnel bars */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.4rem', alignItems:'center' }}>
          {FUNNEL.map((f, i) => (
            <div key={i} className="funnel-bar" style={{ background:f.color, width:f.width, height:38, minWidth:80 }}>
              {f.val.toLocaleString()}
            </div>
          ))}
        </div>
        {/* Legend */}
        <div style={{ display:'flex', flexDirection:'column', gap:'.55rem', justifyContent:'center', minWidth:140 }}>
          {FUNNEL.map((f, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'.4rem', fontSize:'.73rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:f.color, flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{f.label}</span>
              <span style={{ fontWeight:700 }}>{f.val.toLocaleString()} ({f.pct})</span>
            </div>
          ))}
          <div style={{ marginTop:'.6rem', background:'#d1fae5', color:'#065f46', borderRadius:6, padding:'.35rem .65rem', fontSize:'.72rem', fontWeight:700, textAlign:'center' }}>
            Overall Selection Rate: 5.9%
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══ DOUGHNUT — by Status ════════════════════════════════ */
function StatusDoughnut() {
  const ref  = useRef(null);
  const inst = useRef(null);
  const colors = ['#2563EB','#6D28D9','#F59E0B','#10B981','#EF4444'];
  const vals   = [1248, 856, 512, 168, 72];
  const labels = ['Applied','Shortlisted','In Process','Selected','Rejected'];
  const pcts   = ['43.7%','30.0%','17.9%','5.9%','2.5%'];

  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels, datasets:[{ data:vals, backgroundColor:colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Applications by Status</h3>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:140, height:140, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.35rem' }}>2,856</strong>
            <span style={{ fontSize:'.6rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.73rem', display:'flex', flexDirection:'column', gap:'.38rem' }}>
          {labels.map((l,i)=>(
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{vals[i].toLocaleString()} ({pcts[i]})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ APPLICATIONS BY SOURCE ══════════════════════════════ */
function SourceBars() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1.1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Applications by Source</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {SOURCES.map(s => (
        <div className="src-bar-item" key={s.label}>
          <span className="src-bar-label"><span>{s.icon}</span> {s.label}</span>
          <div className="src-bar-track"><div className="src-bar-fill" style={{ width:`${s.pct}%`, background:s.color }} /></div>
          <span className="src-bar-val">{s.val}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ TREND LINE CHART ════════════════════════════════════ */
function TrendLine() {
  const ref  = useRef(null);
  const inst = useRef(null);
  const [range, setRange] = useState('This Year');

  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels:['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[
          { label:'Applied',     data:[900,1020,1140,1200,1230,1248], borderColor:'#2563EB', backgroundColor:'rgba(37,99,235,.1)', fill:true, tension:.4, borderWidth:2.5, pointRadius:3 },
          { label:'Shortlisted', data:[240,280,350,420,500,856],      borderColor:'#6D28D9', backgroundColor:'transparent',       fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Selected',    data:[40,55,80,100,130,168],         borderColor:'#10B981', backgroundColor:'transparent',       fill:false, tension:.4, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, padding:12, font:{ size:11 } } } },
        scales:{
          y:{ grid:{ color:'#f1f5f9' }, ticks:{ stepSize:200 }, max:1400 },
          x:{ grid:{ display:false } }
        }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Applications Trend</h3>
        <select value={range} onChange={e=>setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.74rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:200, position:'relative' }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ TOP APPLIED JOBS ════════════════════════════════════ */
function TopJobs() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1.1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Top Applied Jobs</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {TOP_JOBS.map(j=>(
        <div className="rank-bar-item" key={j.label}>
          <span className="rank-bar-label">{j.label}</span>
          <div className="rank-bar-track"><div className="rank-bar-fill" style={{ width:`${(j.val/j.max)*100}%` }} /></div>
          <span className="rank-bar-val">{j.val}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ TOP COMPANIES ═══════════════════════════════════════ */
function TopCompanies() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.85rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Top Companies by Applications</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {TOP_COS.map((c,i)=>(
        <div className="co-rank-row" key={i}>
          <div style={{ width:28, height:28, borderRadius:6, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.95rem', flexShrink:0 }}>{c.logo}</div>
          <div style={{ flex:1 }}>
            <strong style={{ fontSize:'.82rem', display:'block' }}>{c.name}</strong>
            <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>Selection Rate: {c.rate}</span>
          </div>
          <span style={{ fontSize:'.8rem', fontWeight:700, color:'#2563EB' }}>{c.apps}</span>
          <FiChevronRight style={{ color:'var(--text-muted)', fontSize:'.9rem' }} />
        </div>
      ))}
    </div>
  );
}

/* ═══ AI INSIGHTS ═════════════════════════════════════════ */
function AIInsights() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'.4rem' }}>🤖 Applications Insights</h3>
      <div style={{ flex:1 }}>
        {AI_INSIGHTS.map((item,i)=>(
          <div className="ai-ins-row" key={i}>
            <div style={{ width:26, height:26, borderRadius:6, background:item.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.8rem', flexShrink:0 }}>{item.icon}</div>
            <p style={{ fontSize:'.79rem', color:'var(--text-main)', lineHeight:1.45, margin:0 }}>{item.text}</p>
          </div>
        ))}
      </div>
      <button onClick={()=>alert('Detailed AI insights...')}
        style={{ marginTop:'1.25rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.55rem 1rem', fontWeight:700, fontSize:'.8rem', cursor:'pointer', width:'100%' }}
        onMouseEnter={e=>e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e=>e.currentTarget.style.background='#6D28D9'}>
        View Detailed Insights
      </button>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function AppNavbar({ search, setSearch, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Applications Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Track and manage all student applications in one place.</span>
        </div>
      </div>

      <div className="top-navbar-search" style={{ maxWidth:360 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search by student, job, company..." value={search} onChange={e=>setSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'.85rem', fontSize:'.68rem', fontWeight:700, background:'#f8fafc', padding:'.15rem .35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="btn-filter" onClick={()=>alert('Filter panel...')}><FiFilter /> Filters</button>
        <button className="btn-export" onClick={()=>alert('Exporting report...')}><FiDownload /> Export Report</button>

        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }} onClick={()=>alert('Notifications')}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>9</span>
          </span>
          <span style={{ position:'relative' }} onClick={()=>alert('Messages')}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>3</span>
          </span>
          <span onClick={()=>setTheme(theme==='light'?'dark':'light')}>
            {theme==='light'?<FiMoon />:<FiSun />}
          </span>
        </div>

        <div style={{ position:'relative' }}>
          <div onClick={()=>setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#2563EB', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize:'.85rem', color:'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position:'absolute', right:0, top:'110%', width:150, background:'#fff', border:'1px solid var(--border)', borderRadius:6, boxShadow:'var(--shadow-md)', zIndex:1000, overflow:'hidden' }}>
              <a href="#" style={{ display:'block', padding:'.5rem 1rem', fontSize:'.8rem', color:'var(--text-main)', textDecoration:'none' }} onClick={()=>setOpen(false)}>My Profile</a>
              <a href="/login" style={{ display:'block', padding:'.5rem 1rem', fontSize:'.8rem', color:'#EF4444', textDecoration:'none', borderTop:'1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function ApplicationsDashboard() {
  const [activeTab,  setActiveTab]  = useState('applications');
  const [theme,      setTheme]      = useState('light');
  const [search,     setSearch]     = useState('');

  const kpis = [
    { label:'Total Applications', value:'2,856', sub:'18.4% vs last month', icon:'📄', iconBg:'#dbeafe', positive:true  },
    { label:'Applied',            value:'1,248', sub:'43.7% of total',      icon:'✈',  iconBg:'#ede9fe', positive:true  },
    { label:'Shortlisted',        value:'856',   sub:'30.0% of total',      icon:'✅', iconBg:'#d1fae5', positive:true  },
    { label:'In Process',         value:'512',   sub:'17.9% of total',      icon:'⏳', iconBg:'#fef3c7', positive:true  },
    { label:'Selected',           value:'168',   sub:'5.9% of total',       icon:'👍', iconBg:'#d1fae5', positive:true  },
    { label:'Rejected',           value:'72',    sub:'2.5% of total',       icon:'❌', iconBg:'#fee2e2', positive:false },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <AppNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k,i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Table | Funnel */}
          <section style={{ display:'grid', gridTemplateColumns:'5.5fr 4.5fr', gap:'1.5rem' }}>
            <ApplicationsTable data={APPS_ROWS} />
            <FunnelChart />
          </section>

          {/* ROW 3 — Doughnut | Source Bars */}
          <section style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }}>
            <StatusDoughnut />
            <SourceBars />
          </section>

          {/* ROW 4 — Trend | Top Jobs | Top Companies */}
          <section style={{ display:'grid', gridTemplateColumns:'4fr 3fr 3fr', gap:'1.5rem' }}>
            <TrendLine />
            <TopJobs />
            <TopCompanies />
          </section>

          {/* ROW 5 — AI Insights (full width) */}
          <AIInsights />

          {/* BOTTOM — Quick Statistics strip */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'1rem' }}>
            {QUICK_STATS.map(s => (
              <div className="quick-stat-card" key={s.label}>
                <div className="quick-stat-label">{s.label}</div>
                <div className="quick-stat-value">{s.val}</div>
              </div>
            ))}
          </section>

        </div>
      </div>
    </div>
  );
}
