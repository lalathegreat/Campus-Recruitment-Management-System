import React, { useState, useEffect, useRef } from 'react';
import {
  FiSearch, FiBell, FiMessageSquare, FiMoon, FiSun,
  FiChevronDown, FiPlus, FiVideo, FiPhone, FiMoreVertical,
  FiSmile, FiPaperclip, FiImage, FiFile, FiMic, FiSend,
  FiMail, FiMapPin, FiChevronRight
} from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import '../components/Dashboard.css';
import '../components/Messages.css';

/* ═══ CONVERSATIONS DATA ═══════════════════════════════════ */
const INITIAL_CONVERSATIONS = [
  {
    id: 'rahul',
    name: 'Rahul Sharma',
    avatar: 'RS',
    lastMessage: 'Thank you for the update. I will prepare the documents.',
    time: '10:30 AM',
    unread: 2,
    online: true,
    role: 'Computer Science Engineering • 2025 Passout',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, Karnataka',
    about: 'Highly motivated and passionate software developer with strong problem-solving skills and a keen interest in building scalable applications.',
    sharedFiles: [
      { name: 'Resume_Rahul_Sharma.pdf', size: '2.4 MB', date: '10 May 2025' },
      { name: 'Academic_Transcripts.pdf', size: '1.8 MB', date: '10 May 2025' },
      { name: 'Project_Portfolio.pdf', size: '3.2 MB', date: '09 May 2025' },
      { name: 'Coding_Profiles.zip', size: '4.7 MB', date: '09 May 2025' },
    ],
    info: { first: '09 May 2025, 11:20 AM', total: 24, status: 'Active' },
    history: [
      { sender: 'them', text: 'Hello! I wanted to follow up on my application for the Software Engineer role at Google.', time: '10:25 AM' },
      { sender: 'me', text: 'Hi Rahul! Thank you for reaching out. Your application is under review by our team.', time: '10:26 AM' },
      { sender: 'them', text: "That's great to hear! Is there anything else you need from my side?", time: '10:27 AM' },
      { sender: 'me', text: 'Yes, please make sure to upload your latest resume and academic transcripts on the portal.', time: '10:28 AM' },
      { sender: 'them', text: 'Sure, I will upload them by today evening.', time: '10:29 AM' },
      { sender: 'me', text: 'Perfect! Let us know if you have any other questions.', time: '10:28 AM' },
      { sender: 'them', text: 'Thank you for the update. I will prepare the documents.', time: '10:30 AM' },
    ]
  },
  {
    id: 'google',
    name: 'Google India',
    avatar: 'G',
    lastMessage: 'We are excited to inform you about the campus drive.',
    time: '09:15 AM',
    unread: 1,
    online: true,
    role: 'Corporate Partner • Hiring Team',
    email: 'campus-recruitment@google.com',
    phone: '+91 80 1234 5678',
    location: 'Gurugram, Haryana',
    about: 'Google LLC is an American multinational technology company focusing on online advertising, search engine technology, cloud computing, computer software, and quantum computing.',
    sharedFiles: [
      { name: 'Campus_Drive_Guidelines_2025.pdf', size: '1.2 MB', date: '12 May 2025' },
      { name: 'JD_Software_Engineer_STEP.pdf', size: '850 KB', date: '11 May 2025' },
    ],
    info: { first: '01 May 2025, 10:00 AM', total: 42, status: 'Active' },
    history: [
      { sender: 'them', text: 'Hi Arjun, we would like to confirm the schedule for Google STEP recruitment drive.', time: '09:10 AM' },
      { sender: 'me', text: 'That sounds good. We will inform the eligible students immediately.', time: '09:12 AM' },
      { sender: 'them', text: 'We are excited to inform you about the campus drive.', time: '09:15 AM' },
    ]
  },
  {
    id: 'priya',
    name: 'Priya Patel',
    avatar: 'PP',
    lastMessage: 'I have a question regarding the application process.',
    time: 'Yesterday',
    unread: 0,
    online: true,
    role: 'Information Technology • 2025 Passout',
    email: 'priya.patel@email.com',
    phone: '+91 99988 77766',
    location: 'Ahmedabad, Gujarat',
    about: 'Enthusiastic data analytics student with hands-on experience in SQL, Python, and Tableau. Eager to solve real-world business challenges.',
    sharedFiles: [
      { name: 'Priya_Patel_Resume.pdf', size: '2.1 MB', date: '08 May 2025' },
    ],
    info: { first: '08 May 2025, 03:30 PM', total: 8, status: 'Active' },
    history: [
      { sender: 'them', text: 'Hello Sir, is CGPA 7.5 eligible for the Microsoft SDE intern role?', time: '03:30 PM' },
      { sender: 'me', text: 'Yes, the minimum eligibility criteria is 7.0 CGPA. Go ahead and apply.', time: '03:45 PM' },
      { sender: 'them', text: 'I have a question regarding the application process.', time: 'Yesterday' },
    ]
  },
  {
    id: 'microsoft',
    name: 'Microsoft Corporation',
    avatar: 'MS',
    lastMessage: 'Interview schedule has been confirmed.',
    time: 'Yesterday',
    unread: 3,
    online: false,
    role: 'Corporate Partner • Talent Acquisition',
    email: 'ur-hiring@microsoft.com',
    phone: '+1 425 882 8080',
    location: 'Redmond, Washington',
    about: 'Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and related services.',
    sharedFiles: [
      { name: 'Interview_Schedule_Final.xlsx', size: '420 KB', date: '14 May 2025' },
    ],
    info: { first: '05 May 2025, 09:30 AM', total: 112, status: 'Active' },
    history: [
      { sender: 'me', text: 'Hi, we have uploaded the shortlisted students list for SDE Round.', time: '11:00 AM' },
      { sender: 'them', text: 'Perfect. We will conduct technical rounds tomorrow starting 9 AM.', time: '11:15 AM' },
      { sender: 'them', text: 'Interview schedule has been confirmed.', time: 'Yesterday' },
    ]
  },
  {
    id: 'amit',
    name: 'Amit Verma',
    avatar: 'AV',
    lastMessage: 'Can you share the placement statistics for this year?',
    time: '14 May',
    unread: 2,
    online: true,
    role: 'Electronics Engineering • 2025 Passout',
    email: 'amit.verma@email.com',
    phone: '+91 91234 56789',
    location: 'Pune, Maharashtra',
    about: 'Embedded systems enthusiast with projects in Arduino, Raspberry Pi, and Internet of Things (IoT). Looking for core job opportunities.',
    sharedFiles: [
      { name: 'Amit_Verma_Resume.pdf', size: '2.3 MB', date: '04 May 2025' },
    ],
    info: { first: '04 May 2025, 11:20 AM', total: 15, status: 'Active' },
    history: [
      { sender: 'them', text: 'Respected Sir, do we have core companies visiting for ECE department soon?', time: '11:20 AM' },
      { sender: 'me', text: 'Yes, Intel and Samsung recruitment drives are scheduled in the next 2 weeks.', time: '11:30 AM' },
      { sender: 'them', text: 'Can you share the placement statistics for this year?', time: '14 May' },
    ]
  },
  {
    id: 'tcs',
    name: 'TCS Recruitment Team',
    avatar: 'TCS',
    lastMessage: 'Thank you for collaborating with us for the drive.',
    time: '13 May',
    unread: 0,
    online: true,
    role: 'Corporate Recruiter',
    email: 'campus.hiring@tcs.com',
    phone: '+91 22 6778 9999',
    location: 'Mumbai, Maharashtra',
    about: 'Tata Consultancy Services is an American-based Indian multinational information technology services and consulting company headquartered in Mumbai.',
    sharedFiles: [],
    info: { first: '12 May 2025, 02:00 PM', total: 5, status: 'Completed' },
    history: [
      { sender: 'them', text: 'Hi Arjun, the Ninja recruitment drive results are out.', time: '02:00 PM' },
      { sender: 'me', text: 'Thank you. We will verify and notify the selected students.', time: '02:15 PM' },
      { sender: 'them', text: 'Thank you for collaborating with us for the drive.', time: '13 May' },
    ]
  },
  {
    id: 'neha',
    name: 'Neha Singh',
    avatar: 'NS',
    lastMessage: 'When will the results be announced?',
    time: '12 May',
    unread: 0,
    online: false,
    role: 'Civil Engineering • 2025 Passout',
    email: 'neha.singh@email.com',
    phone: '+91 93322 11000',
    location: 'Delhi NCR',
    about: 'Civil engineering student with training in AutoCAD and Revit. Keen interest in sustainable infrastructure design and structural engineering.',
    sharedFiles: [],
    info: { first: '11 May 2025, 10:20 AM', total: 6, status: 'Active' },
    history: [
      { sender: 'them', text: 'Hello Sir, I attended the L&T interview yesterday.', time: '10:20 AM' },
      { sender: 'me', text: 'Great. Let us wait for the formal email from the HR team.', time: '10:40 AM' },
      { sender: 'them', text: 'When will the results be announced?', time: '12 May' },
    ]
  },
  {
    id: 'adobe',
    name: 'Adobe Systems',
    avatar: 'AD',
    lastMessage: 'Please find the attached job description.',
    time: '11 May',
    unread: 0,
    online: true,
    role: 'Corporate Partner',
    email: 'hiring-india@adobe.com',
    phone: '+91 120 244 4444',
    location: 'Noida, Uttar Pradesh',
    about: 'Adobe Inc. is an American multinational computer software company. Incorporated in Delaware and headquartered in San Jose, California.',
    sharedFiles: [
      { name: 'Adobe_JD_Product_Engineer.pdf', size: '920 KB', date: '05 May 2025' },
    ],
    info: { first: '05 May 2025, 03:00 PM', total: 14, status: 'Active' },
    history: [
      { sender: 'them', text: 'Hi Arjun, we want to post a new opening for Product Engineer.', time: '03:00 PM' },
      { sender: 'me', text: 'We will set up the drive on our portal today. Please provide the JD.', time: '03:10 PM' },
      { sender: 'them', text: 'Please find the attached job description.', time: '11 May' },
    ]
  }
];

/* ═══ MAIN PAGE ═══════════════════════════════════════════ */
export default function MessagesDashboard() {
  const [activeTab,    setActiveTab]    = useState('messages');
  const [theme,        setTheme]        = useState('light');
  const [search,       setSearch]       = useState('');
  const [convSearch,   setConvSearch]   = useState('');
  const [selectedId,   setSelectedId]   = useState('rahul');
  const [conversations,setConversations] = useState(INITIAL_CONVERSATIONS);
  const [msgInput,     setMsgInput]     = useState('');
  const [typing,       setTyping]       = useState(false);
  const [filterTab,    setFilterTab]    = useState('All');

  const scrollRef = useRef(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, selectedId, typing]);

  const selectedConv = conversations.find(c => c.id === selectedId) || conversations[0];

  // Send message handler
  const handleSend = () => {
    if (!msgInput.trim()) return;

    // 1. Add my outgoing message
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const myMsg = { sender: 'me', text: msgInput, time: timeStr };

    const updated = conversations.map(c => {
      if (c.id === selectedId) {
        return {
          ...c,
          lastMessage: msgInput,
          time: timeStr,
          history: [...c.history, myMsg]
        };
      }
      return c;
    });

    setConversations(updated);
    setMsgInput('');

    // 2. Simulate automated typing response from the recipient!
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const repTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const automatedReplies = [
        "Received. I will check and get back to you shortly.",
        "Perfect. I am on it.",
        "Understood. Thanks for updating me.",
        "That works for me. Speak soon!",
        "Thanks Arjun. Let me know if there are any other updates."
      ];
      const randomReply = automatedReplies[Math.floor(Math.random() * automatedReplies.length)];
      const theirMsg = { sender: 'them', text: randomReply, time: repTime };

      setConversations(prev => prev.map(c => {
        if (c.id === selectedId) {
          return {
            ...c,
            lastMessage: randomReply,
            time: repTime,
            unread: c.unread + 1,
            history: [...c.history, theirMsg]
          };
        }
        return c;
      }));
    }, 2200);
  };

  // Switch conversation & clear its unread badge
  const handleSelectConv = id => {
    setSelectedId(id);
    setConversations(conversations.map(c => c.id === id ? { ...c, unread: 0 } : c));
  };

  // Filter conversation cards
  const filteredConvs = conversations.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(convSearch.toLowerCase()) ||
                          c.lastMessage.toLowerCase().includes(convSearch.toLowerCase());
    if (!matchesSearch) return false;

    if (filterTab === 'Unread') return c.unread > 0;
    if (filterTab === 'Students') return c.role.includes('Passout');
    if (filterTab === 'Companies') return c.role.includes('Partner') || c.role.includes('Recruiter');
    return true;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        {/* TOP NAVBAR */}
        <header className="top-navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-muted)' }}>☰</button>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Messages</h2>
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Communicate and collaborate with students, companies and team members.</span>
            </div>
          </div>
          <div className="top-navbar-search" style={{ maxWidth: 340 }}>
            <span className="search-icon"><FiSearch /></span>
            <input type="text" placeholder="Search messages, contacts, conversations..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn-create-report" style={{ background: '#2563EB' }} onClick={() => alert('New Conversation...')}>
              <FiPlus size={14}/> New Message
            </button>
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
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2563EB', color: '#fff', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 700, fontSize: '0.8rem' }}>AV</div>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <div style={{ padding: '2rem', marginTop: '70px' }}>
          <div className="messages-layout">
            
            {/* LEFT PANEL: Conversation List */}
            <div className="msg-left-panel">
              <div className="msg-panel-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    Conversations
                    <span style={{ background: '#2563EB', color: '#fff', fontSize: '0.72rem', padding: '0.15rem 0.45rem', borderRadius: '12px' }}>12</span>
                  </h3>
                </div>
                <div className="msg-search-wrapper">
                  <input type="text" placeholder="Search conversations..." value={convSearch} onChange={e => setConvSearch(e.target.value)} className="msg-search-input" />
                  <FiSearch className="msg-search-icon" />
                </div>
              </div>

              <div className="msg-tabs">
                {['All', 'Unread', 'Students', 'Companies'].map(tab => (
                  <button key={tab} className={`msg-tab ${filterTab === tab ? 'active' : ''}`} onClick={() => setFilterTab(tab)}>
                    {tab}
                  </button>
                ))}
              </div>

              <div className="msg-list">
                {filteredConvs.map(c => (
                  <div key={c.id} className={`conv-card ${selectedId === c.id ? 'selected' : ''}`} onClick={() => handleSelectConv(c.id)}>
                    <div className="conv-avatar-container">
                      <div className="conv-avatar" style={{ background: c.online ? '#2563EB' : '#94a3b8' }}>{c.avatar}</div>
                      {c.online && <span className="conv-online-dot" />}
                    </div>
                    <div className="conv-info">
                      <div className="conv-meta">
                        <span className="conv-name">{c.name}</span>
                        <span className="conv-time">{c.time}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="conv-msg">{c.lastMessage}</span>
                        {c.unread > 0 && <span className="conv-unread-badge">{c.unread}</span>}
                      </div>
                    </div>
                  </div>
                ))}
                <button className="btn-load-more" onClick={() => alert('Loading more conversations...')}>Load More Conversations ↓</button>
              </div>
            </div>

            {/* CENTER PANEL: Chat Window */}
            <div className="msg-center-panel">
              <div className="chat-header">
                <div className="chat-header-user">
                  <div className="conv-avatar" style={{ background: selectedConv.online ? '#2563EB' : '#94a3b8' }}>{selectedConv.avatar}</div>
                  <div>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--text-main)', display: 'block' }}>
                      {selectedConv.name}
                      <span style={{ fontSize: '0.72rem', color: '#10B981', fontWeight: 600, marginLeft: '0.4rem' }}>● Online</span>
                    </strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{selectedConv.role}</span>
                  </div>
                </div>
                <div className="chat-header-actions">
                  <button className="chat-btn-icon" onClick={() => alert('Voice Call initiated...')}><FiPhone size={15} /></button>
                  <button className="chat-btn-icon" onClick={() => alert('Video Call initiated...')}><FiVideo size={15} /></button>
                  <button className="chat-btn-icon"><FiMoreVertical size={15} /></button>
                </div>
              </div>

              <div className="chat-messages-area">
                <div className="chat-date-separator">
                  <span className="chat-date-text">Today</span>
                </div>

                {selectedConv.history.map((m, idx) => (
                  <div key={idx} className={`msg-bubble-row ${m.sender === 'me' ? 'outgoing' : 'incoming'}`}>
                    <div className="msg-bubble">
                      {m.text}
                      <div className="msg-bubble-time">
                        {m.time}
                        {m.sender === 'me' && <span style={{ color: '#93c5fd' }}>✓✓</span>}
                      </div>
                    </div>
                  </div>
                ))}

                {typing && (
                  <div className="msg-bubble-row incoming">
                    <div className="typing-bubble">
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </div>
                  </div>
                )}

                <div ref={scrollRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="chat-input-area">
                <div className="chat-input-wrapper">
                  <div className="chat-input-row">
                    <input type="text" placeholder="Type a message..." value={msgInput} onChange={e => setMsgInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()} className="chat-text-input" />
                  </div>
                  <div className="chat-input-actions">
                    <div className="chat-actions-left">
                      <button className="btn-chat-action" onClick={() => alert('Emoji drawer opened')}><FiSmile /></button>
                      <button className="btn-chat-action" onClick={() => alert('File selector opened')}><FiPaperclip /></button>
                      <button className="btn-chat-action" onClick={() => alert('Image selector opened')}><FiImage /></button>
                      <button className="btn-chat-action" onClick={() => alert('Voice recorder initiated')}><FiMic /></button>
                    </div>
                    <button className="btn-chat-send" onClick={handleSend}><FiSend size={13} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: Contact Details */}
            <div className="msg-right-panel">
              <div className="right-panel-section" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                <div className="conv-avatar" style={{ width: 64, height: 64, fontSize: '1.5rem', margin: '0 auto 0.75rem', background: selectedConv.online ? '#2563EB' : '#94a3b8' }}>
                  {selectedConv.avatar}
                </div>
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)', display: 'block' }}>{selectedConv.name}</strong>
                <span style={{ fontSize: '0.72rem', color: selectedConv.online ? '#10B981' : 'var(--text-muted)', fontWeight: 700 }}>
                  {selectedConv.online ? '🟢 Online' : '⚪ Offline'}
                </span>
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{selectedConv.role}</p>

                {/* Quick actions row */}
                <div style={{ display: 'flex', gap: '0.45rem', justifyContent: 'center', marginTop: '0.85rem' }}>
                  <button className="btn-create-report" style={{ padding: '0.32rem 0.75rem', fontSize: '0.73rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }} onClick={() => alert('Call started...')}><FiPhone size={11} /> Call</button>
                  <button className="btn-create-report" style={{ padding: '0.32rem 0.75rem', fontSize: '0.73rem', display: 'flex', gap: '0.25rem', alignItems: 'center', background: '#6D28D9' }} onClick={() => alert('Video meeting started...')}><FiVideo size={11} /> Video</button>
                  <button className="btn-export-all" style={{ padding: '0.32rem 0.75rem', fontSize: '0.73rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }} onClick={() => alert('Drafting email...')}><FiMail size={11} /> Email</button>
                </div>
              </div>

              {/* About section */}
              <div className="right-panel-section">
                <h4 className="right-panel-section-title">About</h4>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{selectedConv.about}</p>
                <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FiMail size={12}/> {selectedConv.email}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FiPhone size={12}/> {selectedConv.phone}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FiMapPin size={12}/> {selectedConv.location}</div>
                </div>
              </div>

              {/* Shared Files list */}
              <div className="right-panel-section">
                <div className="right-panel-section-title">
                  <span>Shared Files</span>
                  <a href="#" style={{ fontSize: '0.7rem', color: '#2563EB', textDecoration: 'none' }}>View All</a>
                </div>
                {selectedConv.sharedFiles.length > 0 ? (
                  selectedConv.sharedFiles.map((f, i) => (
                    <div className="shared-file-row" key={i} onClick={() => alert(`Opening ${f.name}...`)}>
                      <span className="shared-file-icon">📄</span>
                      <div className="shared-file-name">
                        <span style={{ display: 'block' }}>{f.name}</span>
                        <span className="shared-file-meta">{f.size} • {f.date}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-muted)' }}>No shared files in this conversation</p>
                )}
              </div>

              {/* Conversation info */}
              <div className="right-panel-section">
                <h4 className="right-panel-section-title">Conversation Info</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', flex: 1 }}>First Message</span>
                    <strong style={{ textAlign: 'right' }}>{selectedConv.info.first}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', flex: 1 }}>Total Messages</span>
                    <strong style={{ textAlign: 'right' }}>{selectedConv.info.total} Messages</strong>
                  </div>
                  <div style={{ display: 'flex', justifyItems: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', flex: 1 }}>Status</span>
                    <strong style={{ textAlign: 'right', color: '#10B981' }}>{selectedConv.info.status}</strong>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
