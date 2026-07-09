import React, { useState, useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiDownload, FiMoreVertical,
  FiBookOpen, FiActivity, FiBriefcase, FiCalendar, FiAward,
  FiChevronLeft, FiChevronRight, FiCpu, FiMessageCircle, FiTrendingUp,
  FiPaperclip, FiMic, FiSmile, FiGlobe, FiSend, FiFileText
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import ViewAllModal from '../components/ViewAllModal';
import '../components/Dashboard.css';
import '../components/AIAssistant.css';

/* ═══ SAMPLE DATA ═══════════════════════════════════════════ */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const USAGE_DATA = {
  labels: ['Resume Analyzer', 'Job Matcher', 'Interview Coach', 'Report Generator', 'Others'],
  values: [32, 28, 18, 12, 10],
  colors: ['#2563EB', '#6D28D9', '#10B981', '#F59E0B', '#EF4444']
};

const SUGGESTIONS = [
  'Analyze a resume',
  'Find best candidates',
  'Generate job description',
  'Interview questions',
  'Placement prediction'
];

const INITIAL_MESSAGES = [
  { sender: 'ai', text: "Hello Amit! 👋 I'm your AI Assistant. I can help you with candidate screening, resume analysis, job matching, interview preparation, reports and much more. What would you like to do today?", time: '10:30 AM' },
  { sender: 'user', text: "Show me top candidates for Software Engineer role.", time: '10:31 AM' },
  { sender: 'ai', text: "Here are the top 5 candidates for the Software Engineer role based on skills, experience and profile match.", time: '10:31 AM', candidates: true }
];

const CANDIDATES = [
  { name: 'Rahul Sharma', score: '92%', match: 92, comp: 'Google',    role: 'SDE II' },
  { name: 'Arjun Mehta',  score: '88%', match: 88, comp: 'Amazon',    role: 'SDE I' },
  { name: 'Priya Patel',   score: '85%', match: 85, comp: 'Microsoft', role: 'Product Manager' },
  { name: 'Neha Singh',   score: '83%', match: 83, comp: 'Adobe',     role: 'UI/UX Designer' },
  { name: 'Karan Shah',   score: '81%', match: 81, comp: 'TCS',       role: 'Data Engineer' }
];

const RECENT_CONVS = [
  { name: 'Top candidates for Software Engineer', time: '10:31 AM' },
  { name: 'Analyze resume of Rahul Sharma', time: 'Yesterday' },
  { name: 'Best skills for Data Analyst role', time: 'Yesterday' },
  { name: 'Generate interview questions', time: '14 May 2025' },
  { name: 'Placement prediction for Priya Patel', time: '13 May 2025' }
];

const AI_TOOLS = [
  { name: 'Resume Analyzer', desc: 'Analyze resumes and get AI insights', icon: '📄', bg: '#ede9fe' },
  { name: 'Job Matcher',    desc: 'Match candidates with relevant jobs', icon: '💼', bg: '#dbeafe' },
  { name: 'Interview Coach', desc: 'Practice interviews with AI coach',   icon: '👥', bg: '#d1fae5' },
  { name: 'Career Predictor',desc: 'Predict career growth and path',     icon: '📈', bg: '#fef3c7' },
  { name: 'Skill Recommender',desc: 'Get personalized skill suggestions', icon: '🎯', bg: '#fee2e2' },
  { name: 'Content Generator',desc: 'Generate emails, JD, and more',      icon: '✍️', bg: '#fce7f3' },
  { name: 'Report Generator',desc: 'Generate AI-powered reports',        icon: '📊', bg: '#e0f2fe' },
  { name: 'Chat with Documents',desc: 'Ask questions from documents',      icon: '📁', bg: '#ffe4e6' }
];

const INSIGHTS = [
  { icon: '📈', title: 'Hiring Trend', text: 'Software Engineer hiring increased by 23.6% this month.', linkText: 'View Trend →' },
  { icon: '💎', title: 'Top In-Demand Skill', text: 'React.js (+35% High demand across multiple companies.)', linkText: 'View Skills →' },
  { icon: '📝', title: 'Resume Tip', text: 'Add certifications to your resume to increase shortlisting chances by 40%.', linkText: 'View Tips →' },
  { icon: '🧠', title: 'Interview Insight', text: 'Technical interviews for SDE roles have 68% success rate this month.', linkText: 'View Insights →' },
  { icon: '🏆', title: 'Placement Prediction', text: '87% Success chance for eligible candidates this season.', linkText: 'View Prediction →' }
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

/* ═══ USAGE DOUGHNUT CHART ════════════════════════════════ */
function AIUsageChart() {
  const ref = useRef(null); const inst = useRef(null);
  const total = USAGE_DATA.values.reduce((a, b) => a + b, 0);
  useEffect(() => {
    if (!ref.current) return;
    if (inst.current) inst.current.destroy();
    inst.current = new Chart(ref.current.getContext('2d'), {
      type: 'doughnut',
      data: { labels: USAGE_DATA.labels, datasets: [{ data: USAGE_DATA.values, backgroundColor: USAGE_DATA.colors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
    return () => inst.current?.destroy();
  }, []);
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.85rem' }}>
        <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>AI Usage Overview</h3>
        <select style={{ padding: '.2rem .4rem', border: '1px solid var(--border)', borderRadius: 6, fontSize: '.71rem', background: '#fff' }}>
          <option>This Month</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ width: 110, height: 110, position: 'relative', flexShrink: 0 }}>
          <canvas ref={ref} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <strong style={{ fontSize: '1.2rem' }}>65%</strong>
            <span style={{ fontSize: '.54rem', color: 'var(--text-muted)' }}>Usage</span>
          </div>
        </div>
        <div style={{ flex: 1, fontSize: '.71rem', display: 'flex', flexDirection: 'column', gap: '.3rem' }}>
          {USAGE_DATA.labels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: USAGE_DATA.colors[i], flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontWeight: 700 }}>{USAGE_DATA.values[i]}%</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '0.85rem', paddingTop: '0.65rem' }}>
        <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.73rem', marginBottom: '0.25rem' }}>
          <span>Total Credits Used:</span>
          <strong>1,248 / 2,000</strong>
        </div>
        <div style={{ height: 6, background: '#f1f5f9', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ width: '62.4%', height: '100%', background: '#6D28D9' }} />
        </div>
      </div>
    </div>
  );
}

/* ═══ NAVBAR ══════════════════════════════════════════════ */
function AINavbar({ search, setSearch, theme, setTheme, onNewChat }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>AI Assistant</h2>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Your intelligent companion for faster decisions and smarter actions.</span>
        </div>
      </div>
      <div className="top-navbar-search" style={{ maxWidth: 340 }}>
        <span className="search-icon"><FiSearch /></span>
        <input type="text" placeholder="Search anything (students, jobs, skills, insights...)" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-add-new-dropdown" onClick={onNewChat}><FiPlus size={14}/> New Chat</button>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '1.15rem', color: 'var(--text-muted)', cursor: 'pointer', alignItems: 'center' }}>
          <span style={{ position: 'relative' }}>
            <FiBell />
            <span style={{ position: 'absolute', top: -6, right: -6, width: 15, height: 15, background: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center', color: '#fff', fontSize: '0.6rem', fontWeight: 700 }}>12</span>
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
export default function AIAssistantDashboard() {
  const [activeTab,    setActiveTab]    = useState('dashboard');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [msgInput,     setMsgInput]     = useState('');
  const [messages,     setMessages]     = useState(INITIAL_MESSAGES);
  const [credits,      setCredits]      = useState(1248);
  const [isTyping,     setIsTyping]     = useState(false);
  const [viewAllModal, setViewAllModal] = useState({ isOpen: false, title: '', data: [], columns: [] });
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = text => {
    if (!text.trim()) return;
    const userMsg = { sender: 'user', text, time: '10:32 AM' };
    setMessages(prev => [...prev, userMsg]);
    setMsgInput('');
    setCredits(c => c + 15);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let aiText = "I've processed your request. Let me know how else I can assist you!";
      let showCandidates = false;

      if (text.toLowerCase().includes('candidate') || text.toLowerCase().includes('find')) {
        aiText = "Here are the top candidates matching your role request:";
        showCandidates = true;
      } else if (text.toLowerCase().includes('resume')) {
        aiText = "Based on our ATS scan, this profile scores 87/100. Key recommendation: add cloud deployments.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiText, time: '10:33 AM', candidates: showCandidates }]);
    }, 1500);
  };

  const kpis = [
    { label: 'AI Interactions',   value: '3,842', sub: '18.6%', positive: true, icon: '🤖', iconBg: '#ede9fe' },
    { label: 'Tasks Completed',   value: '2,156', sub: '16.2%', positive: true, icon: '✔️', iconBg: '#dbeafe' },
    { label: 'Accuracy Rate',     value: '92.7%', sub: '4.8%',  positive: true, icon: '🎯', iconBg: '#d1fae5' },
    { label: 'Time Saved',        value: '156.8', sub: '22.4%', positive: true, icon: '⏱', iconBg: '#fef3c7' },
    { label: 'User Satisfaction', value: '4.8',   sub: '6.3%',  positive: true, icon: '⭐', iconBg: '#fce7f3' },
    { label: 'Credits Used',      value: credits, sub: '12.5%', positive: true, icon: '⚡', iconBg: '#cffafe' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} mode="ai-assistant" />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <AINavbar search={search} setSearch={setSearch} theme={theme} setTheme={setTheme} onNewChat={() => setMessages(INITIAL_MESSAGES)} />

        <div style={{ padding: '2rem', marginTop: '70px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* ROW 1 — KPIs */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1rem' }}>
            {kpis.map((k, i) => <KPICard key={i} {...k} />)}
          </section>

          {/* ROW 2 — Large Chat block vs Right Tools list */}
          <section className="ai-grid-main">
            {/* Left chat block */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="ai-chat-card">
                <div className="ai-chat-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FiCpu style={{ color: '#6D28D9' }} />
                    <strong style={{ fontSize: '0.92rem' }}>AI Assistant</strong>
                    <span style={{ background: '#ede9fe', color: '#6D28D9', fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: 4 }}>Powered by TalentBridge AI</span>
                  </div>
                  <button className="btn-export-report" onClick={() => setMessages([])} style={{ padding: '0.3rem 0.65rem', fontSize: '0.72rem' }}>Clear Chat</button>
                </div>

                <div className="ai-chat-body">
                  {messages.map((m, i) => (
                    <React.Fragment key={i}>
                      <div className={m.sender === 'ai' ? 'ai-bubble-ai' : 'ai-bubble-user'}>
                        {m.sender === 'ai' && <div className="ai-avatar-circle">AI</div>}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                          <div className="ai-msg-content">{m.text}</div>
                          <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', alignSelf: m.sender === 'ai' ? 'flex-start' : 'flex-end' }}>{m.time}</span>
                        </div>
                        {m.sender === 'user' && <div className="ai-avatar-circle">AV</div>}
                      </div>

                      {/* Render suggestion chips on initial greeting */}
                      {i === 0 && (
                        <div className="ai-suggestion-row">
                          {SUGGESTIONS.map(s => <button key={s} className="ai-chip" onClick={() => handleSend(s)}>{s}</button>)}
                        </div>
                      )}

                      {/* Render top candidates list */}
                      {m.candidates && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.55rem', marginLeft: '2.2rem', padding: '0.55rem 0' }}>
                          {CANDIDATES.map((c, idx) => (
                            <div key={idx} style={{ background: '#f8fafc', border: '1px solid var(--border)', borderRadius: 10, padding: '0.55rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', textAlign: 'center' }}>
                              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#eff6ff', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.7rem' }}>{c.name.slice(0,2)}</div>
                              <strong style={{ fontSize: '0.72rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>{c.name}</strong>
                              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Match Score</span>
                              <div style={{ fontSize: '0.74rem', color: '#10B981', fontWeight: 700 }}>{c.score}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                  {isTyping && (
                    <div className="ai-bubble-ai">
                      <div className="ai-avatar-circle">AI</div>
                      <div className="ai-msg-content" style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '0.5rem 0.85rem' }}>
                        <span style={{ width: 6, height: 6, background: '#64748b', borderRadius: '50%', animation: 'bounce 1s infinite' }} />
                        <span style={{ width: 6, height: 6, background: '#64748b', borderRadius: '50%', animation: 'bounce 1s infinite 0.2s' }} />
                        <span style={{ width: 6, height: 6, background: '#64748b', borderRadius: '50%', animation: 'bounce 1s infinite 0.4s' }} />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="ai-input-bar">
                  <FiPaperclip style={{ fontSize: '1rem', color: 'var(--text-muted)', cursor: 'pointer' }} />
                  <FiMic style={{ fontSize: '1rem', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => handleSend('Voice Input Initiated...')} />
                  <FiSmile style={{ fontSize: '1rem', color: 'var(--text-muted)', cursor: 'pointer' }} />
                  <FiGlobe style={{ fontSize: '1rem', color: 'var(--text-muted)', cursor: 'pointer' }} />
                  <input className="ai-input-field" placeholder="Ask anything..." value={msgInput} onChange={e => setMsgInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend(msgInput)} />
                  <button onClick={() => handleSend(msgInput)} style={{ width: 32, height: 32, borderRadius: '50%', background: '#6D28D9', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><FiSend size={13} /></button>
                </div>
              </div>

              {/* Insights & Recommendations strip */}
              <div>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Insights & Recommendations</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
                  {INSIGHTS.map((inItem, i) => (
                    <div key={i} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '0.85rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', justify: 'space-between', minHeight: 140 }}>
                      <div>
                        <div style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>{inItem.icon}</div>
                        <strong style={{ fontSize: '0.76rem', display: 'block', marginBottom: '0.2rem' }}>{inItem.title}</strong>
                        <p style={{ fontSize: '0.67rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>{inItem.text}</p>
                      </div>
                      <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 700, marginTop: '0.5rem', display: 'inline-block' }}>{inItem.linkText}</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right widgets list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* AI Tools */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justify: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>AI Tools</h3>
                  <button onClick={() => setViewAllModal({
                    isOpen: true,
                    title: 'AI Tools Directory',
                    data: AI_TOOLS,
                    columns: [
                      { header: 'Icon', accessor: row => <span style={{ fontSize: '1.2rem' }}>{row.icon}</span> },
                      { header: 'Tool Name', accessor: 'name' },
                      { header: 'Description', accessor: 'desc' }
                    ]
                  })} style={{ background: 'none', border: 'none', fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600, cursor: 'pointer', padding: 0 }}>View All</button>
                </div>
                <div className="ai-tool-grid">
                  {AI_TOOLS.map((t, i) => (
                    <div key={i} className="ai-tool-card" onClick={() => alert(`${t.name} opened!`)}>
                      <span style={{ fontSize: '1.2rem', background: t.bg, width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{t.icon}</span>
                      <div>
                        <strong style={{ fontSize: '0.72rem', color: 'var(--text-main)', display: 'block' }}>{t.name}</strong>
                        <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', display: 'block', lineHeight: 1.3 }}>{t.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Conversations */}
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justify: 'space-between', marginBottom: '0.85rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '.95rem', fontWeight: 700 }}>Recent Conversations</h3>
                  <button onClick={() => setViewAllModal({
                    isOpen: true,
                    title: 'Recent Conversations',
                    data: RECENT_CONVS,
                    columns: [
                      { header: 'Conversation Topic', accessor: 'name' },
                      { header: 'Date/Time', accessor: 'time' }
                    ]
                  })} style={{ background: 'none', border: 'none', fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none', fontWeight: 600, cursor: 'pointer', padding: 0 }}>View All</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {RECENT_CONVS.map((rc, i) => (
                    <div className="bm-item-row" key={i} style={{ padding: '0.45rem 0' }} onClick={() => handleSend(rc.name)}>
                      <div className="bm-logo-box" style={{ background: '#eff6ff' }}><FiMessageCircle style={{ color: '#2563EB' }} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <strong style={{ fontSize: '0.74rem', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rc.name}</strong>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{rc.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn-add-alumni" style={{ width: '100%', marginTop: '0.85rem', display: 'flex', justifyContent: 'center', gap: '0.35rem' }} onClick={() => setMessages(INITIAL_MESSAGES)}><FiMessageCircle /> Start New Conversation</button>
              </div>

              <AIUsageChart />
            </div>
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
