import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiEye, FiDownload, FiPlus, FiMail,
  FiUpload, FiSettings, FiChevronRight, FiTrash2
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import ViewAllModal from '../components/ViewAllModal';
import '../components/Dashboard.css';
import '../components/AIResumeAnalyzer.css';

/* ═══ DATA ═══════════════════════════════════════════════════ */
const RESUME_ROWS = [
  { initials:'RS', name:'Rahul Sharma',  role:'Full Stack Developer', score:92, skillsPct:85, exp:'3.8 Yrs', date:'15 May 2025, 10:30 AM', status:'Shortlisted' },
  { initials:'PP', name:'Priya Patel',   role:'Data Analyst',         score:85, skillsPct:88, exp:'2.8 Yrs', date:'15 May 2025, 09:15 AM', status:'Shortlisted' },
  { initials:'AM', name:'Arjun Mehta',   role:'Backend Developer',    score:78, skillsPct:80, exp:'4.2 Yrs', date:'14 May 2025, 04:20 PM', status:'Review' },
  { initials:'SI', name:'Sneha Iyer',    role:'UI/UX Designer',       score:72, skillsPct:75, exp:'2.5 Yrs', date:'14 May 2025, 02:45 PM', status:'Review' },
  { initials:'VS', name:'Vikram Singh',  role:'DevOps Engineer',      score:65, skillsPct:70, exp:'3.1 Yrs', date:'14 May 2025, 11:20 AM', status:'Low Match' },
];

const MATCH_DIST = {
  labels:['90–100% (High Match)','70–89% (Good Match)','50–69% (Average Match)','30–49% (Low Match)','0–29% (Poor Match)'],
  values:[586, 1012, 642, 196, 46],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B','#EF4444']
};

const RADAR_SKILLS = ['JavaScript','React','Node.js','SQL','Python','AWS'];
const RADAR_VALS   = [85, 90, 80, 75, 70, 65];

const TOP_SKILLS = [
  { label:'JavaScript', pct:92, cnt:'(1,842)', color:'#2563EB' },
  { label:'React.js',   pct:85, cnt:'(1,769)', color:'#6D28D9' },
  { label:'Node.js',    pct:82, cnt:'(1,542)', color:'#10B981' },
  { label:'SQL',        pct:79, cnt:'(1,482)', color:'#F59E0B' },
  { label:'Python',     pct:65, cnt:'(1,233)', color:'#EF4444' },
  { label:'Java',       pct:63, cnt:'(1,187)', color:'#8B5CF6' },
  { label:'AWS',        pct:58, cnt:'(1,145)', color:'#0891b2' },
  { label:'Docker',     pct:45, cnt:'(887)',   color:'#059669' },
];

const EXP_DIST = {
  labels:['Fresher (0–1 yr)','Junior (1–3 yrs)','Mid (3–7 yrs)','Senior (7+ yrs)'],
  values:[782, 956, 542, 202],
  colors:['#2563EB','#6D28D9','#10B981','#F59E0B']
};

const AI_INSIGHTS = [
  { icon:'📊', bg:'#eff6ff', text:'586 resumes have high match score (90%+)', sub:'23.6% of total resumes analyzed' },
  { icon:'⚡', bg:'#fef3c7', text:'React.js is the most in-demand skill',     sub:'Found in 71% of relevant resumes' },
  { icon:'👔', bg:'#d1fae5', text:'Average experience of shortlisted candidates', sub:'3.2 years' },
  { icon:'📁', bg:'#ede9fe', text:'82% of shortlisted candidates have relevant projects', sub:'Strong practical background' },
];

const CAT_SCORES = [
  { label:'Content Quality',    val:80, color:'#2563EB' },
  { label:'Skills Relevance',   val:75, color:'#10B981' },
  { label:'Experience Clarity', val:78, color:'#6D28D9' },
  { label:'Project Details',    val:78, color:'#F59E0B' },
  { label:'Formatting',         val:82, color:'#EF4444' },
];

const ACTIVITIES = [
  { icon:'📄', bg:'#dbeafe', title:'Resume analyzed for Full Stack Developer', sub:'Rahul Sharma',  time:'10:30 AM',         color:'#2563EB' },
  { icon:'✅', bg:'#d1fae5', title:'High match found for Data Analyst',         sub:'Arjun Patel',  time:'09:18 AM',         color:'#10B981' },
  { icon:'⭐', bg:'#ede9fe', title:'Resume added to shortlist',                 sub:'Arjun Mehta',  time:'Yesterday, 04:00 PM',color:'#6D28D9' },
  { icon:'⚠', bg:'#fef3c7', title:'Low match resume flagged',                  sub:'Vikram Singh', time:'Yesterday, 11:20 AM',color:'#F59E0B' },
  { icon:'📄', bg:'#dbeafe', title:'Resume analyzed for UI/UX Designer',        sub:'Sneha Iyer',   time:'10 May 2025, 02:40 PM',color:'#2563EB' },
];

const RECOMMENDATIONS = [
  { icon:'👁', bg:'#fee2e2', title:'Review 156 low match resumes',     sub:'Potential candidates might be missed' },
  { icon:'📝', bg:'#fef3c7', title:'Update job descriptions',          sub:'Improve matching accuracy' },
  { icon:'➕', bg:'#d1fae5', title:'Add 23 missing skills',            sub:'Enhance skill matching' },
  { icon:'🤖', bg:'#ede9fe', title:'Enable AI auto-shortlisting',      sub:'Save time on manual screening' },
];

/* ═══ HELPERS ════════════════════════════════════════════════ */
function AnimNum({ target }) {
  const [d, setD] = useState('0');
  useEffect(() => {
    const raw = target.toString().replace(/[,%s]/g, '');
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

function scoreClass(s) {
  if (s >= 90) return 'score-badge score-high';
  if (s >= 70) return 'score-badge score-good';
  if (s >= 50) return 'score-badge score-medium';
  return 'score-badge score-low';
}

function statusPill(s) {
  const cls = { Shortlisted:'rs-shortlisted', Review:'rs-review', 'Low Match':'rs-lowmatch' };
  return <span className={cls[s] || 'rs-review'}>{s}</span>;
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

/* ═══ RESUME TABLE ════════════════════════════════════════ */
function ResumeTable({ data, onView, onDelete, onViewAll }) {
  const [search, setSearch] = useState('');
  const [page,   setPage]   = useState(1);
  const PER = 5;
  const filtered = data.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.role.toLowerCase().includes(search.toLowerCase())
  );
  const paged = filtered.slice((page - 1) * PER, page * PER);
  const pages = Math.ceil(filtered.length / PER);

  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
      <div style={{ padding:'.9rem 1.25rem', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Recent Resume Analyses</h3>
        <div style={{ display:'flex', gap:'.6rem', alignItems:'center' }}>
          <div style={{ position:'relative' }}>
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search..."
              style={{ padding:'.3rem .7rem .3rem 1.8rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.75rem', outline:'none', width:160 }} />
            <FiSearch style={{ position:'absolute', left:'.5rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:'.8rem' }} />
          </div>
          <button onClick={onViewAll} style={{ background:'none', border:'none', fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600, cursor:'pointer', padding:0 }}>View All Analyses</button>
        </div>
      </div>
      <div style={{ overflowX:'auto', maxHeight:280 }}>
        <table className="resume-table">
          <thead><tr>
            <th>Candidate</th><th>Job Role</th><th>Match Score</th>
            <th>Skills Match</th><th>Experience</th><th>Analysis Date</th>
            <th>Status</th><th>Action</th>
          </tr></thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
                    <div style={{ width:28, height:28, borderRadius:'50%', background:'#6D28D9', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.7rem', fontWeight:700, flexShrink:0 }}>{r.initials}</div>
                    <span style={{ fontWeight:600, fontSize:'.8rem' }}>{r.name}</span>
                  </div>
                </td>
                <td style={{ color:'var(--text-muted)', fontSize:'.77rem' }}>{r.role}</td>
                <td><span className={scoreClass(r.score)}>{r.score}%</span></td>
                <td style={{ minWidth:90 }}>
                  <div style={{ fontSize:'.68rem', color:'var(--text-muted)', marginBottom:'.1rem' }}>{r.skillsPct}%</div>
                  <div className="skills-mini-track"><div className="skills-mini-fill" style={{ width:`${r.skillsPct}%` }} /></div>
                </td>
                <td style={{ color:'var(--text-muted)', fontSize:'.75rem' }}>{r.exp}</td>
                <td style={{ color:'var(--text-muted)', fontSize:'.72rem' }}>{r.date}</td>
                <td>{statusPill(r.status)}</td>
                <td>
                  <div style={{ display:'flex', gap:'.45rem' }}>
                    <button onClick={() => onView && onView(r)} style={{ background:'none', border:'none', cursor:'pointer', color:'#6D28D9', fontSize:'1rem' }} title="View"><FiEye /></button>
                    <button onClick={() => onDelete && onDelete(r)} style={{ background:'none', border:'none', cursor:'pointer', color:'#EF4444', fontSize:'1rem' }} title="Delete"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ padding:'.55rem 1.25rem', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.72rem', color:'var(--text-muted)' }}>Showing {Math.min(PER, filtered.length)} of {filtered.length} records</span>
        <div style={{ display:'flex', gap:'.35rem' }}>
          {Array.from({ length: Math.min(pages, 5) }, (_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}
              style={{ width:24, height:24, borderRadius:4, border:'1px solid var(--border)', background: page === i + 1 ? '#6D28D9' : '#fff', color: page === i + 1 ? '#fff' : 'var(--text-main)', cursor:'pointer', fontSize:'.72rem', fontWeight:600 }}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ MATCH DOUGHNUT ══════════════════════════════════════ */
function MatchDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = MATCH_DIST.values.reduce((a, b) => a + b, 0);
  const [range, setRange] = useState('This Month');
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:MATCH_DIST.labels, datasets:[{ data:MATCH_DIST.values, backgroundColor:MATCH_DIST.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'62%' }
    });
    return () => inst.current?.destroy();
  }, [range]);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Resume Match Score Distribution</h3>
        <select value={range} onChange={e => setRange(e.target.value)}
          style={{ padding:'.28rem .6rem', border:'1px solid var(--border)', borderRadius:6, fontSize:'.73rem', fontWeight:600, background:'#fff' }}>
          <option>This Month</option><option>Last Month</option>
        </select>
      </div>
      <div style={{ display:'flex', gap:'1.25rem', alignItems:'center' }}>
        <div style={{ width:160, height:160, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.5rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize:'.6rem', color:'var(--text-muted)' }}>Total Resumes</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.73rem', display:'flex', flexDirection:'column', gap:'.42rem' }}>
          {MATCH_DIST.labels.map((l, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'.4rem' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:MATCH_DIST.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1 }}>{l}</span>
              <span style={{ fontWeight:700 }}>{MATCH_DIST.values[i].toLocaleString()} ({((MATCH_DIST.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ RADAR CHART ═════════════════════════════════════════ */
function SkillRadar() {
  const ref = useRef(null); const inst = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'radar',
      data:{
        labels: RADAR_SKILLS,
        datasets:[{
          label:'Skill Match %',
          data: RADAR_VALS,
          backgroundColor:'rgba(109,40,217,.15)',
          borderColor:'#6D28D9', borderWidth:2,
          pointBackgroundColor:'#6D28D9', pointRadius:4
        }]
      },
      options:{
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false } },
        scales:{ r:{ min:0, max:100, ticks:{ stepSize:25, font:{ size:9 } }, grid:{ color:'#e2e8f0' }, pointLabels:{ font:{ size:11, weight:'600' } } } }
      }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', height:'100%' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Skill Match Overview</h3>
      <div style={{ height:230 }}><canvas ref={ref} /></div>
    </div>
  );
}

/* ═══ TOP SKILLS BARS ═════════════════════════════════════ */
function TopSkillsBars({ onViewAll }) {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Top Skills Identified</h3>
        <button onClick={onViewAll} style={{ background:'none', border:'none', fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600, cursor:'pointer', padding:0 }}>View All Skills</button>
      </div>
      {TOP_SKILLS.map(s => (
        <div className="skill-bar-row" key={s.label}>
          <span className="skill-bar-lbl">{s.label}</span>
          <div className="skill-bar-trk"><div className="skill-bar-fll" style={{ width:`${s.pct}%`, background:s.color }} /></div>
          <span className="skill-bar-pct">{s.pct}%</span>
          <span className="skill-bar-cnt">{s.cnt}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ EXPERIENCE DOUGHNUT ═════════════════════════════════ */
function ExpDoughnut() {
  const ref = useRef(null); const inst = useRef(null);
  const total = EXP_DIST.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type:'doughnut',
      data:{ labels:EXP_DIST.labels, datasets:[{ data:EXP_DIST.values, backgroundColor:EXP_DIST.colors, borderWidth:2, borderColor:'#fff' }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, cutout:'65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Experience Level Distribution</h3>
      <div style={{ display:'flex', gap:'.85rem', alignItems:'center' }}>
        <div style={{ width:120, height:120, position:'relative', flexShrink:0 }}>
          <canvas ref={ref} />
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
            <strong style={{ fontSize:'1.15rem' }}>{total.toLocaleString()}</strong>
            <span style={{ fontSize:'.58rem', color:'var(--text-muted)' }}>Total</span>
          </div>
        </div>
        <div style={{ flex:1, fontSize:'.72rem', display:'flex', flexDirection:'column', gap:'.32rem' }}>
          {EXP_DIST.labels.map((l, i) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:EXP_DIST.colors[i], flexShrink:0 }} />
              <span style={{ color:'var(--text-muted)', flex:1, fontSize:'.7rem' }}>{l}</span>
              <span style={{ fontWeight:700 }}>{EXP_DIST.values[i]} ({((EXP_DIST.values[i]/total)*100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ AI ANALYSIS SUMMARY ═════════════════════════════════ */
function AIAnalysisSummary() {
  return (
    <div style={{ background:'linear-gradient(135deg,#faf5ff,#eff6ff)', border:'1px solid #e9d5ff', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem', display:'flex', alignItems:'center', gap:'.4rem' }}>🤖 AI Analysis Summary</h3>
      <div style={{ flex:1 }}>
        {AI_INSIGHTS.map((a, i) => (
          <div className="ai-ins-item" key={i}>
            <div className="ai-ins-ic" style={{ background:a.bg }}>{a.icon}</div>
            <div>
              <p style={{ margin:0, fontSize:'.79rem', fontWeight:600, color:'var(--text-main)' }}>{a.text}</p>
              <p style={{ margin:0, fontSize:'.7rem', color:'var(--text-muted)' }}>{a.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => alert('View Detailed Insights...')}
        style={{ marginTop:'1.1rem', background:'#6D28D9', color:'#fff', border:'none', borderRadius:8, padding:'.52rem 1rem', fontWeight:700, fontSize:'.8rem', cursor:'pointer', width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'.4rem' }}
        onMouseEnter={e => e.currentTarget.style.background='#5b21b6'}
        onMouseLeave={e => e.currentTarget.style.background='#6D28D9'}>
        View Detailed Insights →
      </button>
    </div>
  );
}

/* ═══ GAUGE CHART ═════════════════════════════════════════ */
function GaugeChart({ score = 76 }) {
  const R = 60; const W = 8;
  const C = 2 * Math.PI * R;
  const half = C / 2;
  const offset = half - (score / 100) * half;
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Resume Quality Score</h3>
      {/* Semi-circle gauge */}
      <div style={{ display:'flex', justifyContent:'center', marginBottom:'.75rem' }}>
        <div style={{ position:'relative', width:150, height:80 }}>
          <svg width="150" height="90" viewBox="0 0 150 90" style={{ overflow:'visible' }}>
            {/* Track */}
            <path d="M 15 75 A 60 60 0 0 1 135 75" fill="none" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
            {/* Fill */}
            <path d="M 15 75 A 60 60 0 0 1 135 75" fill="none" stroke="#2563EB" strokeWidth="10" strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 188.5} 188.5`} />
            <text x="75" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f172a">{score}</text>
            <text x="75" y="84" textAnchor="middle" fontSize="9" fill="#6b7280">/100</text>
          </svg>
        </div>
      </div>
      <p style={{ textAlign:'center', fontSize:'.75rem', color:'#10B981', fontWeight:700, marginBottom:'1rem' }}>Good Quality · ↑ 8 points vs last month</p>
      {CAT_SCORES.map(c => (
        <div className="cat-bar-row" key={c.label}>
          <span className="cat-bar-lbl">{c.label}</span>
          <div className="cat-bar-trk"><div className="cat-bar-fll" style={{ width:`${c.val}%`, background:c.color }} /></div>
          <span className="cat-bar-val">{c.val}/100</span>
        </div>
      ))}
      <button className="btn-improve-ai" onClick={() => alert('AI Suggestions...')}>Improve with AI Suggestions</button>
    </div>
  );
}

/* ═══ RECENT ACTIVITY ══════════════════════════════════════ */
function RecentActivity({ onViewAll }) {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
        <h3 style={{ fontSize:'.95rem', fontWeight:700 }}>Recent Activity</h3>
        <button onClick={onViewAll} style={{ background:'none', border:'none', fontSize:'.72rem', color:'#2563EB', textDecoration:'none', fontWeight:600, cursor:'pointer', padding:0 }}>View All Activity</button>
      </div>
      {ACTIVITIES.map((a, i) => (
        <div className="act-tl-item" key={i}>
          <div className="act-tl-icon" style={{ background:a.bg }}>{a.icon}</div>
          <div style={{ flex:1 }}>
            <p style={{ margin:0, fontSize:'.79rem', fontWeight:600, color:'var(--text-main)' }}>{a.title}</p>
            <p style={{ margin:0, fontSize:'.7rem', color:'var(--text-muted)' }}>{a.sub}</p>
          </div>
          <span style={{ fontSize:'.68rem', color:'var(--text-muted)', flexShrink:0 }}>{a.time}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══ RECOMMENDED ACTIONS ══════════════════════════════════ */
function RecommendedActions() {
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)', display:'flex', flexDirection:'column' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Recommended Actions</h3>
      {RECOMMENDATIONS.map((r, i) => (
        <div className="rec-card" key={i}>
          <div className="rec-card-icon" style={{ background:r.bg }}>{r.icon}</div>
          <div>
            <p style={{ margin:0, fontSize:'.8rem', fontWeight:600, color:'var(--text-main)' }}>{r.title}</p>
            <p style={{ margin:0, fontSize:'.7rem', color:'var(--text-muted)' }}>{r.sub}</p>
          </div>
          <FiChevronRight style={{ marginLeft:'auto', color:'var(--text-muted)', flexShrink:0 }} />
        </div>
      ))}
      <button onClick={() => alert('Opening settings...')}
        style={{ marginTop:'auto', background:'#f8fafc', border:'1px solid var(--border)', borderRadius:8, padding:'.48rem 1rem', fontWeight:600, fontSize:'.78rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'.4rem' }}>
        <FiSettings size={13} /> Manage Settings
      </button>
    </div>
  );
}

/* ═══ UPLOAD & ANALYZE ══════════════════════════════════════ */
function UploadAnalyze() {
  const [dragging, setDragging] = useState(false);
  return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', boxShadow:'var(--shadow-sm)' }}>
      <h3 style={{ fontSize:'.95rem', fontWeight:700, marginBottom:'1rem' }}>Upload & Analyze</h3>
      <div className="upload-zone"
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); alert(`File: ${e.dataTransfer.files[0]?.name}`); }}
        style={{ borderColor: dragging ? '#6D28D9' : '#c7d2fe', background: dragging ? '#faf5ff' : '#fafafa' }}>
        <div style={{ fontSize:'2rem', marginBottom:'.5rem' }}>☁</div>
        <p style={{ margin:0, fontSize:'.82rem', fontWeight:700, color:'var(--text-main)' }}>Drag & drop resume files here</p>
        <p style={{ margin:'.25rem 0', fontSize:'.72rem', color:'var(--text-muted)' }}>Supports PDF, DOCX (Max 10MB each)</p>
        <button className="btn-upload-files" onClick={() => alert('File picker opened...')}><FiUpload size={13}/> Upload Files</button>
      </div>
      <div style={{ textAlign:'center', fontSize:'.72rem', color:'var(--text-muted)', margin:'.55rem 0' }}>or</div>
      <button className="btn-analyze-email" onClick={() => alert('Analyze from Email...')}><FiMail size={13}/> Analyze from Email</button>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function AINavbar({ search, setSearch, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text-main)' }}>AI Resume Analyzer Dashboard</h2>
          <span style={{ fontSize:'.73rem', color:'var(--text-muted)' }}>Intelligent resume screening and analysis with AI-powered insights.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth:360 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search resumes, candidates, skills, jobs..." value={search} onChange={e => setSearch(e.target.value)} />
        <span style={{ position:'absolute', right:'.85rem', fontSize:'.68rem', fontWeight:700, background:'#f8fafc', padding:'.15rem .35rem', borderRadius:4, border:'1px solid #e2e8f0', color:'#94a3b8' }}>⌘K</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
        <button className="btn-analyze-resume" onClick={() => alert('Analyze New Resume...')}><FiPlus size={14}/> Analyze New Resume</button>
        <button className="btn-export-resume"  onClick={() => alert('Exporting...')}><FiDownload size={14}/> Export Report</button>
        <div style={{ display:'flex', gap:'1rem', fontSize:'1.15rem', color:'var(--text-muted)', cursor:'pointer', alignItems:'center' }}>
          <span style={{ position:'relative' }}>
            <FiBell />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>13</span>
          </span>
          <span style={{ position:'relative' }}>
            <FiMessageSquare />
            <span style={{ position:'absolute', top:-6, right:-6, width:15, height:15, background:'#EF4444', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.6rem', fontWeight:700 }}>6</span>
          </span>
          <span onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </span>
        </div>
        <div style={{ position:'relative' }}>
          <div onClick={() => setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'.35rem', cursor:'pointer' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background:'#6D28D9', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'.8rem' }}>AV</div>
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

export default function AIResumeAnalyzerDashboard() {
  const [activeTab, setActiveTab] = useState('ai-resume');
  const [theme,     setTheme]     = useState('light');
  const [search,    setSearch]    = useState('');
  const [resumesList, setResumesList] = useState(RESUME_ROWS);
  const [toastMessage, setToastMessage] = useState('');
  const [viewAllModal, setViewAllModal] = useState({ isOpen: false, title: '', data: [], columns: [] });

  const kpis = [
    { label:'Resumes Analyzed',   value:resumesList.length.toString(), sub:'18.6%', positive:true,  icon:'📄', iconBg:'#dbeafe' },
    { label:'Shortlisted',        value:resumesList.filter(r => r.status === 'Shortlisted').length.toString(), sub:'15.3%', positive:true,  icon:'✅', iconBg:'#d1fae5' },
    { label:'High Match Resumes', value:resumesList.filter(r => r.score >= 80).length.toString(), sub:'22.1%', positive:true,  icon:'⭐', iconBg:'#ede9fe' },
    { label:'Avg. Match Score',   value:`${Math.round(resumesList.reduce((acc, curr) => acc + curr.score, 0) / resumesList.length)}%`, sub:'8.7%',  positive:true,  icon:'🎯', iconBg:'#fef3c7' },
    { label:'Processing Time',    value:'12s',   sub:'20%',   positive:false, icon:'⏱', iconBg:'#dbeafe' },
    { label:'Top Skills Found',   value:'156',   sub:'12.4%', positive:true,  icon:'🔧', iconBg:'#cffafe' },
  ];

  const handleUploadResume = (fileName) => {
    // Generate simulated parsed resume fields
    const mockNames = ['Aarav Mehta', 'Ananya Sen', 'Kabir Malhotra', 'Meera Nair', 'Rohan Das'];
    const mockRoles = ['Frontend Engineer', 'Backend Dev', 'Data Engineer', 'Mobile Dev', 'Cloud Architect'];
    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    const randomRole = mockRoles[Math.floor(Math.random() * mockRoles.length)];
    const randomScore = Math.floor(Math.random() * 25) + 70; // 70 to 95
    const randomSkillsPct = Math.floor(Math.random() * 20) + 75; // 75 to 95
    const randomExp = (Math.random() * 4 + 1).toFixed(1) + ' Yrs';
    const initials = randomName.split(' ').map(n => n[0]).join('');

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newResume = {
      initials,
      name: randomName,
      role: randomRole,
      score: randomScore,
      skillsPct: randomSkillsPct,
      exp: randomExp,
      date: dateStr,
      status: randomScore >= 80 ? 'Shortlisted' : 'Review'
    };

    setToastMessage(`Uploading ${fileName}...`);
    setTimeout(() => {
      setResumesList([newResume, ...resumesList]);
      setToastMessage(`AI Resume Analyzer completed parsed output for ${randomName}!`);
      setTimeout(() => setToastMessage(''), 3000);
    }, 1800);
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f8fafc', fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex:1, marginLeft:'260px', display:'flex', flexDirection:'column' }}>
        <AINavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onCreateResume={() => handleUploadResume('Resume_Manual.pdf')} />

        <div style={{ padding:'2rem', marginTop:'70px', display:'flex', flexDirection:'column', gap:'1.5rem' }}>

          {toastMessage && (
            <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: '#0F172A', color: '#fff', padding: '0.8rem 1.5rem', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, boxShadow: 'var(--shadow-lg)', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>ℹ️ {toastMessage}</span>
            </div>
          )}

          {/* ROW 1 — KPI Cards */}
          <section style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Resume Table | Match Doughnut */}
          <section style={{ display:'grid', gridTemplateColumns:'5.5fr 4.5fr', gap:'1.5rem' }}>
            <ResumeTable 
              data={resumesList} 
              onView={(r) => {
                setToastMessage(`Displaying detailed parsed profile for ${r.name}...`);
                setTimeout(() => setToastMessage(''), 3000);
              }}
              onDelete={(r) => {
                setResumesList(resumesList.filter(item => item.name !== r.name));
                setToastMessage(`Deleted candidate record for ${r.name}`);
                setTimeout(() => setToastMessage(''), 3000);
              }}
              onViewAll={() => setViewAllModal({
                isOpen: true,
                title: 'All Candidate Resume Analyses',
                data: resumesList,
                columns: [
                  { header: 'Candidate', accessor: 'name' },
                  { header: 'Job Role', accessor: 'role' },
                  { header: 'Match Score', accessor: row => `${row.score}%` },
                  { header: 'Experience', accessor: 'exp' },
                  { header: 'Analysis Date', accessor: 'date' },
                  { header: 'Status', accessor: 'status' }
                ]
              })}
            />
            <MatchDoughnut />
          </section>

          {/* ROW 3 — Radar | Skill Bars | Exp Doughnut | AI Summary */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 3fr 2fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <SkillRadar />
            <TopSkillsBars onViewAll={() => setViewAllModal({
              isOpen: true,
              title: 'All Top Identified Skills',
              data: TOP_SKILLS,
              columns: [
                { header: 'Skill', accessor: 'label' },
                { header: 'Percentage Match', accessor: row => `${row.pct}%` },
                { header: 'Candidate Count', accessor: 'cnt' }
              ]
            })} />
            <ExpDoughnut />
            <AIAnalysisSummary />
          </section>

          {/* ROW 4 — Gauge | Activity | Recommendations | Upload */}
          <section style={{ display:'grid', gridTemplateColumns:'2.5fr 2.5fr 2.5fr 2.5fr', gap:'1.5rem', alignItems:'start' }}>
            <GaugeChart score={Math.round(resumesList.reduce((acc, curr) => acc + curr.score, 0) / resumesList.length)} />
            <RecentActivity onViewAll={() => setViewAllModal({
              isOpen: true,
              title: 'Recent Resume Activity Log',
              data: ACTIVITIES,
              columns: [
                { header: 'Event Title', accessor: 'title' },
                { header: 'Detail', accessor: 'sub' },
                { header: 'Time', accessor: 'time' }
              ]
            })} />
            <RecommendedActions />
            <UploadAnalyze onUpload={handleUploadResume} />
          </section>

        </div>
      </div>

      <ViewAllModal 
        isOpen={viewAllModal.isOpen} 
        onClose={() => setViewAllModal(prev => ({ ...prev, isOpen: false }))} 
        title={viewAllModal.title} 
        data={viewAllModal.data} 
        columns={viewAllModal.columns} 
      />
    </div>
  );
}

