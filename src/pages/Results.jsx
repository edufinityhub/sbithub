import React, { useRef, useState } from 'react';
import AppContext from '../context/AppContext';
import { Printer } from 'lucide-react';

/* ── Mock Data Generator ── */
const getResultsData = (semester, type) => {
  const baseData = [
    { sno: 1,  code: "24CS401PC", name: "Discrete Mathematics",                          int: 28, ext: 34,    total: 62,  cr: 0, gr: "P",  gp: 0  },
    { sno: 2,  code: "24CS403PC", name: "Operating Systems",                              int: 26, ext: 46,   total: 72,  cr: 0, gr: "P",  gp: 0  },
    { sno: 3,  code: "24CS404PC", name: "Database Management Systems",                    int: 30, ext: 29,   total: 59,  cr: 0, gr: "P",  gp: 0  },
    { sno: 4,  code: "24CS405PC", name: "Software Engineering",                            int: 39, ext: 27,    total: 66,  cr: 0, gr: "P",  gp: 0  },
    { sno: 5,  code: "24CS406PC", name: "Operating Systems Lab",                           int: 38, ext: 58,   total: 96,  cr: 1, gr: "O",  gp: 10 },
    { sno: 6,  code: "24CS407PC", name: "Database Management Systems Lab",                int: 34, ext: 48,   total: 82,  cr: 1, gr: "A+", gp: 9  },
    { sno: 7,  code: "24CS408PC", name: "Node JS/ React JS/ Django",                      int: 38, ext: 58,   total: 96,  cr: 2, gr: "O",  gp: 10 },
    { sno: 8,  code: "24CS409PC", name: "Real-time Research Project", int: 49, ext: null, total: 49, cr: 1, gr: "O", gp: 10 },
    { sno: 9,  code: "24MC410A",  name: "Constitution of India",                           int: 99, ext: null, total: 99,  cr: 0, gr: "O",  gp: 0  },
    { sno: 10, code: "24SM402MS", name: "Business Economics & Financial Analysis",         int: 35, ext: 46,   total: 46,  cr: 0, gr: "P",  gp: 0  }
  ];

  // Modify slightly based on semester and type to show different data
  let modifier = semester.length + (type === 'Supplementary' ? 5 : 0);
  
  return baseData.map((item, idx) => {
    let int = Math.max(10, Math.min(40, item.int - 15 + modifier * 2 + idx));
    let ext = item.ext !== null ? Math.max(10, Math.min(60, item.ext - 15 + modifier * 2 + idx)) : null;
    let total = ext !== null ? int + ext : int;
    let grade = total >= 90 ? 'O' : total >= 80 ? 'A+' : total >= 70 ? 'A' : total >= 60 ? 'B+' : total >= 50 ? 'B' : total >= 40 ? 'C' : 'F';
    let points = grade === 'O' ? 10 : grade === 'A+' ? 9 : grade === 'A' ? 8 : grade === 'B+' ? 7 : grade === 'B' ? 6 : grade === 'C' ? 5 : 0;
    
    // Sometimes fail supplementary if it's too hard
    if (type === 'Supplementary' && idx === 2) {
      grade = 'F'; points = 0; total = 35;
    }

    return { ...item, int, ext, total, gr: grade, gp: points };
  });
};


/* ── UGC Grading Scale ── */
const GRADING_TABLE = [
  { range: "Greater than or equal to 90%",  grade: "O",  points: 10 },
  { range: "80% and Less than 90%",         grade: "A+", points: 9  },
  { range: "70% and Less than 80%",         grade: "A",  points: 8  },
  { range: "60% and Less than 70%",         grade: "B+", points: 7  },
  { range: "50% and Less than 60%",         grade: "B",  points: 6  },
  { range: "40% and Less than 50%",         grade: "C",  points: 5  },
  { range: "Less than 40%",                 grade: "F",  points: 0  },
  { range: "Absent",                        grade: "AB", points: 0  }
];

/* ── Shared cell style helper ── */
const cellBorder = '1px solid #999';
const cellStyle = {
  padding: '7px 10px',
  border: cellBorder,
  fontSize: '0.82rem',
  color: '#1a1a1a'
};
const cellCenter = { ...cellStyle, textAlign: 'center' };
const thStyle = {
  ...cellCenter,
  background: '#cce5ff',
  fontWeight: 'bold',
  fontSize: '0.8rem',
  padding: '8px 10px'
};

export default function Results() {
  const { user } = AppContext.useAppContext();
  const printRef = useRef(null);
  
  const [semester, setSemester] = useState('IV');
  const [examType, setExamType] = useState('Regular');

  const resultsData = getResultsData(semester, examType);
  const hasFail = resultsData.some(r => r.gr === "F" || r.gr === "AB");
  const totalCredits = resultsData.reduce((s, r) => s + r.cr, 0);
  const weightedPoints = resultsData.reduce((s, r) => s + (r.cr * r.gp), 0);
  const sgpa = totalCredits > 0 ? (weightedPoints / totalCredits).toFixed(2) : "-";

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      <div className="glass-card no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Academic Results</h1>
          <p style={{ margin: 0 }}>Provisional semester grade report in JNTUH format.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <select 
            className="form-input" 
            value={semester} 
            onChange={(e) => setSemester(e.target.value)}
            style={{ minWidth: '120px', padding: '8px' }}
          >
            {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].map(s => <option key={s} value={s}>Semester {s}</option>)}
          </select>

          <select 
            className="form-input" 
            value={examType} 
            onChange={(e) => setExamType(e.target.value)}
            style={{ minWidth: '160px', padding: '8px' }}
          >
            <option value="Regular">Regular</option>
            <option value="Supplementary">Supplementary</option>
          </select>

          <button className="btn btn-primary" onClick={handlePrint} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Printer size={18} /> Print Result
          </button>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          PRINTABLE RESULTS SHEET — Matches SBIT format exactly
          ══════════════════════════════════════════════════ */}
      <div ref={printRef} id="results-sheet" style={{
        background: '#ffffff',
        color: '#1a1a1a',
        padding: '32px 36px',
        borderRadius: '12px',
        border: '2px solid #bbb',
        fontFamily: '"Times New Roman", "Georgia", serif',
        maxWidth: '820px',
        margin: '0 auto',
        width: '100%',
        position: 'relative',
        lineHeight: 1.45
      }}>

        {/* ── Background watermark ── */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '320px',
          height: '320px',
          backgroundImage: 'url(/logo.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0.04,
          pointerEvents: 'none',
          zIndex: 0
        }} />

        {/* ═══════ COLLEGE HEADER ═══════ */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '3px solid #1565c0', paddingBottom: '14px', marginBottom: '14px', position: 'relative', zIndex: 1 }}>
          {/* SBIT Logo */}
          <img src="/logo.png" alt="SBIT Logo" style={{ width: '72px', height: '72px', objectFit: 'contain' }} />

          {/* Centre text */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <h1 style={{
              margin: 0,
              fontSize: '1.35rem',
              fontWeight: '800',
              color: '#0d47a1',
              letterSpacing: '0.5px',
              fontFamily: '"Times New Roman", serif'
            }}>
              SWARNA BHARATHI
            </h1>
            <h2 style={{
              margin: '0 0 2px 0',
              fontSize: '1.1rem',
              fontWeight: '800',
              color: '#0d47a1',
              fontFamily: '"Times New Roman", serif'
            }}>
              INSTITUTE OF SCIENCE & TECHNOLOGY (SBIT)
            </h2>
            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#1565c0', margin: '1px 0' }}>
              UGC -Autonomous
            </div>
            <div style={{ fontSize: '0.68rem', color: '#555', fontStyle: 'italic' }}>
              (Approved by AICTE, Affiliated to JNTUH, Accredited by NAAC with A+)
            </div>
            <div style={{ fontSize: '0.68rem', color: '#555' }}>
              H No. 5-7-200/12, Pakabanda Street, Khammam, TS- 507002
            </div>
          </div>

          {/* NAAC A+ Logo Image */}
          <img src="/naac.png" alt="NAAC A+" style={{ width: '80px', height: '80px', objectFit: 'contain', flexShrink: 0 }} />
        </div>

        {/* ═══════ TITLE LINE ═══════ */}
        <div style={{
          textAlign: 'center',
          marginBottom: '18px',
          position: 'relative',
          zIndex: 1
        }}>
          <h3 style={{
            margin: 0,
            fontSize: '0.88rem',
            fontWeight: 'bold',
            color: '#b71c1c',
            textTransform: 'uppercase',
            lineHeight: 1.5
          }}>
            PROVISIONAL RESULTS OF :- B.TECH SEMESTER {semester} (SB24 REGULATION) {examType.toUpperCase()}<br />
            EXAMINATIONS APRIL/MAY-2026
          </h3>
        </div>

        {/* ═══════ STUDENT PARTICULARS ═══════ */}
        <div style={{
          fontSize: '0.84rem',
          marginBottom: '20px',
          position: 'relative',
          zIndex: 1,
          lineHeight: 1.7
        }}>
          {[
            ["Hallticket No", user.studentId || "24M61A6717"],
            ["Student Name", (user.name || "GULLA CHETHAN HARSHA").toUpperCase()],
            ["Father Name", "GULLA SRINIVAS"],
            ["Degree", "B.TECH"],
            ["Batch", user.batch || "2024-2028"],
            ["Branch", "COMPUTER SCIENCE AND ENGINEERING (CSE-DS)"],
            ["Exam", `B.TECH SEMESTER ${semester} (SB24 REGULATION) ${examType.toUpperCase()} EXAMINATIONS APRIL/MAY-2026`],
            ["Result", hasFail ? "FAIL" : "PASS"],
            ["SGPA", hasFail ? "-" : sgpa]
          ].map(([label, value], idx) => (
            <div key={idx} style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontWeight: 'bold', minWidth: '140px', flexShrink: 0 }}>{label}</span>
              <span style={{ fontWeight: 'bold', width: '16px', textAlign: 'center', flexShrink: 0 }}>:</span>
              <span style={{
                fontWeight: label === 'Result' ? 'bold' : 'normal',
                color: label === 'Result' ? (hasFail ? '#b71c1c' : '#1b5e20') : '#1a1a1a'
              }}>{value}</span>
            </div>
          ))}
        </div>

        {/* ═══════ MARKS TABLE ═══════ */}
        <div style={{ overflowX: 'auto', position: 'relative', zIndex: 1, marginBottom: '24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: cellBorder }}>
            <thead>
              <tr>
                {["S.No", "Course Code", "Course Name", "Int.", "Ext.", "Total", "Cr.", "Gr.", "GP"].map((h, i) => (
                  <th key={i} style={{
                    ...thStyle,
                    textAlign: i === 2 ? 'left' : 'center',
                    width: i === 0 ? '38px' : i === 1 ? '95px' : i === 2 ? 'auto' : i <= 5 ? '48px' : '38px'
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resultsData.map((row) => (
                <tr key={row.sno}>
                  <td style={cellCenter}>{row.sno}</td>
                  <td style={cellCenter}>{row.code}</td>
                  <td style={{ ...cellStyle, fontWeight: '500' }}>{row.name}</td>
                  <td style={cellCenter}>{row.int}</td>
                  <td style={cellCenter}>{row.ext !== null ? row.ext : '-'}</td>
                  <td style={cellCenter}>{row.total}</td>
                  <td style={cellCenter}>{row.cr}</td>
                  <td style={{
                    ...cellCenter,
                    fontWeight: 'bold',
                    color: row.gr === 'F' ? '#b71c1c' : row.gr === 'O' ? '#1b5e20' : '#1a1a1a'
                  }}>{row.gr}</td>
                  <td style={{
                    ...cellCenter,
                    fontWeight: 'bold',
                    color: row.gp === 0 && row.gr === 'F' ? '#b71c1c' : '#1a1a1a'
                  }}>{row.gp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ═══════ SGPA FORMULA ═══════ */}
        <div style={{
          textAlign: 'center',
          marginBottom: '24px',
          padding: '16px 20px',
          border: '2px solid #ccc',
          borderRadius: '8px',
          background: '#fafafa',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '6px' }}>
            SGPA =
          </div>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Numerator */}
            <div style={{
              fontSize: '0.95rem',
              fontFamily: '"Times New Roman", serif',
              fontStyle: 'italic',
              borderBottom: '2px solid #333',
              paddingBottom: '4px',
              marginBottom: '4px'
            }}>
              Σ<sup>n</sup><sub>1</sub> C<sub>i</sub> × (GP)<sub>i</sub>
            </div>
            {/* Denominator */}
            <div style={{
              fontSize: '0.95rem',
              fontFamily: '"Times New Roman", serif',
              fontStyle: 'italic'
            }}>
              Σ<sup>n</sup><sub>1</sub> C<sub>i</sub>
            </div>
          </div>
        </div>

        {/* ═══════ UGC GRADING TABLE ═══════ */}
        <div style={{ overflowX: 'auto', position: 'relative', zIndex: 1, marginBottom: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: cellBorder }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, background: '#ffecb3', color: '#5d4037' }}>
                  % of marks secured in a Subject/Course (Class intervals)
                </th>
                <th style={{ ...thStyle, background: '#ffecb3', color: '#5d4037' }}>
                  Letter Grade (UGC Guide Lines)
                </th>
                <th style={{ ...thStyle, background: '#ffecb3', color: '#5d4037' }}>
                  Grade Points (G)
                </th>
              </tr>
            </thead>
            <tbody>
              {GRADING_TABLE.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ ...cellCenter, fontSize: '0.78rem' }}>{row.range}</td>
                  <td style={{ ...cellCenter, fontWeight: 'bold', fontSize: '0.82rem' }}>{row.grade}</td>
                  <td style={{ ...cellCenter, fontWeight: 'bold', fontSize: '0.82rem' }}>{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ═══════ FOOTER NOTE ═══════ */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          fontSize: '0.85rem',
          color: '#b71c1c',
          fontWeight: 'bold',
          marginBottom: '30px'
        }}>
          <span style={{ fontWeight: '800' }}>Note:</span> GPA is calculated based on the above result.
        </div>

        {/* ═══════ VERIFICATION FOOTER ═══════ */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          position: 'relative',
          zIndex: 1,
          marginTop: '30px'
        }}>
          {/* Verified Stamp */}
          <div style={{
            border: '3px double #1b5e20',
            color: '#1b5e20',
            padding: '8px 16px',
            borderRadius: '8px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            textAlign: 'center',
            transform: 'rotate(-6deg)',
            fontSize: '0.72rem',
            letterSpacing: '0.5px',
            background: 'rgba(27, 94, 32, 0.04)',
            lineHeight: 1.3
          }}>
            SBIT CONTROLLER OF<br />
            EXAMINATIONS<br />
            ★ VERIFIED ★<br />
            <span style={{ fontSize: '0.62rem' }}>APR/MAY 2026</span>
          </div>

          {/* Date & Place */}
          <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#555' }}>
            <div>Khammam, Telangana</div>
            <div style={{ fontWeight: '600' }}>Date of Issue: July 2026</div>
          </div>

          {/* Authorized Signature */}
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontFamily: '"Georgia", serif',
              fontSize: '1.1rem',
              fontStyle: 'italic',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '2px'
            }}>
              Dr. K. Ramesh Babu
            </div>
            <div style={{
              borderTop: '1.5px solid #333',
              fontSize: '0.72rem',
              fontWeight: 'bold',
              color: '#555',
              paddingTop: '4px'
            }}>
              Controller of Examinations
            </div>
            <div style={{ fontSize: '0.65rem', color: '#777' }}>
              SBIT (Autonomous) Khammam
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
