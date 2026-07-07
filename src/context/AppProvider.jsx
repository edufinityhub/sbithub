import { useState, useEffect } from 'react';
import { AppContext } from './AppContext.jsx';

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('system'); // 'light', 'dark', 'system'
  
  const getInitialUser = () => {
    const storedUser = localStorage.getItem('sbit_auth_user');
    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
    return {
      name: 'Chethan Harsha',
      studentId: '24M61A6717',
      course: 'B.Tech Computer Science',
      branch: 'CSE',
      batch: '2024-2028',
      bio: 'Passionate computer science student.',
      language: 'English',
      location: 'Khammam, India',
      photo: '/profile.jpg'
    };
  };

  const [user, setUser] = useState(getInitialUser());

  const [fees, setFees] = useState({
    tuition: { total: 85000, paid: 85000, due: 0 },
    hostel: { total: 45000, paid: 30000, due: 15000 },
    library: { total: 5000, paid: 5000, due: 0 },
    exam: { total: 2500, paid: 0, due: 2500 }
  });

  const [busPass, setBusPass] = useState({
    isPaid: false,
    stopCategory: 'local',
    stopName: 'Gandhi Chowk',
    durationMonths: 7,
    issueDate: '2026-07-03',
    amountPaid: 0
  });

  const [transactions, setTransactions] = useState([
    { id: "TXN098234", date: "2026-06-10", type: "Hostel Fee", amount: 30000, method: "UPI", status: "Success" },
    { id: "TXN097211", date: "2026-05-15", type: "Tuition Fee", amount: 85000, method: "Net Banking", status: "Success" },
    { id: "TXN095112", date: "2026-05-02", type: "Library Fee", amount: 5000, method: "Debit Card", status: "Success" }
  ]);

  // Apply theme logic
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme, fees, setFees, transactions, setTransactions, busPass, setBusPass }}>
      {children}
    </AppContext.Provider>
  );
};
