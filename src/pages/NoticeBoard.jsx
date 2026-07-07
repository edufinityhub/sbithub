import React, { useState } from 'react';

const NOTICES = [
  {
    id: 1,
    title: "End Semester Exams Hall Ticket Download",
    date: "2026-06-28",
    category: "Exams",
    content: "All B.Tech II Year I Sem students are requested to download their hall tickets from the student portal. Ensure all fee dues are cleared before downloading.",
    important: true
  },
  {
    id: 2,
    title: "Campus Recruitment Drive - TCS & Infosys",
    date: "2026-06-25",
    category: "Placement",
    content: "Placement cell is organizing a campus recruitment drive for 2026 passing out batch. Registration is open on the portal until 30th June.",
    important: false
  },
  {
    id: 3,
    title: "Workshop on GenAI & LLM Fine-Tuning",
    date: "2026-06-20",
    category: "Academics",
    content: "Department of CSE is conducting a 3-day hands-on workshop on Generative AI and Large Language Model Fine-Tuning starting July 1st. Limited seats available.",
    important: true
  },
  {
    id: 4,
    title: "Declaration of Holiday - Bonalu Festival",
    date: "2026-06-18",
    category: "General",
    content: "In view of Bonalu festival, the college will remain closed on Monday, 6th July 2026. Academic schedules will resume from Tuesday.",
    important: false
  }
];

export default function NoticeBoard() {
  const [filter, setFilter] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const categories = ['All', 'Exams', 'Placement', 'Academics', 'General'];

  const filteredNotices = filter === 'All' 
    ? NOTICES 
    : NOTICES.filter(notice => notice.category === filter);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', alignItems: 'start' }}>
      <div className="glass-card">
        <h1>College Notice Board</h1>
        <p>Stay updated with official college announcements, circulars, and academic events.</p>

        {/* Filter categories */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '20px 0' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="btn"
              style={{
                background: filter === cat ? 'var(--accent-color)' : 'var(--surface-color)',
                color: filter === cat ? 'white' : 'var(--text-primary)',
                border: '1px solid var(--surface-border)',
                padding: '8px 16px',
                fontSize: '0.85rem'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notices list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredNotices.map(notice => (
            <div
              key={notice.id}
              onClick={() => setSelectedNotice(notice)}
              style={{
                padding: '16px',
                background: 'var(--bg-color)',
                borderRadius: '12px',
                borderLeft: notice.important ? '4px solid var(--danger-color)' : '4px solid var(--accent-color)',
                cursor: 'pointer',
                border: '1px solid var(--surface-border)',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{notice.category.toUpperCase()}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{notice.date}</span>
              </div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem' }}>
                {notice.title}
                {notice.important && (
                  <span style={{
                    marginLeft: '8px',
                    fontSize: '0.7rem',
                    background: 'var(--danger-color)',
                    color: 'white',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    verticalAlign: 'middle'
                  }}>URGENT</span>
                )}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {notice.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        {selectedNotice ? (
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                {selectedNotice.category.toUpperCase()}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{selectedNotice.date}</span>
            </div>
            <h2>{selectedNotice.title}</h2>
            <div style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '12px' }}>
              <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.6' }}>{selectedNotice.content}</p>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Issued by: College Administration & Academic Office
            </div>
          </div>
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <p style={{ margin: 0 }}>Select a notice from the feed to view full announcement details.</p>
          </div>
        )}
      </div>
    </div>
  );
}
