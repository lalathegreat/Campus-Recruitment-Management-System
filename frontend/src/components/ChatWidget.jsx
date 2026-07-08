import React, { useState } from 'react';
import './Dashboard.css';

export default function ChatWidget({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Good morning, Arjun! I am your TalentBridge AI assistant. Ask me anything about current drives, resume ATS analysis, or student metrics.' }
  ]);
  const [input, setInput] = useState('');

  const suggestedPrompts = [
    'Analyze placement performance',
    'Find high-risk students',
    'Generate placement report',
    'Recommend top students'
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      let aiText = "I have processed your request. Let me compile the analytics summary for you.";
      const query = text.toLowerCase();

      if (query.includes('performance')) {
        aiText = "📈 Overall placement rate stands at 82%, with Computer Science leading at 92%. Average corporate package registered is 14.8 LPA.";
      } else if (query.includes('risk')) {
        aiText = "⚠️ Risk Warning: Found 18 unplaced students in the IT branch with CGPA > 8.0 who have applied to fewer than 2 jobs. Suggest sending reminders.";
      } else if (query.includes('report')) {
        aiText = "📜 Placement Report Generated: Total candidates placed = 5,218. Total companies active = 146. Total offers generated = 6,800. Report exported to excel.";
      } else if (query.includes('recommend')) {
        aiText = "💡 Recommendations: Top CSE candidate Ananya Rao (Coding Score 980) and IT candidate Vikram Malhotra (Coding Score 965) match Google requirements.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="chat-widget-floating">
      {/* Header */}
      <div className="chat-widget-header">
        <div className="chat-widget-header-title">
          <strong style={{ fontSize: '0.9rem' }}>🤖 AI Copilot</strong>
          <span style={{ fontSize: '0.65rem', color: '#bfdbfe' }}>Active Now &bull; Online</span>
        </div>
        <button 
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '1.2rem', cursor: 'pointer' }}
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="chat-widget-body">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      {/* Suggested prompts */}
      <div className="chat-suggested-prompts">
        {suggestedPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="chat-suggested-pill"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Form Input */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
        className="chat-form"
      >
        <input 
          type="text" 
          placeholder="Ask AI anything..." 
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
