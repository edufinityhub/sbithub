import { createContext, useContext, useState, useEffect } from 'react';
import studentsData from '../data/students.json';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('sbit_auth_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setCurrentUser(parsed);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('sbit_auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (hallTicketNumber, password) => {
    // Validation: Hall ticket and password must be the same
    if (!hallTicketNumber || !password) {
      return { success: false, message: 'Please fill in all fields.' };
    }
    const student = studentsData.find(s => s.hallTicket === hallTicketNumber);
    if (!student) {
      return { success: false, message: 'Hall Ticket Number not found in our records.' };
    }
    if (hallTicketNumber !== password) {
      return { success: false, message: 'Invalid credentials. Password must match your Hall Ticket Number.' };
    }

    const userData = {
      ...student,
      studentId: student.hallTicket,
      course: student.branch,
      batch: '2024-2028',
      bio: 'SBIT Student',
      language: 'English',
      location: 'Khammam, India',
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem('sbit_auth_user', JSON.stringify(userData));
    setCurrentUser(userData);
    setIsAuthenticated(true);
    return { success: true, message: 'Login successful!', userData };
  };

  const logout = () => {
    localStorage.removeItem('sbit_auth_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentUser, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
