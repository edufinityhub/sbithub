import React, { useState } from 'react';

const INITIAL_ASSIGNMENTS = [
  {
    id: "ds-ws2",
    subject: "Data Structures",
    code: "CS302PC",
    title: "Worksheet 2: BST and AVL Tree Rotations",
    deadline: "2026-07-05",
    status: "In Progress",
    description: "Write C program to implement AVL tree insertions and perform Single (LL, RR) and Double (LR, RL) rotations to balance the tree.",
    questions: [
      "1. Define AVL Tree and write the balance factor equation.",
      "2. Explain LL and LR rotations with a step-by-step example diagram.",
      "3. Implement the balancing insertion function in C."
    ]
  },
  {
    id: "dm-ws2",
    subject: "Discrete Mathematics",
    code: "CS301PC",
    title: "Worksheet 2: Recurrence Relations & Generating Functions",
    deadline: "2026-07-10",
    status: "Pending",
    description: "Solve linear homogeneous recurrence relations and find the closed form of generating functions.",
    questions: [
      "1. Solve the recurrence relation: a_n = 5a_{n-1} - 6a_{n-2} with a_0 = 1, a_1 = 4.",
      "2. Find the generating function for the sequence: 1, 3, 9, 27, 81, ..."
    ]
  },
  {
    id: "c-ws1",
    subject: "Programming in C",
    code: "CS101PC",
    title: "Worksheet 1: Array Operations & String Manipulations",
    deadline: "2026-07-15",
    status: "Pending",
    description: "Perform 1D/2D array operations and string handling without using library functions.",
    questions: [
      "1. Write a function to reverse a string without using strrev().",
      "2. Implement matrix multiplication for any two given 2D arrays."
    ]
  }
];

export default function Assignments() {
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [selected, setSelected] = useState(null);
  const [submissionText, setSubmissionText] = useState('');

  const handleSubmit = (id) => {
    setAssignments(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'Submitted' };
      }
      return item;
    }));
    if (selected && selected.id === id) {
      setSelected(prev => ({ ...prev, status: 'Submitted' }));
    }
    setSubmissionText('');
    alert('Assignment successfully submitted!');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'start' }}>
      <div className="glass-card">
        <h1>Assignments & Worksheets</h1>
        <p>Manage your pending coursework and submit worksheets directly to faculty.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
          {assignments.map(item => (
            <div 
              key={item.id} 
              onClick={() => setSelected(item)}
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: selected?.id === item.id ? 'var(--accent-color)' : 'var(--bg-color)',
                color: selected?.id === item.id ? 'white' : 'var(--text-primary)',
                cursor: 'pointer',
                border: '1px solid var(--surface-border)',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{item.code}</span>
                <span style={{
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  backgroundColor: item.status === 'Submitted' ? 'var(--success-color)' : item.status === 'In Progress' ? '#f59e0b' : '#ef4444',
                  color: 'white'
                }}>{item.status}</span>
              </div>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.9 }}>Deadline: {item.deadline}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        {selected ? (
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>{selected.title}</h2>
            <div>
              <strong>Subject:</strong> {selected.subject} ({selected.code})
            </div>
            <div>
              <strong>Instructions:</strong>
              <p style={{ marginTop: '4px' }}>{selected.description}</p>
            </div>

            <div>
              <strong>Worksheet Questions:</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                {selected.questions.map((q, idx) => (
                  <div key={idx} style={{ padding: '10px', background: 'var(--bg-color)', borderRadius: '8px', fontSize: '0.9rem' }}>
                    {q}
                  </div>
                ))}
              </div>
            </div>

            {selected.status !== 'Submitted' ? (
              <div className="form-group" style={{ marginTop: '12px' }}>
                <label className="form-label">Submit Answers / File Upload Link</label>
                <textarea
                  className="form-input"
                  rows="4"
                  placeholder="Paste your code repo link, drive path, or write answer text here..."
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                />
                <button 
                  className="btn btn-primary" 
                  style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}
                  onClick={() => handleSubmit(selected.id)}
                  disabled={!submissionText.trim()}
                >
                  Submit Worksheet
                </button>
              </div>
            ) : (
              <div style={{
                padding: '16px',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid var(--success-color)',
                borderRadius: '12px',
                color: 'var(--success-color)',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                ✓ Worksheet Submitted Successfully
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <p style={{ margin: 0 }}>Select an assignment to view questions and submit your answers.</p>
          </div>
        )}
      </div>
    </div>
  );
}
