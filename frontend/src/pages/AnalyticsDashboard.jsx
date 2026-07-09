import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiDownload, FiCalendar
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Analytics.css';

/* ═══ DATA ═══════════════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const APP_OVER_TIME = {
  applications: [1800,2100,1950,2200,2050,2300,2150,2400,2250,2500,2350,2600],
  shortlisted:  [ 600, 700, 650, 750, 720, 810, 760, 850, 800, 900, 850, 950],
  interviews:   [ 300, 380, 340, 420, 390, 450, 420, 480, 450, 520, 490, 550],
  offers:       [  80, 100,  90, 115, 105, 125, 115, 135, 125, 145, 135, 155],
};

const APP_STATUS = {
  labels:['Applied','Shortlisted','Interview Scheduled','Selected'],
  values:[7246, 2854, 1842, 968],
  colors:['#2563EB','#10B981','#F59E0B','#EF4444']
};

const BRANCH_DATA = {
  labels:['Computer Science','Information Technology','Electronics & Comm.','Mechanical','Civil','Others'],
  values:[3245, 2012, 1421, 860, 542, 430],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444','#8B5CF6']
};

const DEPT_DATA = {
  labels:['Engineering','IT','Operations','Marketing','Finance'],
  values:[843, 198, 112, 55, 40],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444']
};

const SOURCE_DATA = {
  labels:['College Website','Referral','Job Portal','Walk-in','Social Media'],
  values:[4421, 3246, 2854, 1349, 856],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444']
};

const TOP_COS = [
  { name:'Google',    val:168, color:'#2563EB' },
  { name:'Microsoft', val:145, color:'#6D28D9' },
  { name:'Amazon',    val:123, color:'#10B981' },
  { name:'Adobe',     val: 98, color:'#F59E0B' },
  { name:'Oracle',    val: 87, color:'#EF4444' },
  { name:'Infosys',   val: 76, color:'#8B5CF6' },
  { name:'TCS',       val: 84, color:'#0891b2' },
  { name:'Accenture', val: 53, color:'#059669' },
];

const FUNNEL = [
  { label:'Applications', val:12848, pct:'100%',  color:'#2563EB', w:100 },
  { label:'Shortlisted',  val: 2854, pct:'23.2%', color:'#6D28D9', w:80  },
  { label:'Interviews',   val: 1842, pct:'14.3%', color:'#10B981', w:60  },
  { label:'Offers',       val:  968, pct:'7.5%',  color:'#F59E0B', w:40  },
  { label:'Joined',       val:  731, pct:'5.7%',  color:'#EF4444', w:25  },
];

const PLACEMENT_TREND = [14,16,18,19,21,20,22,21,23,22,24,23.7];

const LOCATIONS = [
  { city:'Bangalore',  val:394, pct:'31.5%', color:'#2563EB' },
  { city:'Hyderabad',  val:198, pct:'16.2%', color:'#6D28D9' },
  { city:'Pune',       val:168, pct:'13.4%', color:'#10B981' },
  { city:'Chennai',    val:132, pct:'10.5%', color:'#F59E0B' },
  { city:'Delhi NCR',  val: 90, pct:'7.3%',  color:'#EF4444' },
  { city:'Others',     val: 63, pct:'5.0%',  color:'#8B5CF6' },
];

const TABLE_DATA = [
  { metric:'Total Applications',   thisM:12846, lastM:10835, change:'+2,011', pct:'+18.6%', up:true },
  { metric:'Shortlisted',          thisM: 2854, lastM: 2391, change:'+463',   pct:'+20.9%', up:true },
  { metric:'Interviews Conducted', thisM: 2451, lastM: 2109, change:'+342',   pct:'+16.2%', up:true },
  { metric:'Offers Made',          thisM:  968, lastM:  842, change:'+126',   pct:'+14.9%', up:true },
  { metric:'Offers Accepted',      thisM:  731, lastM:  654, change:'+77',    pct:'+11.8%', up:true },
  { metric:'Students Placed',      thisM:  731, lastM:  654, change:'+77',    pct:'+11.8%', up:true },
];

const ACTIVITIES = [
  { icon:'🏢', bg:'#dbeafe', text:'New company Microsoft added',             time:'15 May 2025, 10:30 AM' },
  { icon:'💼', bg:'#d1fae5', text:'Google posted 5 new job openings',        time:'15 May 2025, 09:18 AM' },
  { icon:'✅', bg:'#ede9fe', text:'Amazon shortlisted 40 students',           time:'15 May 2025, 08:45 AM' },
  { icon:'🎓', bg:'#fef3c7', text:'Infosys completed drive for B.Tech CSE',  time:'14 May 2025, 04:30 PM' },
  { icon:'📄', bg:'#dbeafe', text:'876 new applications received today',     time:'14 May 2025, 03:10 PM' },
];

const REPORTS = [
  { icon:'📄', label:'Applications Report', sub:'15 May 2025 – Updated',  color:'#2563EB', bg:'#dbeafe' },
  { icon:'🎓', label:'Placements Report',   sub:'15 May 2025 – Updated',  color:'#10B981', bg:'#d1fae5' },
  { icon:'🏢', label:'Companies Report',    sub:'14 May 2025 – Updated',  color:'#6D28D9', bg:'#ede9fe' },
  { icon:'👥', label:'Students Report',     sub:'14 May 2025 – Updated',  color:'#F59E0B', bg:'#fef3c7' },
];

const KEY_INSIGHTS = [
  { icon:'📈', bg:'#d1fae5', text:'Applications increased by 18.6%',     sub:'Compared to last month' },
  { icon:'🏢', bg:'#dbeafe', text:'Google has the highest openings',      sub:'168 active positions' },
  { icon:'🎓', bg:'#ede9fe', text:'Computer Science leads applications',  sub:'35% of total applications' },
  { icon:'🚀', bg:'#fef3c7', text:'Placement rate improved by 3.6%',     sub:'Compared to last month' },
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
        {positive ? '↑' : '↓'} {sub} vs last month
      </div>
    </div>
  );
}

/* ═══ APPLICATIONS OVER TIME LINE CHART ══════════════════ */
function AppOverTimeChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Year');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels: MONTHS,
        datasets:[
          { label:'Applications', data:APP_OVER_TIME.applications, borderColor:'#2563EB', backgroundColor:'rgba(37,99,235,.08)', fill:true, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Shortlisted',  data:APP_OVER_TIME.shortlisted,  borderColor:'#10B981', backgroundColor:'transparent', fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Interviews',   data:APP_OVER_TIME.interviews,   borderColor:'#F59E0B', backgroundColor:'transparent', fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Offers',       data:APP_OVER_TIME.offers,       borderColor:'#EF4444', backgroundColor:'transparent', fill:false, tension:.4, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'top', align:'start', labels:{ boxWidth:10, padding:12, font:{ size:11 } } } },
        scales:{ y:{ grid:{ color:'#f1f5f9' }, ticks:{ callback:v=>v>=1000?v/1000+'K':v } }, x:{ grid:{ display:false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Applications Over Time</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:220 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ APPLICATION STATUS DOUGHNUT ════════════════════════ */
function AppStatusDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = APP_STATUS.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:APP_STATUS.labels, datasets:[{ data:APP_STATUS.values, backgroundColor:APP_STATUS.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Applications by Status</h3>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:150, height:150, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.4rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize:'.6rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.73rem', display:'flex', flexDirection:'column', gap:'.38rem' }}>
          {APP_STATUS.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:APP_STATUS.colors[i], flexShrink:0 }} />
              <span style={{ flex:1, color:'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight:700 }}>{APP_STATUS.values[i].toLocaleString()} ({((APP_STATUS.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ PLACEMENT RATE GAUGE ════════════════════════════════ */
function PlacementGauge({ rate = 23.7 }) {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'.85rem' }}>Placement Rate</h3>
      <div style={{ textAlign:'center' }}>
        <svg width="180" height="100" viewBox="0 0 180 100" style={{ overflow:'visible', display:'block', margin:'0 auto' }}>
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="url(#gr)" strokeWidth="12" strokeLinecap="round"
            strokeDasharray={`${(rate / 100) * 220} 220`} />
          <defs>
            <linearGradient id="gr" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <text x="90" y="80" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">{rate}%</text>
        </svg>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:'.68rem', color:'var(--text-muted)', margin:'-.2rem 1rem 0' }}>
          <span>0%</span><span>100%</span>
        </div>
        <p style={{ fontSize:'.77rem', color:'var(--text-muted)', marginTop:'.35rem', fontWeight:600 }}>Overall Placement Rate</p>
        <p style={{ fontSize:'.7rem', color:'#10B981', fontWeight:700, margin:0 }}>↑ 3.6% vs last month</p>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'.5rem', marginTop:'1rem', textAlign:'center' }}>
        {[['Offers Made','968'],['Offers Accepted','731'],['Acceptance Rate','75.5%']].map(([l,v]) => (
          <div key={l} style={{ padding:'.55rem .4rem', background:'#f8fafc', borderRadius:8, border:'1px solid var(--border)' }}>
            <div style={{ fontSize:'.68rem', color:'var(--text-muted)', marginBottom:'.2rem' }}>{l}</div>
            <div style={{ fontSize:'1rem', fontWeight:800, color:'var(--text-main)' }}>{v}</div>
          </div>
        ))}
      </div>
      <p style={{ textAlign:'right', fontSize:'.7rem', color:'#10B981', fontWeight:700, margin:'.45rem 0 0' }}>↑ +2.3% acceptance</p>
    </div>
  );
}

/* ═══ BRANCH DOUGHNUT ═════════════════════════════════════ */
function BranchDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = BRANCH_DATA.values.reduce((a, b) => a + b, 0);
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
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Students by Branch</h3>
      <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
        <div style={{ width:120, height:120, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
        </div>
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.28rem' }}>
          {BRANCH_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem', fontSize:'.7rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:BRANCH_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{BRANCH_DATA.values[i].toLocaleString()} ({((BRANCH_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ TOP HIRING COMPANIES CHART ═════════════════════════ */
function TopCompaniesChart() {
  const max = Math.max(...TOP_COS.map(c => c.val));
  const [range, setRange] = useState('This Year');
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Top Hiring Companies</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      {TOP_COS.map(c => (
        <div className="rank-bar-row" key={c.name}>
          <span className="rank-bar-lbl">{c.name}</span>
          <div className="rank-bar-trk"><div className="rank-bar-fll" style={{ width:`${(c.val/max)*100}%`, background:c.color }} /></div>
          <span className="rank-bar-val">{c.val}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ DEPT DOUGHNUT ═══════════════════════════════════════ */
function DeptDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = DEPT_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:DEPT_DATA.labels, datasets:[{ data:DEPT_DATA.values, backgroundColor:DEPT_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'60%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Job Openings by Department</h3>
      <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
        <div style={{ width:110, height:110, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.1rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize:'.55rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.3rem' }}>
          {DEPT_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem', fontSize:'.7rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:DEPT_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{DEPT_DATA.values[i]} ({((DEPT_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ KEY INSIGHTS ════════════════════════════════════════ */
function KeyInsights() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'.4rem' }}>✨ Key Insights</h3>
      {KEY_INSIGHTS.map((k, i) => (
        <div className="ki-row" key={i}>
          <div className="ki-ic" style={{ background:k.bg }}>{k.icon}</div>
          <div>
            <p style={{ margin:0, fontSize:'.8rem', fontWeight:600 }}>{k.text}</p>
            <p style={{ margin:0, fontSize:'.7rem', color:'var(--text-muted)' }}>{k.sub}</p>
          </div>
        </div>
      ))}
      <button onClick={() => alert('View Detailed Insights...')}
        style={{ marginTop:'1.1rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.52rem 1rem', fontWeight:700, fontSize:'.78rem', cursor:'pointer', width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'.4rem' }}
        onMouseEnter={e => e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e => e.currentTarget.style.background='#6D28D9'}>
        View Detailed Insights →
      </button>
    </div>
  );
}

/* ═══ SOURCE DOUGHNUT ═════════════════════════════════════ */
function SourceDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = SOURCE_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:SOURCE_DATA.labels, datasets:[{ data:SOURCE_DATA.values, backgroundColor:SOURCE_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'60%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Applications by Source</h3>
      <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
        <div style={{ width:120, height:120, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
        </div>
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.28rem' }}>
          {SOURCE_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem', fontSize:'.7rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:SOURCE_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{SOURCE_DATA.values[i].toLocaleString()} ({((SOURCE_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ CONVERSION FUNNEL ═══════════════════════════════════ */
function ConversionFunnel() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Conversion Funnel</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:'.4rem' }}>
        {FUNNEL.map((f, i) => (
          <div className="funnel-step" key={i}>
            <div className="funnel-step-bar" style={{ width:`${f.w}%`, background:f.color }}>{f.pct}</div>
            <div className="funnel-step-info">{f.label}: {f.val.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ PLACEMENT TREND CHART ═══════════════════════════════ */
function PlacementTrendChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Year');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'line',
      data:{
        labels: MONTHS,
        datasets:[{ label:'Placement %', data:PLACEMENT_TREND, borderColor:'#6D28D9', backgroundColor:'rgba(109,40,217,.1)', fill:true, tension:.4, borderWidth:2, pointRadius:3, pointBackgroundColor:'#6D28D9' }]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false } },
        scales:{ y:{ grid:{ color:'#f1f5f9' }, max:40, ticks:{ callback:v=>v+'%' } }, x:{ grid:{ display:false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Placement Trend</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:175 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ LOCATION MAP (STYLED LIST) ══════════════════════════ */
function LocationMap() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'.85rem' }}>Location-wise Placements</h3>
      {/* Stylised India outline placeholder */}
      <div style={{ background:'linear-gradient(135deg, #eff6ff, #f0fdf4)', borderRadius:10, height:130, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'.85rem', fontSize:'2rem', border:'1px solid #e2e8f0' }}>
        🇮🇳 India
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'.32rem' }}>
        {LOCATIONS.map((l, i) => (
          <div className="loc-row" key={i}>
            <span style={{ width:10, height:10, borderRadius:'50%', background:l.color, flexShrink:0 }} />
            <span className="loc-lbl">{l.city}</span>
            <span className="loc-val">{l.val} ({l.pct})</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══ DETAILED ANALYTICS TABLE ════════════════════════════ */
function AnalyticsTable() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      <div style={{ padding:'.9rem 1.25rem', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Detailed Analytics Overview</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600, display:'flex', alignItems:'center', gap:'.3rem' }}><FiDownload size={12}/> Export</a>
      </div>
      <div style={{ overflowX:'auto' }}>
        <table className="analytics-table">
          <thead><tr>
            <th>Metrics</th><th>This Month</th><th>Last Month</th><th>Change</th><th>Change %</th><th>Trend</th>
          </tr></thead>
          <tbody>
            {TABLE_DATA.map((r, i) => (
              <tr key={i}>
                <td style={{ fontWeight:600 }}>{r.metric}</td>
                <td style={{ fontWeight:700 }}>{r.thisM.toLocaleString()}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.lastM.toLocaleString()}</td>
                <td style={{ fontWeight:700, color:'#10B981' }}>{r.change}</td>
                <td><span className="trend-up">{r.pct}</span></td>
                <td><span className="trend-sparkle" style={{ color:'#10B981' }}>〜</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══ RECENT ACTIVITIES ═══════════════════════════════════ */
function RecentActivities() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Recent Activities</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {ACTIVITIES.map((a, i) => (
        <div className="an-act-item" key={i}>
          <div className="an-act-ic" style={{ background:a.bg }}>{a.icon}</div>
          <div style={{ flex:1 }}>
            <p style={{ margin:0, fontSize:'.79rem', fontWeight:600, color:'var(--text-main)' }}>{a.text}</p>
          </div>
          <span style={{ fontSize:'.68rem', color:'var(--text-muted)', flexShrink:0, textAlign:'right', maxWidth:130 }}>{a.time}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ DOWNLOAD REPORTS ════════════════════════════════════ */
function DownloadReports() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem' }}>Download Reports</h3>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'.65rem' }}>
        {REPORTS.map((r, i) => (
          <div className="report-dl-card" key={i} onClick={() => alert(`Downloading ${r.label}...`)}>
            <div style={{ width:28, height:28, borderRadius:6, background:r.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.85rem', flexShrink:0 }}>{r.icon}</div>
            <div style={{ flex:1, overflow:'hidden' }}>
              <p style={{ margin:0, fontSize:'.79rem', fontWeight:700, color:'var(--text-main)' }}>{r.label}</p>
              <p style={{ margin:0, fontSize:'.67rem', color:'var(--text-muted)' }}>{r.sub}</p>
            </div>
            <FiDownload size={13} style={{ color:'var(--text-muted)', flexShrink:0 }} />
          </div>
        ))}
      </div>
      <div className="report-dl-card" style={{ marginTop:'.65rem', borderStyle:'dashed', borderColor:'#c7d2fe', cursor:'pointer' }} onClick={() => alert('Custom Report Builder...')}>
        <div style={{ width:28, height:28, borderRadius:6, background:'#ede9fe', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.85rem' }}>🛠</div>
        <div style={{ flex:1 }}>
          <p style={{ margin:0, fontSize:'.79rem', fontWeight:700, color:'#6D28D9' }}>Custom Report Builder</p>
          <p style={{ margin:0, fontSize:'.67rem', color:'var(--text-muted)' }}>Create Custom Report</p>
        </div>
        <FiDownload size={13} style={{ color:'#6D28D9', flexShrink:0 }} />
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function ANNavbar({ search, setSearch, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Analytics Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Comprehensive insights into placement and recruitment performance.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth:340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search students, companies, drives, skills..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="date-range-btn"><FiCalendar size={13}/> 01 May 2025 – 15 May 2025 <FiChevronDown size={11}/></button>
        <button style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:8, padding:'.42rem .85rem', fontSize:'.8rem', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:'.35rem' }}
          onClick={() => alert('Exporting...')}><FiDownload size={14}/> Export Report</button>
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
export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState('analytics');
  const [theme,     setTheme]     = useState('light');
  const [search,    setSearch]    = useState('');

  const kpis = [
    { label:'Total Students',      value:'8,542',  sub:'15.3%', positive:true, icon:'🎓', iconBg:'#dbeafe' },
    { label:'Total Companies',     value:'312',    sub:'8.7%',  positive:true, icon:'🏢', iconBg:'#d1fae5' },
    { label:'Total Job Openings',  value:'1,247',  sub:'12.1%', positive:true, icon:'💼', iconBg:'#ede9fe' },
    { label:'Total Applications',  value:'12,846', sub:'18.6%', positive:true, icon:'📄', iconBg:'#fef3c7' },
    { label:'Total Interviews',    value:'2,451',  sub:'16.2%', positive:true, icon:'🗣', iconBg:'#dbeafe' },
    { label:'Offers Made',         value:'968',    sub:'14.8%', positive:true, icon:'🎉', iconBg:'#d1fae5' },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <ANNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — App Over Time | Status Doughnut | Placement Gauge */}
          <section style={{ display:'grid', gridTemplateColumns:'5fr 3fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <AppOverTimeChart />
            <AppStatusDoughnut />
            <PlacementGauge rate={23.7} />
          </section>

          {/* ROW 3 — Branch Doughnut | Top Companies | Dept Doughnut | Key Insights */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 3fr 2.5fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <BranchDoughnut />
            <TopCompaniesChart />
            <DeptDoughnut />
            <KeyInsights />
          </section>

          {/* ROW 4 — Source Doughnut | Funnel | Placement Trend | Location Map */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 2.5fr 3fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <SourceDoughnut />
            <ConversionFunnel />
            <PlacementTrendChart />
            <LocationMap />
          </section>

          {/* BOTTOM — Analytics Table | Activities | Download Reports */}
          <section style={{ display:'grid', gridTemplateColumns:'4fr 3fr 3fr', gap:'1.5rem', alignItems:'start' }}>
            <AnalyticsTable />
            <RecentActivities />
            <DownloadReports />
          </section>

        </div>
      </div>
    </div>
  );
}
