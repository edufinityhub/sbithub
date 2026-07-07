import React from 'react';

const AMENITIES = [
  {
    title: "Central Library",
    description: "Houses over 100,000 volumes of books, subscriptions to leading digital libraries (IEEE, ACM), and study zones.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Advanced AI Lab",
    description: "State-of-the-art computational infrastructure for Deep Learning, high-performance GPU systems, and research.",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Indoor Sports Complex",
    description: "Fully equipped arena with badminton courts, table tennis, gymnastics area, and dynamic fitness center.",
    image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Campus() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card">
        <h1>Campus Facilities & Infrastructure</h1>
        <p>Explore the state-of-the-art facilities, laboratories, and dynamic environment at Swarna bharathi Engineering Of Science & Technology.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {AMENITIES.map((item, idx) => (
          <div key={idx} className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
