import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiMoreVertical, FiCalendar, FiPlus, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Interviews.css';

/* ═══ DATA ══════════════════════════════════════════════════ */
const UPCOMING_ROWS = [
  { initials:'RS', name:'Riya Sharma',   cLogo:'🌐', company:'Google',    role:'Software Engineer', round:'Technical', mode:'Online',  time:'10:00 AM', interviewer:'Rohit K.' },
  { initials:'AP', name:'Arjun Patel',   cLogo:'❖',  company:'Microsoft', role:'SDE Intern',        round:'HR',        mode:'Online',  time:'11:30 AM', interviewer:'Priya S.' },
  { initials:'SI', name:'Sneha Iyer',    cLogo:'▲',  company:'Amazon',    role:'Data Analyst',      round:'Technical', mode:'Offline', time:'02:00 PM', interviewer:'Ankit M.' },
  { initials:'RM', name:'Rahul Mehta',   cLogo:'TCS',company:'TCS',       role:'System Engineer',   round:'Managerial',mode:'Online',  time:'03:30 PM', interviewer:'Vikas J.' },
  { initials:'AS', name:'Ananya Singh',  cLogo:'D',  company:'Deloitte',  role:'Business Analyst',  round:'HR',        mode:'Online',  time:'04:30 PM', interviewer:'Neha R.' },
];

const COMPLETED_ROWS = [
  { initials:'VN', name:'Vikram Nair',    cLogo:'If', company:'Infosys',  role:'Cloud Engineer',     round:'Technical', score:4.5, fb:'Very Good', date:'24 May 2024' },
  { initials:'PV', name:'Pooja Verma',    cLogo:'Ac', company:'Accenture',role:'Frontend Developer',  round:'Technical', score:4.0, fb:'Good',      date:'24 May 2024' },
  { initials:'KM', name:'Karan Malhotra', cLogo:'Wi', company:'Wipro',    role:'DevOps Engineer',     round:'Managerial',score:4.2, fb:'Good',      date:'23 May 2024' },
  { initials:'NG', name:'Neha Gupta',     cLogo:'Or', company:'Oracle',   role:'SDE Intern',          round:'HR',        score:4.8, fb:'Excellent',  date:'23 May 2024' },
];

const STAGE_DATA   = { labels:['Technical','HR','Managerial','Group Discussion','Others'], values:[62,36,24,18,12], colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444'] };
const MODE_DATA    = { labels:['Online','Offline'], values:[108,44], colors:['#2563EB','#F59E0B'] };

const TREND_LABELS = ['1 May','6 May','11 May','16 May','21 May','26 May','31 May'];
const TREND        = {
  scheduled:  [60,75,82,90,88,92,95],
  completed:  [52,68,74,80,78,82,86],
  missed:     [8,12,10,14,12,18,20],
};

const TOP_INTERVIEWERS = [
  { initials:'RK', bg:'#2563EB', name:'Rohit Kumar',   co:'Google',    title:'Technical Lead',     count:32, rating:4.6 },
  { initials:'PS', bg:'#6D28D9', name:'Priya Sharma',  co:'Microsoft', title:'HR Manager',         count:28, rating:4.4 },
  { initials:'AM', bg:'#10B981', name:'Ankit Malhotra',co:'Amazon',    title:'Engineering Manager', count:24, rating:4.3 },
  { initials:'VJ', bg:'#F59E0B', name:'Vikas Joshi',   co:'TCS',       title:'Delivery Manager',   count:20, rating:4.2 },
  { initials:'NP', bg:'#EF4444', name:'Neha Patel',    co:'Deloitte',  title:'HR Specialist',      count:18, rating:4.1 },
];

const FEEDBACK_DIST = [
  { label:'Excellent (4.6–5)',   val:45, pct:'29.6%', color:'#10B981' },
  { label:'Very Good (3.5–4.4)',  val:68, pct:'44.7%', color:'#2563EB' },
  { label:'Good (2.5–3.4)',       val:28, pct:'18.4%', color:'#F59E0B' },
  { label:'Average (1.5–2.4)',    val: 8, pct:'5.3%',  color:'#6D28D9' },
  { label:'Poor (1–1.4)',         val: 3, pct:'2.0%',  color:'#EF4444' },
];

const CO_PERF = [
  { name:'Google',    rate:84, color:'#2563EB' },
  { name:'Microsoft', rate:78, color:'#6D28D9' },
  { name:'Amazon',    rate:72, color:'#10B981' },
  { name:'Adobe',     rate:68, color:'#F59E0B' },
  { name:'Oracle',    rate:62, color:'#EF4444' },
  { name:'Infosys',   rate:58, color:'#8B5CF6' },
  { name:'TCS',       rate:54, color:'#0891b2' },
  { name:'Accenture', rate:50, color:'#059669' },
];

const AI_INSIGHTS = [
  { icon:'📈', bg:'#eff6ff', text:'Technical interviews increased by 18% this month.' },
  { icon:'🎯', bg:'#fef3c7', text:'Most students struggle in System Design round.' },
  { icon:'📅', bg:'#d1fae5', text:'Interview performance is highest on Wednesdays.' },
  { icon:'🚀', bg:'#ede9fe', text:'Students with DSA score > 80% have 2× better success rate.' },
  { icon:'💡', bg:'#fee2e2', text:'Recommend mock interviews for better preparation.' },
];

/* ═══ HELPERS ════════════════════════════════════════════════ */
function AnimNum({ target, suffix = '' }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[,%/%\s]/g, '');
    const num = parseFloat(raw);
    if (isNaN(num)) { setD(target); return; }
    let cur = 0; const steps = 28; const inc = num / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { clearInterval(t); setD(target); }
      else { setD(Number.isInteger(num) ? Math.floor(cur).toString() : cur.toFixed(1)); }
    }, 600 / steps);
    return () => clearInterval(t);
  }, [target]);
  return <>{d}{suffix}</>;
}

function Stars({ val }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(val) ? '#F59E0B' : '#e2e8f0' }}>★</span>
      ))}
    </span>
  );
}

function roundPill(r) {
  const cls = { Technical:'rp-technical', HR:'rp-hr', Managerial:'rp-managerial', Group:'rp-group' };
  return <span className={`round-pill ${cls[r] || 'rp-technical'}`}>{r}</span>;
}

function modeBadge(m) {
  const cls = { Online:'mode-online', Offline:'mode-offline', Hybrid:'mode-hybrid' };
  const dot  = { Online:'🟢', Offline:'🟡', Hybrid:'🟣' };
  return <span className={`mode-badge ${cls[m]}`}>{dot[m]} {m}</span>;
}

function fbPill(f) {
  const cls = { 'Excellent':'fb-excellent', 'Very Good':'fb-excellent', 'Good':'fb-good', 'Average':'fb-average' };
  return <span className={`fb-pill ${cls[f] || 'fb-good'}`}>{f}</span>;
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

/* ═══ UPCOMING INTERVIEWS TABLE ══════════════════════════ */
function UpcomingTable({ data }) {
  const [search, setSearch] = useState('');
  const [page,   setPage]   = useState(1);
  const PER = 5;
  const filtered = data.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.company.toLowerCase().includes(search.toLowerCase())
  );
  const paged = filtered.slice((page - 1) * PER, page * PER);
  const pages = Math.ceil(filtered.length / PER);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden', display:'flex', flexDirection:'column' }}>
      <div style={{ padding:'1rem 1.25rem', borderBottom:'1px solid var(--border)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Upcoming Interviews</h3>
          <div style={{ display:'flex', gap:'.6rem', alignItems:'center' }}>
            <div style={{ position:'relative' }}>
              <input value={search} onChange={e=>{setSearch(e.target.value); setPage(1);}} placeholder="Search..."
                style={{ padding:'.3rem .7rem .3rem 1.8rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.75rem', outline:'none', width:160 }} />
              <FiSearch style={{ position:'absolute', left:'.5rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'.8rem' }} />
            </div>
            <a href="#" style={{ fontSize:'.72rem', fontWeight:600, color:'#2563EB', textDecoration:'none' }}>View All</a>
          </div>
        </div>
      </div>

      <div style={{ overflowX:'auto', flex:1 }}>
        <table className="iv-table">
          <thead>
            <tr>
              <th>Time</th><th>Student</th><th>Company</th><th>Position</th>
              <th>Round</th><th>Mode</th><th>Interviewer</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i}>
                <td style={{ color:'var(--text-muted)', fontSize:'.74rem', fontWeight:600 }}>{r.time}</td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
                    <div className="s-avatar" style={{ width:26, height:26, fontSize:'.68rem', background:'#2563EB', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, flexShrink:0 }}>{r.initials}</div>
                    <span style={{ fontWeight:600, fontSize:'.79rem' }}>{r.name}</span>
                  </div>
                </td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
                    <span style={{ width:20, height:20, borderRadius:4, background:'#eff6ff', border:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.78rem' }}>{r.cLogo}</span>
                    <span style={{ fontSize:'.77rem', color:'var(--text-muted)' }}>{r.company}</span>
                  </div>
                </td>
                <td style={{ fontSize:'.77rem' }}>{r.role}</td>
                <td>{roundPill(r.round)}</td>
                <td>{modeBadge(r.mode)}</td>
                <td style={{ fontSize:'.75rem', color:'var(--text-muted)' }}>{r.interviewer}</td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
                    <button className="btn-join">Join</button>
                    <button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:'1rem' }}><FiMoreVertical /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ padding:'.55rem 1.25rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>Showing 1 to {Math.min(PER, filtered.length)} of {filtered.length} interviews</span>
        <div style={{ display:'flex', gap:'.35rem', alignItems:'center' }}>
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronLeft size={12} /></button>
          {Array.from({ length: Math.min(pages, 5) }, (_, i) => (
            <button key={i} onClick={()=>setPage(i+1)}
              style={{ width:24, height:24, borderRadius:4, border:'1px solid var(--border)', background: page===i+1?'#2563EB':'#fff', color: page===i+1?'#fff':'var(--text-main)', cursor:'pointer', fontSize:'.72rem', fontWeight:600 }}>
              {i+1}
            </button>
          ))}
          {pages > 5 && <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>... {pages}</span>}
          <button onClick={()=>setPage(p=>Math.min(pages,p+1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronRight size={12} /></button>
        </div>
      </div>
    </div>
  );
}

/* ═══ STAGE DOUGHNUT ══════════════════════════════════════ */
function StageDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = STAGE_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:STAGE_DATA.labels, datasets:[{ data:STAGE_DATA.values, backgroundColor:STAGE_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Interviews by Stage</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:110, height:110, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.2rem' }}>{total}</strong>
            <span style={{ fontSize:'.58rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.71rem', display:'flex', flexDirection:'column', gap:'.28rem' }}>
          {STAGE_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:STAGE_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{STAGE_DATA.values[i]} ({((STAGE_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ MODE DOUGHNUT ═══════════════════════════════════════ */
function ModeDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = MODE_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:MODE_DATA.labels, datasets:[{ data:MODE_DATA.values, backgroundColor:MODE_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Interviews by Mode</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:110, height:110, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.2rem' }}>{total}</strong>
            <span style={{ fontSize:'.58rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.72rem', display:'flex', flexDirection:'column', gap:'.35rem' }}>
          {MODE_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:MODE_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{MODE_DATA.values[i]} ({((MODE_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ TREND LINE CHART ════════════════════════════════════ */
function TrendChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Month');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels: TREND_LABELS,
        datasets:[
          { label:'Scheduled', data:TREND.scheduled, borderColor:'#2563EB', backgroundColor:'rgba(37,99,235,.08)', fill:true,  tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Completed', data:TREND.completed, borderColor:'#10B981', backgroundColor:'transparent',          fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Missed',    data:TREND.missed,    borderColor:'#EF4444', backgroundColor:'transparent',          fill:false, tension:.4, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, padding:12, font:{ size:11 } } } },
        scales:{ y:{ grid:{ color:'#f1f5f9' }, max:120, ticks:{ stepSize:20 } }, x:{ grid:{ display:false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Interview Trend</h3>
        <select value={range} onChange={e=>setRange(e.target.value)}
          style={{ padding:'.25rem .55rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Month</option><option>Last Month</option><option>This Year</option>
        </select>
      </div>
      <div style={{ height:180 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ MINI CALENDAR ═══════════════════════════════════════ */
function MiniCalendar() {
  const [month, setMonth] = useState(4); // May
  const [year]  = useState(2024);
  const MONTHS  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS    = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const interviewDays = new Set([6,8,10,13,15,17,20,22,24,27,28]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInM  = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: daysInPrev - i, current:false });
  for (let i = 1; i <= daysInM;  i++) cells.push({ day: i, current:true });
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - daysInM - firstDay + 1, current:false });

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.75rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Interview Calendar</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View Calendar</a>
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.5rem' }}>
        <button onClick={()=>setMonth(m=>Math.max(0,m-1))} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)' }}><FiChevronLeft size={14}/></button>
        <span style={{ fontSize:'.82rem', fontWeight:700 }}>{MONTHS[month]} {year}</span>
        <button onClick={()=>setMonth(m=>Math.min(11,m+1))} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)' }}><FiChevronRight size={14}/></button>
      </div>

      <div className="cal-grid">
        {DAYS.map(d => <div key={d} className="cal-header-cell">{d}</div>)}
        {cells.map((c, i) => (
          <div key={i} className={`cal-day ${!c.current?'other-month':''} ${c.current&&c.day===15?'today':''} ${c.current&&interviewDays.has(c.day)&&c.day!==15?'has-event':''}`}>
            {c.day}
          </div>
        ))}
      </div>

      <div style={{ display:'flex', gap:'.9rem', marginTop:'.65rem', fontSize:'.67rem', fontWeight:600 }}>
        <span style={{ display:'flex', alignItems:'center', gap:.3+'rem' }}><span style={{ width:8, height:8, borderRadius:'50%', background:'#2563EB', display:'inline-block' }}></span> Scheduled</span>
        <span style={{ display:'flex', alignItems:'center', gap:.3+'rem' }}><span style={{ width:8, height:8, borderRadius:'50%', background:'#10B981', display:'inline-block' }}></span> Today</span>
      </div>
    </div>
  );
}

/* ═══ TOP INTERVIEWERS ════════════════════════════════════ */
function TopInterviewers() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Top Interviewers</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {TOP_INTERVIEWERS.map((p, i) => (
        <div className="interviewer-row" key={i}>
          <div className="iv-avatar" style={{ background:p.bg }}>{p.initials}</div>
          <div style={{ flex:1 }}>
            <strong style={{ fontSize:'.8rem', display:'block' }}>{p.name}</strong>
            <span style={{ fontSize:'.68rem', color:'var(--text-muted)' }}>{p.title}, {p.co}</span>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:'.78rem', fontWeight:700 }}>{p.count} <span style={{ fontSize:'.65rem', color:'var(--text-muted)', fontWeight:400 }}>Interviews</span></div>
            <div style={{ fontSize:'.72rem', color:'#F59E0B', fontWeight:700 }}>{p.rating} ★</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══ FEEDBACK SUMMARY ════════════════════════════════════ */
function FeedbackSummary() {
  const maxVal = Math.max(...FEEDBACK_DIST.map(f => f.val));
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Interview Feedback Summary</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:.6+'rem', marginBottom:'.85rem' }}>
        <strong style={{ fontSize:'1.6rem', fontWeight:800 }}>4.2</strong>
        <div>
          <Stars val={4.2} />
          <div style={{ fontSize:'.65rem', color:'var(--text-muted)' }}>Based on 152 interviews</div>
        </div>
      </div>
      {FEEDBACK_DIST.map(f => (
        <div className="score-bar-item" key={f.label}>
          <span className="score-bar-label" style={{ fontSize:'.72rem' }}>{f.label}</span>
          <div className="score-bar-track"><div className="score-bar-fill" style={{ width:`${(f.val/maxVal)*100}%`, background:f.color }} /></div>
          <span className="score-bar-val">{f.val} ({f.pct})</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ AI INSIGHTS ═════════════════════════════════════════ */
function AIInsights() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'.85rem', display:'flex', alignItems:'center', gap:.4+'rem' }}>🤖 AI Interview Insights</h3>
      <div style={{ flex:1 }}>
        {AI_INSIGHTS.map((a, i) => (
          <div className="ai-iv-row" key={i}>
            <div style={{ width:24, height:24, borderRadius:5, background:a.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.75rem', flexShrink:0 }}>{a.icon}</div>
            <p style={{ fontSize:'.77rem', color:'var(--text-main)', lineHeight:1.4, margin:0 }}>{a.text}</p>
          </div>
        ))}
      </div>
      <button onClick={()=>alert('Detailed AI insights...')}
        style={{ marginTop:'1.1rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.52rem 1rem', fontWeight:700, fontSize:'.78rem', cursor:'pointer', width:'100%' }}
        onMouseEnter={e=>e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e=>e.currentTarget.style.background='#6D28D9'}>
        View Detailed Insights →
      </button>
    </div>
  );
}

/* ═══ COMPLETED TABLE ═════════════════════════════════════ */
function CompletedTable({ data }) {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      <div style={{ padding:'.85rem 1.25rem', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Recent Completed Interviews</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      <div style={{ overflowX:'auto' }}>
        <table className="iv-table">
          <thead><tr><th>Student</th><th>Company</th><th>Position</th><th>Round</th><th>Score</th><th>Feedback</th><th>Date</th></tr></thead>
          <tbody>
            {data.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
                    <div style={{ width:26, height:26, borderRadius:'50%', background:'#6D28D9', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.68rem', fontWeight:700, flexShrink:0 }}>{r.initials}</div>
                    <span style={{ fontWeight:600, fontSize:'.79rem' }}>{r.name}</span>
                  </div>
                </td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
                    <span style={{ fontSize:'.9rem' }}>{r.cLogo}</span>
                    <span style={{ fontSize:'.77rem', color:'var(--text-muted)' }}>{r.company}</span>
                  </div>
                </td>
                <td style={{ fontSize:'.77rem' }}>{r.role}</td>
                <td>{roundPill(r.round)}</td>
                <td>
                  <span style={{ fontWeight:700, fontSize:'.78rem' }}>{r.score} </span>
                  <span style={{ color:'#F59E0B', fontSize:'.75rem' }}>★</span>
                </td>
                <td>{fbPill(r.fb)}</td>
                <td style={{ fontSize:'.74rem', color:'var(--text-muted)' }}>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ COMPANY PERFORMANCE ════════════════════════════════ */
function CompanyPerformance() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.1rem 1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Performance by Company</h3>
        <a href="#" style={{ fontSize:'.7rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {CO_PERF.map(c => (
        <div className="co-perf-row" key={c.name}>
          <span className="co-perf-label">{c.name}</span>
          <div className="co-perf-track"><div className="co-perf-fill" style={{ width:`${c.rate}%`, background:c.color }} /></div>
          <span className="co-perf-val">{c.rate}%</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function IVNavbar({ search, setSearch, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Interviews Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Manage and monitor all interview schedules, interviewers and outcomes.</span>
        </div>
      </div>

      <div className="top-navbar-search" style={{ maxWidth:360 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search students, companies, interview rounds..." value={search} onChange={e=>setSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'.85rem', fontSize:'.68rem', fontWeight:700, background:'#f8fafc', padding:'.15rem .35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="btn-cal-view" onClick={()=>alert('Calendar View...')}><FiCalendar size={14}/> Calendar View</button>
        <button className="btn-schedule" onClick={()=>alert('Schedule Interview...')}><FiPlus size={14}/> Schedule Interview</button>

        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>7</span>
          </span>
          <span style={{ position:'relative' }}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>3</span>
          </span>
          <span onClick={()=>setTheme(t=>t==='light'?'dark':'light')}>
            {theme==='light'?<FiMoon />:<FiSun />}
          </span>
        </div>

        <div style={{ position:'relative' }}>
          <div onClick={()=>setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#2563EB', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'.8rem' }}>AV</div>
            <FiChevronDown style={{ fontSize:'.85rem', color:'var(--text-muted)' }} />
          </div>
          {open && (
            <div style={{ position:'absolute', right:0, top:'110%', width:148, background:'#fff', border:'1px solid var(--border)', borderRadius:6, boxShadow:'var(--shadow-md)', zIndex:1000, overflow:'hidden' }}>
              <a href="#" style={{ display:'block', padding:'.45rem 1rem', fontSize:'.78rem', color:'var(--text-main)', textDecoration:'none' }} onClick={()=>setOpen(false)}>My Profile</a>
              <a href="/login" style={{ display:'block', padding:'.45rem 1rem', fontSize:'.78rem', color:'#EF4444', textDecoration:'none', borderTop:'1px solid var(--border)' }}>Log Out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function InterviewsDashboard() {
  const [activeTab, setActiveTab] = useState('interviews');
  const [theme,     setTheme]     = useState('light');
  const [search,    setSearch]    = useState('');

  const kpis = [
    { label:"Today's Interviews",     value:'12',   sub:'20% vs yesterday',  positive:true,  icon:'📅', iconBg:'#dbeafe' },
    { label:'Upcoming Interviews',    value:'48',   sub:'15% vs last week',  positive:true,  icon:'📋', iconBg:'#d1fae5' },
    { label:'Completed',              value:'86',   sub:'18% vs last week',  positive:true,  icon:'✅', iconBg:'#ede9fe' },
    { label:'Missed',                 value:'6',    sub:'14% vs last week',  positive:false, icon:'❌', iconBg:'#fef3c7' },
    { label:'Total Interviews',       value:'152',  sub:'16% vs last month', positive:true,  icon:'👥', iconBg:'#dbeafe' },
    { label:'Avg. Interview Score',   value:'4.2',  sub:'0.3 vs last month', positive:true,  icon:'⭐', iconBg:'#fce7f3' },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <IVNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Upcoming Table | Stage Doughnut | Mode Doughnut */}
          <section style={{ display:'grid', gridTemplateColumns:'5fr 2.5fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <UpcomingTable data={UPCOMING_ROWS} />
            <StageDoughnut />
            <ModeDoughnut />
          </section>

          {/* ROW 3 — Trend Chart | Completed Table (below trend) */}
          <section style={{ display:'grid', gridTemplateColumns:'5fr 5fr', gap:'1.5rem' }}>
            <TrendChart />
            <CompletedTable data={COMPLETED_ROWS} />
          </section>

          {/* ROW 4 — Calendar | Top Interviewers | Feedback | AI Insights */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 2fr 3fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <MiniCalendar />
            <TopInterviewers />
            <FeedbackSummary />
            <AIInsights />
          </section>

          {/* ROW 5 — Company Performance (full width) */}
          <CompanyPerformance />

        </div>
      </div>
    </div>
  );
}
