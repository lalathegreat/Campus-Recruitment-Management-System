import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiDownload, FiPlus, FiMoreVertical,
  FiEye, FiTrash2, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Reports.css';

/* ═══ DATA ═══════════════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const OVERVIEW_DATA = {
  generated:  [30,42,38,52,46,60,55,68,62,74,70,80],
  downloads:  [60,82,75,98,88,110,102,125,118,138,130,148],
  scheduled:  [12,14,13,16,15,18,16,20,18,22,20,24],
};

const CATEGORY_DATA = {
  labels:['Placement Reports','Student Reports','Company Reports','Drive Reports','Interview Reports','Other Reports'],
  values:[45, 32, 28, 21, 18, 12],
  colors:['#2563EB','#10B981','#F59E0B','#6D28D9','#EF4444','#8B5CF6']
};

const FORMAT_DATA = {
  labels:['PDF','Excel','CSV','Word','Other'],
  values:[68, 54, 18, 10, 6],
  colors:['#EF4444','#10B981','#2563EB','#6D28D9','#F59E0B']
};

const TREND_DATA = {
  generated:  [30,42,38,52,46,60,55,68,62,74,70,80],
  downloaded: [60,82,75,98,88,110,102,125,118,138,130,148],
};

const TOP_DOWNLOADS = [
  { rank:1, name:'Placement Summary Report',  dl:248, sparklines:[3,5,4,6,5,7,6,8] },
  { rank:2, name:'Student Performance Report',dl:188, sparklines:[2,4,3,5,4,6,5,7] },
  { rank:3, name:'Recruitment Drive Report',  dl:154, sparklines:[4,3,5,4,6,5,7,6] },
  { rank:4, name:'Company Analytics Report',  dl:132, sparklines:[2,3,2,4,3,5,4,6] },
  { rank:5, name:'Interview Analysis Report', dl: 98, sparklines:[1,2,3,2,4,3,5,4] },
];

const RECENT_REPORTS = [
  { name:'Placement Summary Report – May 2025', cat:'Placement', by:'Placement Officer', on:'15 May 2025, 10:30 AM', fmt:'PDF',   dl:248, status:'Completed' },
  { name:'Student Performance Report – 2025',   cat:'Student',   by:'Placement Officer', on:'15 May 2025, 09:15 AM', fmt:'Excel', dl:188, status:'Completed' },
  { name:'Recruitment Drive Report – Q2',        cat:'Drive',     by:'Placement Officer', on:'14 May 2025, 04:20 PM', fmt:'PDF',   dl:154, status:'Completed' },
  { name:'Company Analytics Report',             cat:'Company',   by:'Placement Officer', on:'14 May 2025, 11:45 AM', fmt:'Excel', dl:132, status:'Completed' },
  { name:'Interview Analysis Report',            cat:'Interview', by:'Placement Officer', on:'13 May 2025, 03:10 PM', fmt:'PDF',   dl: 98, status:'Completed' },
  { name:'Offer & Acceptance Report',            cat:'Placement', by:'Placement Officer', on:'13 May 2025, 10:05 AM', fmt:'Excel', dl: 87, status:'Completed' },
];

const SCHEDULED = [
  { icon:'📋', bg:'#dbeafe', name:'Weekly Placement Report',    freq:'Every Monday, 09:00 AM',            status:'Active'  },
  { icon:'👥', bg:'#d1fae5', name:'Monthly Student Report',     freq:'1st of every month, 10:00 AM',      status:'Active'  },
  { icon:'📊', bg:'#fef3c7', name:'Drive Status Report',        freq:'Every Friday, 04:00 PM',            status:'Active'  },
  { icon:'🏢', bg:'#ede9fe', name:'Company Engagement Report',  freq:'1st of every month, 11:00 AM',      status:'Paused'  },
  { icon:'🗣', bg:'#dbeafe', name:'Interview Summary Report',   freq:'Every Saturday, 09:30 AM',          status:'Active'  },
];

const DATA_SOURCES = [
  { icon:'👥', bg:'#dbeafe', name:'Student Database',     count:'6',  color:'#2563EB', pct:80 },
  { icon:'🏢', bg:'#d1fae5', name:'Company Database',     count:'4',  color:'#10B981', pct:65 },
  { icon:'📄', bg:'#ede9fe', name:'Application Database', count:'3',  color:'#6D28D9', pct:55 },
  { icon:'🗣', bg:'#fef3c7', name:'Interview Database',   count:'2',  color:'#F59E0B', pct:40 },
  { icon:'🔗', bg:'#fee2e2', name:'External Integrations',count:'3',  color:'#EF4444', pct:30 },
];

const QUICK_ACTIONS = [
  { icon:'📝', bg:'#dbeafe', title:'Create Custom Report',  desc:'Build a report with your own filters' },
  { icon:'⏰', bg:'#d1fae5', title:'Schedule New Report',   desc:'Automate report delivery' },
  { icon:'🗄', bg:'#ede9fe', title:'Manage Data Sources',   desc:'Connect and manage data' },
  { icon:'📋', bg:'#fef3c7', title:'Report Templates',      desc:'Use pre-built report templates' },
  { icon:'⚙', bg:'#fee2e2', title:'Report Settings',       desc:'Configure report preferences' },
];

const AI_INSIGHTS = [
  { icon:'📈', bg:'#d1fae5', text:'Placement rate increased by 3.6% compared to last month.' },
  { icon:'🎓', bg:'#ede9fe', text:'Computer Science has the highest placement rate at 85%.' },
  { icon:'💰', bg:'#fef3c7', text:'The average package offered this month is ₹8.42 LPA.' },
  { icon:'🏢', bg:'#dbeafe', text:'Google is the most active recruiter with 156 offers.' },
  { icon:'🎯', bg:'#fee2e2', text:'Interview to offer conversion rate improved by 5.2%.' },
];

/* ═══ HELPERS ════════════════════════════════════════════════ */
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

function fmtBadge(f) {
  const cls = { PDF:'fmt-pdf', Excel:'fmt-excel', CSV:'fmt-csv', Word:'fmt-word' };
  return <span className={cls[f] || 'fmt-csv'}>{f}</span>;
}

function statusBadge(s) {
  const cls = { Completed:'rs-completed', Pending:'rs-pending', Failed:'rs-failed' };
  return <span className={cls[s] || 'rs-pending'}>{s}</span>;
}

function Sparkline({ vals }) {
  const max = Math.max(...vals);
  return (
    <div className="sparkline">
      {vals.map((v, i) => (
        <div key={i} className="sparkline-bar" style={{ height:`${(v/max)*28}px` }} />
      ))}
    </div>
  );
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

/* ═══ REPORT OVERVIEW CHART ═══════════════════════════════ */
function ReportOverviewChart() {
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
          { label:'Reports Generated', data:OVERVIEW_DATA.generated, borderColor:'#2563EB', backgroundColor:'rgba(37,99,235,.08)', fill:true,  tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Downloads',         data:OVERVIEW_DATA.downloads, borderColor:'#10B981', backgroundColor:'transparent',          fill:false, tension:.4, borderWidth:2, pointRadius:3 },
          { label:'Scheduled',         data:OVERVIEW_DATA.scheduled, borderColor:'#6D28D9', backgroundColor:'transparent',          fill:false, tension:.4, borderWidth:2, pointRadius:3 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'top', align:'start', labels:{ boxWidth:10, padding:12, font:{ size:11 } } } },
        scales:{ y:{ grid:{ color:'#f1f5f9' }, max:160 }, x:{ grid:{ display:false } } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Report Overview</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:210 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ CATEGORY DOUGHNUT ═══════════════════════════════════ */
function CategoryDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = CATEGORY_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:CATEGORY_DATA.labels, datasets:[{ data:CATEGORY_DATA.values, backgroundColor:CATEGORY_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'62%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Reports by Category</h3>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <div style={{ width:130, height:130, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.3rem' }}>{total}</strong>
            <span style={{ fontSize:'.58rem', color:'var(--text-muted)' }}>Total Reports</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.72rem', display:'flex', flexDirection:'column', gap:'.32rem' }}>
          {CATEGORY_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.38rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:CATEGORY_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{CATEGORY_DATA.values[i]} ({((CATEGORY_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ TOP DOWNLOADS RANKING ═══════════════════════════════ */
function TopDownloads() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Top Report Downloads</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {TOP_DOWNLOADS.map(r => (
        <div className="rank-report-row" key={r.rank}>
          <span className="rank-num">{r.rank}</span>
          <div style={{ flex:1 }}>
            <p style={{ margin:0, fontSize:'.8rem', fontWeight:600, color:'var(--text-main)' }}>{r.name}</p>
            <p style={{ margin:0, fontSize:'.7rem', color:'var(--text-muted)' }}>{r.dl} downloads</p>
          </div>
          <Sparkline vals={r.sparklines} />
          <button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:'1rem', marginLeft:'.35rem' }}><FiMoreVertical /></button>
        </div>
      ))}
    </div>
  );
}

/* ═══ RECENT REPORTS TABLE ════════════════════════════════ */
function RecentReportsTable({ data, onDelete, onDownload, onView }) {
  const [search, setSearch] = useState('');
  const [page,   setPage]   = useState(1);
  const [filter, setFilter] = useState('All');
  const PER = 6;

  const filtered = data.filter(r => {
    const matchF = filter === 'All' || r.cat === filter;
    const matchS = r.name.toLowerCase().includes(search.toLowerCase());
    return matchF && matchS;
  });
  const paged = filtered.slice((page - 1) * PER, page * PER);
  const pages = Math.ceil(filtered.length / PER);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      <div style={{ padding:'.9rem 1.25rem', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'.6rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Recent Reports</h3>
        <div style={{ display:'flex', gap:'.6rem', alignItems:'center', flexWrap:'wrap' }}>
          <select value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}
            style={{ padding:'.28rem .55rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.74rem', fontWeight:600, background:'#fff' }}>
            {['All','Placement','Student','Company','Drive','Interview'].map(o => <option key={o}>{o}</option>)}
          </select>
          <div style={{ position:'relative' }}>
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search..."
              style={{ padding:'.3rem .7rem .3rem 1.8rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.74rem', outline:'none', width:150 }} />
            <FiSearch style={{ position:'absolute', left:'.5rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'.8rem' }} />
          </div>
          <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All Reports →</a>
        </div>
      </div>
      <div style={{ overflowX:'auto' }}>
        <table className="reports-table">
          <thead><tr>
            <th>Report Name</th><th>Category</th><th>Generated By</th>
            <th>Generated On</th><th>Format</th><th>Downloads</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i}>
                <td style={{ fontWeight:600, maxWidth:240, overflow:'hidden', textOverflow:'ellipsis' }}>{r.name}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.cat}</td>
                <td style={{ color:'var(--text-muted)' }}>{r.by}</td>
                <td style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>{r.on}</td>
                <td>{fmtBadge(r.fmt)}</td>
                <td style={{ fontWeight:700 }}>{r.dl}</td>
                <td>{statusBadge(r.status)}</td>
                <td>
                  <div style={{ display:'flex', gap:'.35rem' }}>
                    <button onClick={() => onDownload && onDownload(r)} style={{ background:'none', border:'none', cursor:'pointer', color:'#2563EB', fontSize:'.95rem' }} title="Download"><FiDownload /></button>
                    <button onClick={() => onView && onView(r)} style={{ background:'none', border:'none', cursor:'pointer', color:'#6D28D9', fontSize:'.95rem' }} title="View"><FiEye /></button>
                    <button onClick={() => onDelete && onDelete(r)} style={{ background:'none', border:'none', cursor:'pointer', color:'#EF4444', fontSize:'.95rem' }} title="Delete"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ padding:'.55rem 1.25rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>Showing 1 to {Math.min(PER, filtered.length)} of {filtered.length} of 156 reports</span>
        <div style={{ display:'flex', gap:'.35rem', alignItems:'center' }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronLeft size={12}/></button>
          {[1,2,3].map(n => (
            <button key={n} onClick={() => setPage(n)}
              style={{ width:24, height:24, borderRadius:4, border:'1px solid var(--border)', background: page===n?'#2563EB':'#fff', color: page===n?'#fff':'var(--text-main)', cursor:'pointer', fontSize:'.72rem', fontWeight:600 }}>{n}</button>
          ))}
          <span style={{ fontSize:'.7rem', color:'var(--text-muted)' }}>... 26</span>
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} style={{ background:'none', border:'1px solid var(--border)', borderRadius:4, width:24, height:24, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)' }}><FiChevronRight size={12}/></button>
        </div>
      </div>
    </div>
  );
}

/* ═══ SCHEDULED REPORTS ═══════════════════════════════════ */
function ScheduledReports() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Scheduled Reports</h3>
        <a href="#" style={{ fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600 }}>View All</a>
      </div>
      {SCHEDULED.map((s, i) => (
        <div className="sched-card" key={i}>
          <div style={{ width:28, height:28, borderRadius:7, background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.85rem', flexShrink:0 }}>{s.icon}</div>
          <div style={{ flex:1 }}>
            <strong style={{ fontSize:'.8rem', display:'block' }}>{s.name}</strong>
            <span style={{ fontSize:'.68rem', color:'var(--text-muted)' }}>{s.freq}</span>
          </div>
          <span className={s.status === 'Active' ? 'sched-active' : 'sched-paused'}>{s.status}</span>
          <button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', marginLeft:'.25rem' }}><FiMoreVertical size={14}/></button>
        </div>
      ))}
    </div>
  );
}

/* ═══ FORMAT DOUGHNUT ═════════════════════════════════════ */
function FormatDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = FORMAT_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:FORMAT_DATA.labels, datasets:[{ data:FORMAT_DATA.values, backgroundColor:FORMAT_DATA.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'62%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'.85rem' }}>Reports by Format</h3>
      <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
        <div style={{ width:120, height:120, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.15rem' }}>{total}</strong>
            <span style={{ fontSize:'.56rem', color:'var(--text-muted)' }}>Total Reports</span>
          </div>
        </div>
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.3rem' }}>
          {FORMAT_DATA.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem', fontSize:'.7rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:FORMAT_DATA.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{FORMAT_DATA.values[i]} ({((FORMAT_DATA.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ GENERATION TREND BAR CHART ══════════════════════════ */
function TrendBarChart() {
  const ref = useRef(null); const inst = useRef(null);
  const [range, setRange] = useState('This Year');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'bar',
      data:{
        labels: MONTHS,
        datasets:[
          { label:'Reports Generated', data:TREND_DATA.generated,  backgroundColor:'rgba(37,99,235,.8)',  borderRadius:4 },
          { label:'Reports Downloaded',data:TREND_DATA.downloaded, backgroundColor:'rgba(16,185,129,.8)', borderRadius:4 },
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ position:'top', labels:{ boxWidth:10, padding:12, font:{ size:10 } } } },
        scales:{ x:{ grid:{ display:false } }, y:{ grid:{ color:'#f1f5f9' }, max:160 } }
      }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.85rem' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700 }}>Reports Generation Trend</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Year</option><option>Last Year</option>
        </select>
      </div>
      <div style={{ height:185 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ DATA SOURCES ════════════════════════════════════════ */
function DataSources() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'1rem' }}>Data Sources</h3>
      {DATA_SOURCES.map((d, i) => (
        <div className="ds-row" key={i}>
          <div style={{ width:24, height:24, borderRadius:5, background:d.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.75rem', flexShrink:0 }}>{d.icon}</div>
          <span style={{ flex:1, fontSize:'.77rem', fontWeight:600 }}>{d.name}</span>
          <div className="ds-trk"><div className="ds-fll" style={{ width:`${d.pct}%`, background:d.color }} /></div>
          <span style={{ fontSize:'.72rem', fontWeight:700, color:'var(--text-muted)', width:18, textAlign:'right', flexShrink:0 }}>{d.count}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ QUICK ACTIONS + AI INSIGHTS ════════════════════════ */
function QuickActionsAndAI() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
      {/* Quick Actions */}
      <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
        <h3 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'.85rem' }}>Quick Actions</h3>
        {QUICK_ACTIONS.map((a, i) => (
          <div className="quick-action-card" key={i} onClick={() => alert(`${a.title}...`)}>
            <div style={{ width:26, height:26, borderRadius:6, background:a.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.8rem', flexShrink:0 }}>{a.icon}</div>
            <div style={{ flex:1 }}>
              <p style={{ margin:0, fontSize:'.8rem', fontWeight:700, color:'var(--text-main)' }}>{a.title}</p>
              <p style={{ margin:0, fontSize:'.68rem', color:'var(--text-muted)' }}>{a.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <div style={{ background:'linear-gradient(135deg,#faf5ff,#eff6ff)', border:'1px solid #e9d5ff', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
        <h3 style={{ fontSize:'.85rem', fontWeight:700, marginBottom:'.75rem', display:'flex', alignItems:'center', gap:'.35rem' }}>🤖 AI Report Insights</h3>
        {AI_INSIGHTS.map((a, i) => (
          <div className="ai-rp-row" key={i}>
            <div className="ai-rp-ic" style={{ background:a.bg }}>{a.icon}</div>
            <p style={{ margin:0, fontSize:'.75rem', color:'var(--text-main)', lineHeight:1.4 }}>{a.text}</p>
          </div>
        ))}
        <button onClick={() => alert('Generating AI Report...')}
          style={{ marginTop:'.85rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.48rem 1rem', fontWeight:700, fontSize:'.78rem', cursor:'pointer', width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'.4rem' }}
          onMouseEnter={e => e.currentTarget.style.background='#5b21b6'}
          onMouseLeave={e => e.currentTarget.style.background='#6D28D9'}>
          🤖 Generate AI Report
        </button>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function RPNavbar({ search, setSearch, theme, setTheme, onCreateReport, onExportAll }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>Reports Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Generate and analyze recruitment & placement reports.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth:340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search reports, analytics, data..." value={search} onChange={e => setSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'.85rem', fontSize:'.68rem', fontWeight:700, background:'#f8fafc', padding:'.15rem .35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="btn-create-report" onClick={onCreateReport}><FiPlus size={14}/> Create New Report</button>
        <button className="btn-export-all" onClick={onExportAll}><FiDownload size={14}/> Export All</button>
        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>8</span>
          </span>
          <span style={{ position:'relative' }}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>5</span>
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
export default function ReportsDashboard() {
  const [activeTab, setActiveTab] = useState('reports');
  const [theme,     setTheme]     = useState('light');
  const [search,    setSearch]    = useState('');
  const [reportsList, setReportsList] = useState(RECENT_REPORTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReportName, setNewReportName] = useState('');
  const [newReportCat, setNewReportCat] = useState('Placement');
  const [newReportFmt, setNewReportFmt] = useState('PDF');
  const [toastMessage, setToastMessage] = useState('');

  const kpis = [
    { label:'Total Reports',       value:reportsList.length.toString(),   sub:'18.8%', positive:true, icon:'📊', iconBg:'#dbeafe' },
    { label:'Reports Generated',   value:'98',    sub:'14.7%', positive:true, icon:'📋', iconBg:'#d1fae5' },
    { label:'Scheduled Reports',   value:'24',    sub:'20.0%', positive:true, icon:'⏰', iconBg:'#ede9fe' },
    { label:'Downloads',           value:reportsList.reduce((acc, curr) => acc + curr.dl, 0).toLocaleString(), sub:'21.9%', positive:true, icon:'⬇', iconBg:'#fef3c7' },
    { label:'Data Sources',        value:'18',    sub:'12.5%', positive:true, icon:'🗄', iconBg:'#dbeafe' },
    { label:'Recipients',          value:'342',   sub:'16.1%', positive:true, icon:'👥', iconBg:'#d1fae5' },
  ];

  const handleCreateReport = (e) => {
    e.preventDefault();
    if (!newReportName.trim()) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newReport = {
      name: newReportName,
      cat: newReportCat,
      by: 'Placement Officer',
      on: dateStr,
      fmt: newReportFmt,
      dl: 0,
      status: 'Completed'
    };

    setReportsList([newReport, ...reportsList]);
    setIsModalOpen(false);
    setNewReportName('');
    
    setToastMessage('Report generated successfully!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <RPNavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onCreateReport={() => setIsModalOpen(true)} onExportAll={() => {
          setToastMessage('Exporting all report metadata to CSV...');
          setTimeout(() => setToastMessage(''), 3500);
        }} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {toastMessage && (
            <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: '#0F172A', color: '#fff', padding: '0.8rem 1.5rem', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, boxShadow: 'var(--shadow-lg)', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>ℹ️ {toastMessage}</span>
            </div>
          )}

          {/* ROW 1 — KPIs */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Overview Chart | Category Doughnut | Top Downloads */}
          <section style={{ display:'grid', gridTemplateColumns:'4.5fr 3fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <ReportOverviewChart />
            <CategoryDoughnut />
            <TopDownloads />
          </section>

          {/* ROW 3 — Recent Reports Table | Scheduled Reports */}
          <section style={{ display:'grid', gridTemplateColumns:'6fr 4fr', gap:'1.5rem', alignItems:'start' }}>
            <RecentReportsTable 
              data={reportsList} 
              onDelete={(r) => {
                setReportsList(reportsList.filter(item => item.name !== r.name));
                setToastMessage('Report deleted successfully!');
                setTimeout(() => setToastMessage(''), 3000);
              }}
              onDownload={(r) => {
                setToastMessage(`Downloading ${r.name} in ${r.fmt} format...`);
                setTimeout(() => setToastMessage(''), 3000);
              }}
              onView={(r) => {
                setToastMessage(`Opening view mode for ${r.name}...`);
                setTimeout(() => setToastMessage(''), 3000);
              }}
            />
            <ScheduledReports />
          </section>

          {/* ROW 4 — Format Doughnut | Bar Trend | Data Sources | Quick Actions + AI */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 3.5fr 2.5fr 3fr', gap:'1.5rem', alignItems:'start' }}>
            <FormatDoughnut />
            <TrendBarChart />
            <DataSources />
            <QuickActionsAndAI />
          </section>

        </div>
      </div>

      {/* CREATE NEW REPORT MODAL */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div className="form-card" style={{ width: 440, padding: '1.5rem', margin: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Create New Report</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: 'var(--text-muted)' }}>×</button>
            </div>
            <form onSubmit={handleCreateReport}>
              <div className="form-group">
                <label className="form-label">Report Name</label>
                <input type="text" className="form-control" required placeholder="e.g. Q2 Placement Summary" value={newReportName} onChange={e => setNewReportName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control" value={newReportCat} onChange={e => setNewReportCat(e.target.value)}>
                  <option>Placement</option><option>Student</option><option>Company</option><option>Drive</option><option>Interview</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Format</label>
                <select className="form-control" value={newReportFmt} onChange={e => setNewReportFmt(e.target.value)}>
                  <option>PDF</option><option>Excel</option><option>CSV</option><option>Word</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Generate Report</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

