import React, { useState, useEffect, useRef } from 'react';

const BOT_REPLIES = {
  greetings: ["Hello! I am your Academic Assistant. How can I help you today?", "Hi there! Feel free to ask me anything about your JNTU syllabus, exams, fees, or achievements."],
  exams: ["Your B.Tech II Year I Sem Regular End Examinations are scheduled to start from 20th July 2026. Make sure to download your Hall Ticket from the portal!", "You can download your hall ticket in the 'Hall Tickets' tab. Please clear any outstanding dues before doing so."],
  syllabus: ["JNTUH R22 and R25 regulations are available in the 'Syllabus' tab. Popular subjects this semester include Data Structures and Discrete Mathematics.", "Worksheets for subjects are mapped under the respective syllabus pages. Try selecting a subject to see them."],
  fees: ["Your Hostel Fee due is ₹15,000 and your Exam Fee due is ₹2,500. Tuition fees are completely cleared. You can make payments via the 'Fees' tab.", "To pay outstanding dues, head over to the Fee Dashboard and click 'Pay Online'."],
  notices: ["The latest notice is regarding the declaration of holidays for Bonalu Festival on 6th July 2026. Check the Notice Board for more details."],
  unknown: ["I'm sorry, I didn't quite catch that. Could you ask specifically about 'exams', 'syllabus', 'fees', or 'notices'?", "I am trained to help you with syllabus regulations, exam timetables, fee payments, and notifications. Could you try rephrasing?"]
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: BOT_REPLIES.greetings[0], time: new Date().toLocaleTimeString() }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const getBotResponse = (text) => {
    const lowercase = text.toLowerCase();
    if (lowercase.includes('hello') || lowercase.includes('hi') || lowercase.includes('hey')) {
      return BOT_REPLIES.greetings[Math.floor(Math.random() * BOT_REPLIES.greetings.length)];
    } else if (lowercase.includes('exam') || lowercase.includes('hall ticket') || lowercase.includes('schedule')) {
      return BOT_REPLIES.exams[Math.floor(Math.random() * BOT_REPLIES.exams.length)];
    } else if (lowercase.includes('syllabus') || lowercase.includes('subject') || lowercase.includes('worksheet')) {
      return BOT_REPLIES.syllabus[Math.floor(Math.random() * BOT_REPLIES.syllabus.length)];
    } else if (lowercase.includes('fee') || lowercase.includes('due') || lowercase.includes('pay') || lowercase.includes('payment')) {
      return BOT_REPLIES.fees[Math.floor(Math.random() * BOT_REPLIES.fees.length)];
    } else if (lowercase.includes('notice') || lowercase.includes('holiday') || lowercase.includes('circular')) {
      return BOT_REPLIES.notices[0];
    }
    return BOT_REPLIES.unknown[Math.floor(Math.random() * BOT_REPLIES.unknown.length)];
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate typing delay
    setTimeout(() => {
      const response = getBotResponse(userMessage.text);
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: response,
        time: new Date().toLocaleTimeString()
      }]);
    }, 800);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: '70vh' }}>
      <div style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px', marginBottom: '16px' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>AI Support Bot</h1>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>Simulated realistic college assistance assistant.</p>
      </div>

      {/* Messages Window */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '8px' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80%',
            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
          }}>
            <div style={{
              background: msg.sender === 'user' ? 'var(--accent-color)' : 'var(--bg-color)',
              color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
              padding: '12px 16px',
              borderRadius: '16px',
              borderTopRightRadius: msg.sender === 'user' ? '4px' : '16px',
              borderTopLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
              border: '1px solid var(--surface-border)',
              fontSize: '0.95rem',
              lineHeight: 1.4
            }}>
              {msg.text}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{msg.time}</span>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Ask me about exams, syllabus, fees, notices..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
