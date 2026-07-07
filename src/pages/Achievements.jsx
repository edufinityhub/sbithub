import React from 'react';

const ACHIEVEMENTS = [
  {
    title: "Smart India Hackathon 1st Runner Up",
    category: "Competition",
    description: "Won the runner-up position in SIH 2025 for proposing an AI-based traffic management system for Hyderabad city.",
    date: "Dec 2025",
    media: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "AI & ML Collaboration with IIT Hyderabad",
    category: "Collaboration",
    description: "Collaborated with IITH Research Park on a project involving Computer Vision analysis of medical image scans.",
    date: "March 2026",
    media: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "AWS Certified Cloud Practitioner",
    category: "Certification",
    description: "Successfully cleared the AWS Certification exam validating foundational cloud knowledge and industry standards.",
    date: "Feb 2026",
    media: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Achievements() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card">
        <h1>Achievements & Collaborations</h1>
        <p>Explore certifications, corporate collaborations, hackathons, and research accomplishments.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        {ACHIEVEMENTS.map((item, idx) => (
          <div key={idx} className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img 
              src={item.media} 
              alt={item.title} 
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  background: 'var(--accent-color)',
                  color: 'white'
                }}>{item.category}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.date}</span>
              </div>
              <h3 style={{ margin: '8px 0 0 0', fontSize: '1.2rem', color: 'var(--text-primary)' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
