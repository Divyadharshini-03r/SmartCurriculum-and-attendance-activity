import React, { createContext, useContext, useState, ReactNode } from 'react';
import { students as initialStudents, Student, SubjectData } from '@/data/mockData';

interface Notification {
  id: string;
  studentName: string;
  registerNumber: string;
  parentPhone: string;
  date: string;
  message: string;
  read: boolean;
}

export interface Suggestion {
  id: string;
  studentId: string;
  studentName: string;
  message: string;
  date: string;
  from: string;
}

interface AppContextType {
  students: Student[];
  markAttendance: (studentId: string, status: 'present' | 'absent') => void;
  updateStudentMarks: (studentId: string, subjectIndex: number, marks: Partial<SubjectData>) => void;
  notifications: Notification[];
  addNotification: (n: Omit<Notification, 'id' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  suggestions: Suggestion[];
  addSuggestion: (s: Omit<Suggestion, 'id' | 'date'>) => void;
  currentUser: { type: 'student' | 'parent' | 'faculty'; id?: string } | null;
  setCurrentUser: (user: { type: 'student' | 'parent' | 'faculty'; id?: string } | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [studentsState, setStudents] = useState<Student[]>(initialStudents);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [currentUser, setCurrentUser] = useState<AppContextType['currentUser']>(null);

  const markAttendance = (studentId: string, status: 'present' | 'absent') => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const updated = { ...s, todayAttendance: status };
          if (status === 'absent') {
            const notif: Notification = {
              id: Date.now().toString(),
              studentName: s.name,
              registerNumber: s.registerNumber,
              parentPhone: s.parentPhone,
              date: new Date().toISOString().split('T')[0],
              message: `Your child ${s.name} (${s.registerNumber}) was marked absent today.`,
              read: false,
            };
            setNotifications(prev => [notif, ...prev]);
          }
          return updated;
        }
        return s;
      })
    );
  };

  const updateStudentMarks = (studentId: string, subjectIndex: number, marks: Partial<SubjectData>) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const newSubjects = [...s.subjects];
          newSubjects[subjectIndex] = { ...newSubjects[subjectIndex], ...marks };
          return { ...s, subjects: newSubjects };
        }
        return s;
      })
    );
  };

  const addNotification = (n: Omit<Notification, 'id' | 'read'>) => {
    setNotifications(prev => [{ ...n, id: Date.now().toString(), read: false }, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addSuggestion = (s: Omit<Suggestion, 'id' | 'date'>) => {
    setSuggestions(prev => [{ ...s, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] }, ...prev]);
  };

  return (
    <AppContext.Provider value={{ students: studentsState, markAttendance, updateStudentMarks, notifications, addNotification, markNotificationRead, suggestions, addSuggestion, currentUser, setCurrentUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
