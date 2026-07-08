import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiPlus, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMoreVertical, FiChevronRight
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/JobOpenings.css';

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const JOB_ROWS = [
  { logo:'🌐', title:'Software Engineer',        company:'Google',    loc:'Bangalore', exp:'0 – 2 Yrs', date:'24 May 2024', apps:320, status:'Active' },
  { logo:'❖',  title:'SDE Intern',               company:'Microsoft', loc:'Hyderabad', exp:'0 – 1 Yr',  date:'23 May 2024', apps:234, status:'Active' },
  { logo:'▲',  title:'Data Analyst',             company:'Amazon',    loc:'Bangalore', exp:'1 – 3 Yrs', date:'22 May 2024', apps:278, status:'Active' },
  { logo:'TCS',title:'System Engineer',          company:'TCS',       loc:'Pune',      exp:'0 – 2 Yrs', date:'21 May 2024', apps:410, status:'Active' },
  { logo:'If', title:'Specialist Programmer',    company:'Infosys',   loc:'Chennai',   exp:'1 – 4 Yrs', date:'20 May 2024', apps:189, status:'Active' },
  { logo:'D',  title:'Business Analyst',         company:'Deloitte',  loc:'Hyderabad', exp:'2 – 5 Yrs', date:'18 May 2024', apps:156, status:'Active' },
  { logo:'Ac', title:'Associate Software Engg',  company:'Accenture', loc:'Bangalore', exp:'0 – 1 Yr',  date:'18 May 2024', apps:305, status:'Closing Soon' },
  { logo:'Or', title:'Cloud Engineer',           company:'Oracle',    loc:'Mumbai',    exp:'1 – 3 Yrs', date:'17 May 2024', apps:142, status:'Draft' },
];

const DEPT_DATA   = { labels:['Engineering','Data Science','Product','Sales & Marketing','Finance','Others'], values:[128,56,32,28,20,20], colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444','#8B5CF6'] };
const EXP_DATA    = { labels:['Fresher','0–2 Yrs','2–5 Yrs','5–10 Yrs','10+ Yrs'], values:[96,88,62,26,12] };
const TREND_DATA  = {
  labels:['Jan','Feb','Mar','Apr','May','Jun','Jul'],
  posted:[160,185,210,230,250,265,284], active:[110,130,145,155,158,160,162],
  closed:[30,42,55,68,80,90,96], draft:[18,20,22,24,25,26,26]
};
const LOCATIONS   = [
  {label:'Bangalore', val:96,  pct:'33.8%', max:96},
  {label:'Hyderabad', val:58,  pct:'20.4%', max:96},
  {label:'Pune',      val:34,  pct:'12.0%', max:96},
  {label:'Chennai',   val:28,  pct:'9.9%',  max:96},
  {label:'Mumbai',    val:26,  pct:'9.2%',  max:96},
  {label:'Delhi NCR', val:20,  pct:'7.0%',  max:96},
  {label:'Others',    val:22,  pct:'7.7%',  max:96},
];
const SKILLS = [
  {label:'JavaScript', val:68, pct:'24.0%', color:'#2563EB'},
  {label:'Python',     val:62, pct:'21.8%', color:'#6D28D9'},
  {label:'Java',       val:54, pct:'19.0%', color:'#10B981'},
  {label:'React',      val:46, pct:'16.2%', color:'#F59E0B'},
  {label:'Node.js',    val:38, pct:'13.4%', color:'#EF4444'},
  {label:'SQL',        val:28, pct:'9.9%',  color:'#8B5CF6'},
  {label:'AWS',        val:24, pct:'8.5%',  color:'#0891b2'},
  {label:'AI/ML',      val:20, pct:'7.0%',  color:'#059669'},
  {label:'Docker',     val:16, pct:'5.6%',  color:'#dc2626'},
  {label:'Kubernetes', val:12, pct:'4.2%',  color:'#7c3aed'},
];
const TOP_COMPANIES = [
  {logo:'🌐', name:'Google',    jobs:28, pkg:'₹18.25 LPA'},
  {logo:'❖',  name:'Microsoft', jobs:24, pkg:'₹16.00 LPA'},
  {logo:'▲',  name:'Amazon',    jobs:22, pkg:'₹14.50 LPA'},
  {logo:'TCS',name:'TCS',       jobs:18, pkg:'₹5.80 LPA'},
  {logo:'If', name:'Infosys',   jobs:16, pkg:'₹6.20 LPA'},
];
const AI_INSIGHTS = [
  {icon:'📈', bg:'#eff6ff', text:'Demand for Data Scientists increased by 35% this month.',     hl:'35%'},
  {icon:'⚡', bg:'#fef3c7', text:'React developers are in high demand.',                          hl:null},
  {icon:'💰', bg:'#d1fae5', text:'Average salary for Backend roles increased by 12%.',           hl:'12%'},
  {icon:'🎯', bg:'#ede9fe', text:'Most companies prefer candidates with 0–2 years experience.',  hl:null},
];
const STATUS_SUMMARY = [
  {label:'Active Jobs',    val:162, pct:'57.0%', color:'#10B981'},
  {label:'Closing Soon',   val:28,  pct:'9.9%',  color:'#F59E0B'},
  {label:'On Hold',        val:12,  pct:'4.2%',  color:'#3B82F6'},
  {label:'Draft',          val:26,  pct:'9.2%',  color:'#6D28D9'},
  {label:'Closed',         val:96,  pct:'33.8%', color:'#94a3b8'},
];

/* ═══════════════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════════════ */
function AnimatedNumber({ target, prefix='', suffix='' }) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[₹,\s]/g,'');
    const num = parseFloat(raw);
    if (isNaN(num)) { setDisplay(target); return; }
    let cur = 0;
    const steps = 28;
    const inc   = num / steps;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(timer); setDisplay(target); }
      else {
        if (typeof target === 'string' && target.includes('LPA'))
          setDisplay(`${prefix}${cur.toFixed(2)} LPA`);
        else
          setDisplay(`${prefix}${Math.floor(cur).toLocaleString()}${suffix}`);
      }
    }, 600 / steps);
    return () => clearInterval(timer);
  }, [target]);
  return <>{display}</>;
}

/* ═══════════════════════════════════════════════════════════
   KPI CARD
═══════════════════════════════════════════════════════════ */
function KPICard({ label, value, change, positive=true, icon, iconBg, sub }) {
  return (
    <div className="kpi-card-premium" style={{ position:'relative', overflow:'hidden' }}>
      <div className="kpi-card-header">
        <span className="kpi-title">{label}</span>
        <div style={{ width:38, height:38, borderRadius:9, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem' }}>{icon}</div>
      </div>
      <div className="kpi-value-premium"><AnimatedNumber target={value} /></div>
      {sub && <div style={{ fontSize:'0.72rem', color:'var(--text-muted)', marginBottom:'0.15rem' }}>{sub}</div>}
      <div style={{ fontSize:'0.73rem', fontWeight:600, color: positive?'#10B981':'#EF4444' }}>
        {positive ? '↑' : '↓'} {change} vs last month
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   JOB TABLE
═══════════════════════════════════════════════════════════ */
function JobTable({ data }) {
  const [rows,    setRows]    = useState(data);
  const [sortCol, setSortCol] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [search,  setSearch]  = useState('');
  const [page,    setPage]    = useState(1);
  const PER_PAGE = 8;

  const filtered = rows.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.company.toLowerCase().includes(search.toLowerCase())
  );
  const paged    = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const pages    = Math.ceil(filtered.length / PER_PAGE);

  const sort = col => {
    const asc = sortCol===col ? !sortAsc : true;
    setSortCol(col); setSortAsc(asc);
    setRows([...rows].sort((a,b)=> {
      let A=a[col], B=b[col];
      if (col==='apps') { A=parseInt(A); B=parseInt(B); }
      return asc ? (A>B?1:-1) : (A<B?1:-1);
    }));
  };

  const statusClass = s =>
    s==='Active' ? 'pill pill-active' : s==='Closing Soon' ? 'pill pill-closing' : s==='Draft' ? 'pill pill-draft' : 'pill pill-closed';

  const Th = ({col, children}) => (
    <th onClick={()=>sort(col)} style={{cursor:'pointer'}}>
      {children} {sortCol===col?(sortAsc?'▲':'▼'):''}
    </th>
  );

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1.1rem 1.4rem', borderBottom:'1px solid var(--border)' }}>
        <h3 style={{ fontSize:'1rem', fontWeight:700 }}>Recent Job Openings</h3>
        <div style={{ display:'flex', gap:'0.65rem', alignItems:'center' }}>
          <div style={{ position:'relative' }}>
            <input
              value={search} onChange={e=>{setSearch(e.target.value); setPage(1);}}
              placeholder="Search jobs..."
              style={{ padding:'0.38rem 0.75rem 0.38rem 2rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'0.78rem', outline:'none', width:170 }}
            />
            <FiSearch style={{ position:'absolute', left:'0.6rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'0.85rem' }} />
          </div>
          <a href="#" style={{ fontSize:'0.75rem', fontWeight:600, color:'#2563EB', textDecoration:'none' }}>View All</a>
        </div>
      </div>

      <div style={{ overflowX:'auto', maxHeight:340, overflowY:'auto' }}>
        <table className="jobs-table">
          <thead>
            <tr>
              <Th col="title">Job Title</Th>
              <Th col="company">Company</Th>
              <Th col="loc">Location</Th>
              <Th col="exp">Experience</Th>
              <Th col="date">Posted On</Th>
              <Th col="apps">Applications</Th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {paged.map((r,i) => (
              <tr key={i}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.55rem' }}>
                    <div style={{ width:26, height:26, borderRadius:5, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.95rem' }}>{r.logo}</div>
                    <span style={{ fontWeight:600 }}>{r.title}</span>
                  </div>
                </td>
                <td style={{ color:'var(--text-muted)' }}>{r.company}</td>
                <td>📍 {r.loc}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.exp}</td>
                <td style={{ color:'var(--text-muted)', fontSize:'0.75rem' }}>{r.date}</td>
                <td><strong>{r.apps}</strong></td>
                <td><span className={statusClass(r.status)}>{r.status}</span></td>
                <td><button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:'1rem' }}><FiMoreVertical /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ padding:'0.6rem 1.4rem', borderTop:'1px solid var(--border)', display:'flex', gap:'0.4rem', justifyContent:'flex-end', alignItems:'center' }}>
          {Array.from({length:pages},(_,i)=>(
            <button key={i} onClick={()=>setPage(i+1)}
              style={{ width:26, height:26, borderRadius:4, border:'1px solid var(--border)', background: page===i+1?'#2563EB':'#fff', color: page===i+1?'#fff':'var(--text-main)', cursor:'pointer', fontSize:'0.75rem', fontWeight:600 }}>
              {i+1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DOUGHNUT — Jobs by Department
═══════════════════════════════════════════════════════════ */
function DeptDoughnut() {
  const ref  = useRef(null);
  const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:DEPT_DATA.labels, datasets:[{ data:DEPT_DATA.values, backgroundColor:DEPT_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Jobs by Department</h3>
        <a href="#" style={{ fontSize:'0.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:130, height:130, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.35rem' }}>284</strong>
            <span style={{ fontSize:'0.6rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'0.32rem', fontSize:'0.73rem' }}>
          {DEPT_DATA.labels.map((l,i)=>(
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:DEPT_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{DEPT_DATA.values[i]} ({((DEPT_DATA.values[i]/284)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   VERTICAL BAR CHART — Jobs by Experience
═══════════════════════════════════════════════════════════ */
function ExpBarChart() {
  const ref  = useRef(null);
  const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'bar',
      data:{ labels:EXP_DATA.labels, datasets:[{ label:'Jobs', data:EXP_DATA.values, backgroundColor:'#6D28D9', borderRadius:4, borderSkipped:false }] },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false } },
        scales:{
          y:{ grid:{ color:'#f1f5f9' }, ticks:{ stepSize:20 }, max:120 },
          x:{ grid:{ display:false } }
        }
      }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Jobs by Experience Level</h3>
        <a href="#" style={{ fontSize:'0.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ height:210, position:'relative' }}>
        <canvas ref={ref} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LINE CHART — Job Openings Trend
═══════════════════════════════════════════════════════════ */
function TrendLineChart() {
  const ref  = useRef(null);
  const inst = useRef(null);
  const [range, setRange] = useState('This Year');

  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels: TREND_DATA.labels,
        datasets:[
          { label:'Posted',  data:TREND_DATA.posted,  borderColor:'#2563EB', backgroundColor:'rgba(37,99,235,0.1)', fill:true,  tension:0.35, borderWidth:2, pointRadius:3 },
          { label:'Active',  data:TREND_DATA.active,  borderColor:'#10B981', backgroundColor:'transparent',          fill:false, tension:0.35, borderWidth:2, pointRadius:3 },
          { label:'Closed',  data:TREND_DATA.closed,  borderColor:'#F59E0B', backgroundColor:'transparent',          fill:false, tension:0.35, borderWidth:2, pointRadius:3 },
          { label:'Draft',   data:TREND_DATA.draft,   borderColor:'#EF4444', backgroundColor:'transparent',          fill:false, tension:0.35, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, padding:12, font:{ size:11 } } } },
        scales:{
          y:{ grid:{ color:'#f1f5f9' }, ticks:{ stepSize:50 } },
          x:{ grid:{ display:false } }
        }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Job Openings Trend</h3>
        <select value={range} onChange={e=>setRange(e.target.value)}
          style={{ padding:'0.28rem 0.6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'0.75rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <div style={{ height:200, position:'relative' }}>
        <canvas ref={ref} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   JOBS BY LOCATION (progress bars)
═══════════════════════════════════════════════════════════ */
function LocationBars() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1.1rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Jobs by Location</h3>
        <a href="#" style={{ fontSize:'0.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {LOCATIONS.map(l=>(
        <div className="loc-bar-item" key={l.label}>
          <span className="loc-bar-label">{l.label}</span>
          <div className="loc-bar-track"><div className="loc-bar-fill" style={{ width:`${(l.val/l.max)*100}%` }} /></div>
          <span className="loc-bar-val">{l.val} ({l.pct})</span>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TOP HIRING COMPANIES
═══════════════════════════════════════════════════════════ */
function TopHiringCompanies() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.85rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Top Hiring Companies</h3>
        <a href="#" style={{ fontSize:'0.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {TOP_COMPANIES.map((c,i)=>(
        <div className="company-mini-row" key={i}>
          <div style={{ width:28, height:28, borderRadius:6, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', flexShrink:0 }}>{c.logo}</div>
          <div style={{ flex:1 }}>
            <strong style={{ fontSize:'0.82rem', display:'block' }}>{c.name}</strong>
            <span style={{ fontSize:'0.7rem', color:'var(--text-muted)' }}>{c.pkg}</span>
          </div>
          <span style={{ fontSize:'0.78rem', fontWeight:700, color:'#2563EB' }}>{c.jobs} Jobs</span>
          <FiChevronRight style={{ color:'var(--text-muted)', fontSize:'0.9rem' }} />
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   JOBS BY SKILL
═══════════════════════════════════════════════════════════ */
function SkillBars() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1.1rem' }}>
        <h3 style={{ fontSize:'0.95rem', fontWeight:700 }}>Jobs by Skill</h3>
        <a href="#" style={{ fontSize:'0.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ columns:2, columnGap:'1.5rem' }}>
        {SKILLS.map(s=>(
          <div className="skill-bar-item" key={s.label} style={{ breakInside:'avoid' }}>
            <span className="skill-bar-label">{s.label}</span>
            <div className="skill-bar-track"><div className="skill-bar-fill" style={{ width:`${(s.val/68)*100}%`, background:s.color }} /></div>
            <span className="skill-bar-val">{s.val} ({s.pct})</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AI JOB INSIGHTS
═══════════════════════════════════════════════════════════ */
function AIJobInsights() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.4rem' }}>🤖 AI Job Insights</h3>
      <div style={{ flex:1 }}>
        {AI_INSIGHTS.map((item,i)=>(
          <div className="ai-job-row" key={i}>
            <div className="ai-job-icon" style={{ background:item.bg }}>{item.icon}</div>
            <p style={{ fontSize:'0.79rem', color:'var(--text-main)', lineHeight:1.45, margin:0 }}>{item.text}</p>
          </div>
        ))}
      </div>
      <button
        onClick={()=>alert('Loading detailed AI job insights...')}
        style={{ marginTop:'1.25rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'0.58rem 1rem', fontWeight:700, fontSize:'0.8rem', cursor:'pointer', width:'100%', transition:'0.2s' }}
        onMouseEnter={e=>e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e=>e.currentTarget.style.background='#6D28D9'}
      >
        View Detailed AI Insights →
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STATUS SUMMARY
═══════════════════════════════════════════════════════════ */
function StatusSummary() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem 1.5rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:'1.1rem' }}>Active Job Openings by Status</h3>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'1.25rem' }}>
        {STATUS_SUMMARY.map(s=>(
          <div key={s.label}>
            <div className="status-summary-label" style={{ color:s.color }}>{s.label}</div>
            <div className="status-summary-value">{s.val}</div>
            <div className="status-summary-pct">{s.pct}</div>
            <div style={{ marginTop:'0.4rem', height:4, background:'#e2e8f0', borderRadius:2, overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:2, background:s.color, width:s.pct, transition:'width 0.8s ease' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
function JobNavbar({ globalSearch, setGlobalSearch, themeMode, setThemeMode }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Job Openings Dashboard</h2>
          <span style={{ fontSize:'0.73rem', color:'var(--text-muted)' }}>Manage and track all job openings across companies.</span>
        </div>
      </div>

      <div className="top-navbar-search" style={{ maxWidth:400 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search jobs by title, company, skills..." value={globalSearch} onChange={e=>setGlobalSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'0.85rem', fontSize:'0.68rem', fontWeight:700, background:'#f8fafc', padding:'0.15rem 0.35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
        <button className="btn-post-job" onClick={()=>alert('Post New Job flow...')}><FiPlus /> Post New Job</button>

        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }} onClick={()=>alert('Notifications')}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'0.6rem', fontWeight:700 }}>9</span>
          </span>
          <span style={{ position:'relative' }} onClick={()=>alert('Messages')}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'0.6rem', fontWeight:700 }}>3</span>
          </span>
          <span onClick={()=>setThemeMode(themeMode==='light'?'dark':'light')}>
            {themeMode==='light'?<FiMoon />:<FiSun />}
          </span>
        </div>

        <div style={{ position:'relative' }}>
          <div onClick={()=>setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'0.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#2563EB', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize:'0.85rem', color:'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position:'absolute', right:0, top:'110%', width:150, background:'#fff', border:'1px solid var(--border)', borderRadius:6, boxShadow:'var(--shadow-md)', zIndex:1000, overflow:'hidden' }}>
              <a href="#" style={{ display:'block', padding:'0.5rem 1rem', fontSize:'0.8rem', color:'var(--text-main)', textDecoration:'none' }} onClick={()=>setOpen(false)}>My Profile</a>
              <a href="#" style={{ display:'block', padding:'0.5rem 1rem', fontSize:'0.8rem', color:'var(--text-main)', textDecoration:'none' }} onClick={()=>setOpen(false)}>Settings</a>
              <a href="/login" style={{ display:'block', padding:'0.5rem 1rem', fontSize:'0.8rem', color:'#EF4444', textDecoration:'none', borderTop:'1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
export default function JobOpeningsDashboard() {
  const [activeTab,    setActiveTab]    = useState('job-openings');
  const [themeMode,    setThemeMode]    = useState('light');
  const [globalSearch, setGlobalSearch] = useState('');

  const kpis = [
    { label:'Total Jobs',        value:'284',        change:'18.7%', positive:true,  icon:'💼', iconBg:'#ede9fe' },
    { label:'Active Jobs',       value:'162',        change:'14.3%', positive:true,  icon:'✅', iconBg:'#d1fae5' },
    { label:'Closed Jobs',       value:'96',         change:'8.5%',  positive:true,  icon:'🔒', iconBg:'#fef3c7' },
    { label:'Draft Jobs',        value:'26',         change:'5.2%',  positive:false, icon:'📝', iconBg:'#fee2e2' },
    { label:'Highest Package',   value:'₹52.00 LPA', change:'',      positive:true,  icon:'🏆', iconBg:'#dbeafe', sub:'Software Engineer – Google' },
    { label:'Avg Package',       value:'₹8.75 LPA',  change:'9.2%',  positive:true,  icon:'💰', iconBg:'#ede9fe' },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <JobNavbar globalSearch={globalSearch} setGlobalSearch={setGlobalSearch} themeMode={themeMode} setThemeMode={setThemeMode} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPI Cards */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k,i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Table | Doughnut | Bar */}
          <section style={{ display:'grid', gridTemplateColumns:'4.8fr 2.4fr 2.8fr', gap:'1.5rem' }}>
            <JobTable data={JOB_ROWS} />
            <DeptDoughnut />
            <ExpBarChart />
          </section>

          {/* ROW 3 — Line | Location | Top Companies */}
          <section style={{ display:'grid', gridTemplateColumns:'4.8fr 2.4fr 2.8fr', gap:'1.5rem' }}>
            <TrendLineChart />
            <LocationBars />
            <TopHiringCompanies />
          </section>

          {/* ROW 4 — Skills | AI Insights */}
          <section style={{ display:'grid', gridTemplateColumns:'6fr 4fr', gap:'1.5rem' }}>
            <SkillBars />
            <AIJobInsights />
          </section>

          {/* BOTTOM — Status Summary */}
          <StatusSummary />

        </div>
      </div>
    </div>
  );
}
