import React, { useState } from 'react';

const SYLLABUS_DATA = {
  R22: {
    semester: "B.Tech II Year I Semester",
    subjects: [
      {
        code: "CS301PC",
        name: "Discrete Mathematics",
        credits: 3,
        units: [
          { title: "Unit I: Mathematical Logic", topics: "Propositional Logic, First Order Logic, Proofs, Mathematical Induction." },
          { title: "Unit II: Relations and Functions", topics: "Properties of Binary Relations, Equivalence Relations, Partial Ordering Relations, Functions, Pigeonhole Principle." },
          { title: "Unit III: Algebraic Structures", topics: "Algebraic Systems, Semi Groups, Monoids, Groups, Subgroups, Homomorphism, Isomorphism." },
          { title: "Unit IV: Combinatorics", topics: "Basic Counting, Permutations, Combinations, Binomial Coefficients, Recurrence Relations." },
          { title: "Unit V: Graph Theory", topics: "Basic Concepts, Representation of Graphs, Isomorphism, Paths, Circuits, Trees, Spanning Trees." }
        ],
        worksheets: [
          { id: "dm-ws1", name: "Worksheet 1: Truth Tables & Logical Equivalence", status: "Completed" },
          { id: "dm-ws2", name: "Worksheet 2: Recurrence Relations & Generating Functions", status: "Pending" }
        ]
      },
      {
        code: "CS302PC",
        name: "Data Structures",
        credits: 4,
        units: [
          { title: "Unit I: Introduction to Data Structures", topics: "Abstract Data Types, Linear vs Non-Linear, Arrays, Linked Lists (Singly, Doubly, Circular)." },
          { title: "Unit II: Stacks and Queues", topics: "Stack ADT, Representation & Applications, Queue ADT, Circular Queue, Deque, Priority Queue." },
          { title: "Unit III: Searching and Sorting", topics: "Linear Search, Binary Search, Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, Merge Sort, Heap Sort." },
          { title: "Unit IV: Trees", topics: "Binary Trees, Traversals, Binary Search Trees, AVL Trees, B-Trees, B+ Trees." },
          { title: "Unit V: Graphs", topics: "Graph Representation, BFS, DFS, Minimum Spanning Trees (Kruskal, Prim), Shortest Path Algorithms." }
        ],
        worksheets: [
          { id: "ds-ws1", name: "Worksheet 1: Linked List Implementations", status: "Submitted" },
          { id: "ds-ws2", name: "Worksheet 2: BST and AVL Tree Rotations", status: "In Progress" }
        ]
      },
      {
        code: "CS303PC",
        name: "Computer Organization and Architecture",
        credits: 3,
        units: [
          { title: "Unit I: Digital Logic", topics: "Boolean Algebra, Logic Gates, Combinational Circuits." },
          { title: "Unit II: Basic Computer Organization", topics: "Instruction Codes, Computer Registers, Timing and Control." }
        ],
        worksheets: [
          { id: "coa-ws1", name: "Worksheet 1: Logic Gates", status: "Completed" },
          { id: "coa-ws2", name: "Worksheet 2: ALU Design", status: "Pending" }
        ]
      },
      {
        code: "CS304PC",
        name: "Object Oriented Programming through Java",
        credits: 3,
        units: [
          { title: "Unit I: OOP Concepts", topics: "Classes, Objects, Inheritance, Polymorphism." },
          { title: "Unit II: Java Basics", topics: "Data Types, Operators, Control Statements, Arrays." }
        ],
        worksheets: [
          { id: "java-ws1", name: "Worksheet 1: Classes and Objects", status: "Completed" },
          { id: "java-ws2", name: "Worksheet 2: Inheritance", status: "Pending" }
        ]
      },
      {
        code: "CS305PC",
        name: "Software Engineering",
        credits: 3,
        units: [
          { title: "Unit I: Introduction", topics: "Software Process Models, Agile Development." },
          { title: "Unit II: Requirements Engineering", topics: "Functional and Non-Functional Requirements, SRS." }
        ],
        worksheets: [
          { id: "se-ws1", name: "Worksheet 1: Process Models", status: "Submitted" },
          { id: "se-ws2", name: "Worksheet 2: SRS Document", status: "Pending" }
        ]
      }
    ]
  },
  R25: {
    semester: "B.Tech I Year I Semester",
    subjects: [
      {
        code: "CS101PC",
        name: "Programming for Problem Solving using C",
        credits: 3,
        units: [
          { title: "Unit I: Introduction to Programming", topics: "Introduction to Components of a Computer System, Idea of Algorithm, Flowcharts, Writing and Executing C programs." },
          { title: "Unit II: Arrays & Strings", topics: "One-dimensional and Multi-dimensional Arrays, Character Arrays, String handling functions." },
          { title: "Unit III: Pointers & Functions", topics: "Pointer variables, Pointer Arithmetic, Passing parameters to functions, Recursion." },
          { title: "Unit IV: Structures, Unions & Pointers", topics: "Nested structures, Array of structures, Pointer to structure, Self-referential structures, Unions." },
          { title: "Unit V: File Handling in C", topics: "Files, Streams, File operations (fopen, fclose, fread, fwrite), Command line arguments." }
        ],
        worksheets: [
          { id: "c-ws1", name: "Worksheet 1: Array Operations & String Manipulations", status: "Pending" }
        ]
      },
      {
        code: "MA101BS",
        name: "Matrices and Calculus",
        credits: 4,
        units: [
          { title: "Unit I: Matrices", topics: "Rank of a Matrix, Echelon form, Normal form, System of Linear Equations, Eigenvalues & Eigenvectors." },
          { title: "Unit II: Eigenvalues and Eigenvectors", topics: "Diagonalization, Quadratic forms, Orthogonal reduction to canonical form." },
          { title: "Unit III: Calculus", topics: "Mean Value Theorems, Taylor series, Maclaurin series, Evaluation of Indeterminate forms." },
          { title: "Unit IV: Multivariable Calculus", topics: "Partial derivatives, Total derivative, Jacobian, Taylor series for two variables, Maxima & Minima." },
          { title: "Unit V: Multiple Integrals", topics: "Double integrals, Change of variables, Triple integrals, Applications to Area and Volume." }
        ],
        worksheets: [
          { id: "math-ws1", name: "Worksheet 1: Eigenvalues and Diagonalization", status: "Completed" }
        ]
      }
    ]
  }
};

export default function Syllabus() {
  const [regulation, setRegulation] = useState('R22');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const activeData = SYLLABUS_DATA[regulation];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h1 style={{ margin: 0 }}>Syllabus & Worksheets</h1>
            <p style={{ margin: '4px 0 0 0' }}>JNTUH Academic Regulations Curriculum</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className={`btn ${regulation === 'R22' ? 'btn-primary' : ''}`} 
              onClick={() => { setRegulation('R22'); setSelectedSubject(null); }}
              style={{ background: regulation !== 'R22' ? 'var(--surface-color)' : '', color: regulation !== 'R22' ? 'var(--text-primary)' : '' }}
            >
              JNTU R22
            </button>
            <button 
              className={`btn ${regulation === 'R25' ? 'btn-primary' : ''}`} 
              onClick={() => { setRegulation('R25'); setSelectedSubject(null); }}
              style={{ background: regulation !== 'R25' ? 'var(--surface-color)' : '', color: regulation !== 'R25' ? 'var(--text-primary)' : '' }}
            >
              JNTU R25 (New)
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px', alignItems: 'start' }}>
        {/* Subjects List */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2>{activeData.semester}</h2>
          {activeData.subjects.map((sub) => (
            <div 
              key={sub.code} 
              onClick={() => setSelectedSubject(sub)}
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: selectedSubject?.code === sub.code ? 'var(--accent-color)' : 'var(--bg-color)',
                color: selectedSubject?.code === sub.code ? 'white' : 'var(--text-primary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: '1px solid var(--surface-border)'
              }}
            >
              <div style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: '4px' }}>{sub.code}</div>
              <div style={{ fontWeight: '600' }}>{sub.name}</div>
              <div style={{ fontSize: '0.85rem', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <span>Credits: {sub.credits}</span>
                <span>{sub.units.length} Units</span>
              </div>
            </div>
          ))}
        </div>

        {/* Syllabus / Worksheets Detail */}
        <div>
          {selectedSubject ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card">
                <h2>{selectedSubject.name} ({selectedSubject.code})</h2>
                <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
                  {selectedSubject.units.map((unit, uIdx) => (
                    <div key={uIdx} style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
                      <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem' }}>{unit.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.95rem' }}>{unit.topics}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <h2>Associated Worksheets</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                  {selectedSubject.worksheets.map(ws => (
                    <div key={ws.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--bg-color)', borderRadius: '12px' }}>
                      <span style={{ fontWeight: '500' }}>{ws.name}</span>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: ws.status === 'Completed' ? 'var(--success-color)' : ws.status === 'Submitted' ? '#3b82f6' : ws.status === 'In Progress' ? '#f59e0b' : '#6b7280'
                      }}>{ws.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>Select a subject from the left panel to view JNTU syllabus and worksheets.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
