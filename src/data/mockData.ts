export interface Student {
  id: string;
  name: string;
  registerNumber: string;
  password: string;
  parentName: string;
  parentPhone: string;
  parentPassword: string;
  department: string;
  semester: number;
  attendancePercentage: number;
  attendanceHistory: { date: string; status: 'present' | 'absent' }[];
  subjects: SubjectData[];
  engagementScore: number;
  learningSpeed: 'Fast' | 'Moderate' | 'Needs Support';
  learningStyle: 'Visual' | 'Audio' | 'Practical';
  todayAttendance?: 'present' | 'absent' | null;
}

export interface SubjectData {
  name: string;
  internal1: number;
  internal2: number;
  internal3: number;
  semesterGrade: string;
  gradePoint: number;
  strength: boolean;
}

export interface Exam {
  name: string;
  date: string;
  subject: string;
}

const generateAttendanceHistory = (percentage: number) => {
  const history: { date: string; status: 'present' | 'absent' }[] = [];
  const days = 30;
  const presentDays = Math.round((percentage / 100) * days);
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (days - i));
    history.push({
      date: date.toISOString().split('T')[0],
      status: i < presentDays ? 'present' : 'absent',
    });
  }
  // shuffle
  for (let i = history.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tempStatus = history[i].status;
    history[i].status = history[j].status;
    history[j].status = tempStatus;
  }
  return history;
};

export const students: Student[] = [
  {
    id: '1', name: 'Arun Kumar', registerNumber: 'CSE2024001', password: 'arun123',
    parentName: 'Ravi Kumar', parentPhone: '+91 9876543210', parentPassword: 'parent001',
    department: 'Computer Science', semester: 4, attendancePercentage: 92,
    attendanceHistory: generateAttendanceHistory(92), engagementScore: 88,
    learningSpeed: 'Fast', learningStyle: 'Visual', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 45, internal2: 42, internal3: 48, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Database Systems', internal1: 40, internal2: 38, internal3: 44, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Operating Systems', internal1: 35, internal2: 30, internal3: 38, semesterGrade: 'B+', gradePoint: 8.0, strength: false },
      { name: 'Mathematics III', internal1: 28, internal2: 32, internal3: 30, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Computer Networks', internal1: 42, internal2: 44, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
    ],
  },
  {
    id: '2', name: 'Priya Sharma', registerNumber: 'CSE2024002', password: 'priya123',
    parentName: 'Suresh Sharma', parentPhone: '+91 9876543211', parentPassword: 'parent002',
    department: 'Computer Science', semester: 4, attendancePercentage: 65,
    attendanceHistory: generateAttendanceHistory(65), engagementScore: 72,
    learningSpeed: 'Moderate', learningStyle: 'Audio', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 48, internal2: 46, internal3: 50, semesterGrade: 'O', gradePoint: 10, strength: true },
      { name: 'Database Systems', internal1: 44, internal2: 42, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Operating Systems', internal1: 40, internal2: 38, internal3: 42, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Mathematics III', internal1: 25, internal2: 28, internal3: 22, semesterGrade: 'C', gradePoint: 5.5, strength: false },
      { name: 'Computer Networks', internal1: 38, internal2: 36, internal3: 40, semesterGrade: 'A', gradePoint: 8.5, strength: false },
    ],
  },
  {
    id: '3', name: 'Vikram Singh', registerNumber: 'CSE2024003', password: 'vikram123',
    parentName: 'Harpreet Singh', parentPhone: '+91 9876543212', parentPassword: 'parent003',
    department: 'Computer Science', semester: 4, attendancePercentage: 45,
    attendanceHistory: generateAttendanceHistory(45), engagementScore: 40,
    learningSpeed: 'Needs Support', learningStyle: 'Practical', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 20, internal2: 22, internal3: 18, semesterGrade: 'D', gradePoint: 4.0, strength: false },
      { name: 'Database Systems', internal1: 25, internal2: 28, internal3: 24, semesterGrade: 'C', gradePoint: 5.5, strength: false },
      { name: 'Operating Systems', internal1: 30, internal2: 28, internal3: 32, semesterGrade: 'B', gradePoint: 7.0, strength: true },
      { name: 'Mathematics III', internal1: 15, internal2: 18, internal3: 12, semesterGrade: 'F', gradePoint: 2.0, strength: false },
      { name: 'Computer Networks', internal1: 22, internal2: 20, internal3: 24, semesterGrade: 'C', gradePoint: 5.0, strength: false },
    ],
  },
  {
    id: '4', name: 'Sneha Patel', registerNumber: 'CSE2024004', password: 'sneha123',
    parentName: 'Mahesh Patel', parentPhone: '+91 9876543213', parentPassword: 'parent004',
    department: 'Computer Science', semester: 4, attendancePercentage: 88,
    attendanceHistory: generateAttendanceHistory(88), engagementScore: 85,
    learningSpeed: 'Fast', learningStyle: 'Visual', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 42, internal2: 44, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Database Systems', internal1: 38, internal2: 40, internal3: 42, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Operating Systems', internal1: 36, internal2: 34, internal3: 38, semesterGrade: 'B+', gradePoint: 8.0, strength: false },
      { name: 'Mathematics III', internal1: 44, internal2: 46, internal3: 48, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Computer Networks', internal1: 40, internal2: 42, internal3: 44, semesterGrade: 'A', gradePoint: 9.0, strength: true },
    ],
  },
  {
    id: '5', name: 'Rahul Verma', registerNumber: 'CSE2024005', password: 'rahul123',
    parentName: 'Deepak Verma', parentPhone: '+91 9876543214', parentPassword: 'parent005',
    department: 'Computer Science', semester: 4, attendancePercentage: 55,
    attendanceHistory: generateAttendanceHistory(55), engagementScore: 78,
    learningSpeed: 'Fast', learningStyle: 'Practical', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 46, internal2: 48, internal3: 44, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Database Systems', internal1: 42, internal2: 40, internal3: 44, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Operating Systems', internal1: 44, internal2: 46, internal3: 42, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Mathematics III', internal1: 38, internal2: 40, internal3: 36, semesterGrade: 'A', gradePoint: 8.5, strength: true },
      { name: 'Computer Networks', internal1: 40, internal2: 42, internal3: 38, semesterGrade: 'A', gradePoint: 9.0, strength: true },
    ],
  },
  {
    id: '6', name: 'Divya R', registerNumber: 'CSE2024006', password: 'divya123',
    parentName: 'Ramesh R', parentPhone: '+91 9876543215', parentPassword: 'parent006',
    department: 'Computer Science', semester: 4, attendancePercentage: 80,
    attendanceHistory: generateAttendanceHistory(80), engagementScore: 82,
    learningSpeed: 'Moderate', learningStyle: 'Visual', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 40, internal2: 42, internal3: 38, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Database Systems', internal1: 36, internal2: 34, internal3: 38, semesterGrade: 'B+', gradePoint: 8.0, strength: false },
      { name: 'Operating Systems', internal1: 42, internal2: 40, internal3: 44, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Mathematics III', internal1: 30, internal2: 32, internal3: 28, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Computer Networks', internal1: 38, internal2: 40, internal3: 36, semesterGrade: 'A', gradePoint: 8.5, strength: true },
    ],
  },
  {
    id: '7', name: 'Akalya S', registerNumber: 'CSE2024007', password: 'akalya123',
    parentName: 'Selvam S', parentPhone: '+91 9876543216', parentPassword: 'parent007',
    department: 'Computer Science', semester: 4, attendancePercentage: 72,
    attendanceHistory: generateAttendanceHistory(72), engagementScore: 68,
    learningSpeed: 'Moderate', learningStyle: 'Audio', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 32, internal2: 30, internal3: 34, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Database Systems', internal1: 44, internal2: 42, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Operating Systems', internal1: 28, internal2: 30, internal3: 26, semesterGrade: 'B', gradePoint: 6.5, strength: false },
      { name: 'Mathematics III', internal1: 36, internal2: 38, internal3: 34, semesterGrade: 'B+', gradePoint: 8.0, strength: true },
      { name: 'Computer Networks', internal1: 30, internal2: 28, internal3: 32, semesterGrade: 'B', gradePoint: 7.0, strength: false },
    ],
  },
  {
    id: '8', name: 'Harini M', registerNumber: 'CSE2024008', password: 'harini123',
    parentName: 'Murugan M', parentPhone: '+91 9876543217', parentPassword: 'parent008',
    department: 'Computer Science', semester: 4, attendancePercentage: 95,
    attendanceHistory: generateAttendanceHistory(95), engagementScore: 92,
    learningSpeed: 'Fast', learningStyle: 'Visual', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 48, internal2: 46, internal3: 50, semesterGrade: 'O', gradePoint: 10, strength: true },
      { name: 'Database Systems', internal1: 46, internal2: 44, internal3: 48, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Operating Systems', internal1: 44, internal2: 42, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Mathematics III', internal1: 42, internal2: 44, internal3: 40, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Computer Networks', internal1: 46, internal2: 48, internal3: 44, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
    ],
  },
  {
    id: '9', name: 'Deepa K', registerNumber: 'CSE2024009', password: 'deepa123',
    parentName: 'Kumar K', parentPhone: '+91 9876543218', parentPassword: 'parent009',
    department: 'Computer Science', semester: 4, attendancePercentage: 60,
    attendanceHistory: generateAttendanceHistory(60), engagementScore: 55,
    learningSpeed: 'Needs Support', learningStyle: 'Practical', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 22, internal2: 24, internal3: 20, semesterGrade: 'C', gradePoint: 5.0, strength: false },
      { name: 'Database Systems', internal1: 28, internal2: 26, internal3: 30, semesterGrade: 'B', gradePoint: 6.5, strength: false },
      { name: 'Operating Systems', internal1: 34, internal2: 32, internal3: 36, semesterGrade: 'B+', gradePoint: 7.5, strength: true },
      { name: 'Mathematics III', internal1: 18, internal2: 20, internal3: 16, semesterGrade: 'D', gradePoint: 4.0, strength: false },
      { name: 'Computer Networks', internal1: 26, internal2: 24, internal3: 28, semesterGrade: 'C', gradePoint: 5.5, strength: false },
    ],
  },
  {
    id: '10', name: 'Brindha V', registerNumber: 'CSE2024010', password: 'brindha123',
    parentName: 'Vijay V', parentPhone: '+91 9876543219', parentPassword: 'parent010',
    department: 'Computer Science', semester: 4, attendancePercentage: 85,
    attendanceHistory: generateAttendanceHistory(85), engagementScore: 80,
    learningSpeed: 'Fast', learningStyle: 'Audio', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 44, internal2: 42, internal3: 46, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Database Systems', internal1: 40, internal2: 38, internal3: 42, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Operating Systems', internal1: 38, internal2: 36, internal3: 40, semesterGrade: 'A', gradePoint: 8.5, strength: true },
      { name: 'Mathematics III', internal1: 32, internal2: 34, internal3: 30, semesterGrade: 'B+', gradePoint: 7.5, strength: false },
      { name: 'Computer Networks', internal1: 42, internal2: 44, internal3: 40, semesterGrade: 'A', gradePoint: 9.0, strength: true },
    ],
  },
  {
    id: '11', name: 'Shree P', registerNumber: 'CSE2024011', password: 'shree123',
    parentName: 'Prakash P', parentPhone: '+91 9876543220', parentPassword: 'parent011',
    department: 'Computer Science', semester: 4, attendancePercentage: 78,
    attendanceHistory: generateAttendanceHistory(78), engagementScore: 75,
    learningSpeed: 'Moderate', learningStyle: 'Practical', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 36, internal2: 34, internal3: 38, semesterGrade: 'B+', gradePoint: 8.0, strength: true },
      { name: 'Database Systems', internal1: 30, internal2: 32, internal3: 28, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Operating Systems', internal1: 40, internal2: 38, internal3: 42, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Mathematics III', internal1: 26, internal2: 28, internal3: 24, semesterGrade: 'C', gradePoint: 6.0, strength: false },
      { name: 'Computer Networks', internal1: 34, internal2: 36, internal3: 32, semesterGrade: 'B+', gradePoint: 7.5, strength: false },
    ],
  },
  {
    id: '12', name: 'Swathi N', registerNumber: 'CSE2024012', password: 'swathi123',
    parentName: 'Narayanan N', parentPhone: '+91 9876543221', parentPassword: 'parent012',
    department: 'Computer Science', semester: 4, attendancePercentage: 90,
    attendanceHistory: generateAttendanceHistory(90), engagementScore: 87,
    learningSpeed: 'Fast', learningStyle: 'Visual', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 46, internal2: 44, internal3: 48, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
      { name: 'Database Systems', internal1: 42, internal2: 44, internal3: 40, semesterGrade: 'A', gradePoint: 9.0, strength: true },
      { name: 'Operating Systems', internal1: 38, internal2: 40, internal3: 36, semesterGrade: 'A', gradePoint: 8.5, strength: true },
      { name: 'Mathematics III', internal1: 40, internal2: 42, internal3: 38, semesterGrade: 'A', gradePoint: 8.5, strength: true },
      { name: 'Computer Networks', internal1: 44, internal2: 46, internal3: 42, semesterGrade: 'A+', gradePoint: 9.5, strength: true },
    ],
  },
  {
    id: '13', name: 'Deepika T', registerNumber: 'CSE2024013', password: 'deepika123',
    parentName: 'Thangavel T', parentPhone: '+91 9876543222', parentPassword: 'parent013',
    department: 'Computer Science', semester: 4, attendancePercentage: 68,
    attendanceHistory: generateAttendanceHistory(68), engagementScore: 65,
    learningSpeed: 'Moderate', learningStyle: 'Audio', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 30, internal2: 28, internal3: 32, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Database Systems', internal1: 36, internal2: 34, internal3: 38, semesterGrade: 'B+', gradePoint: 8.0, strength: true },
      { name: 'Operating Systems', internal1: 32, internal2: 30, internal3: 34, semesterGrade: 'B', gradePoint: 7.0, strength: false },
      { name: 'Mathematics III', internal1: 24, internal2: 26, internal3: 22, semesterGrade: 'C', gradePoint: 5.5, strength: false },
      { name: 'Computer Networks', internal1: 38, internal2: 36, internal3: 40, semesterGrade: 'A', gradePoint: 8.5, strength: true },
    ],
  },
  {
    id: '14', name: 'Midhuna L', registerNumber: 'CSE2024014', password: 'midhuna123',
    parentName: 'Lakshmi L', parentPhone: '+91 9876543223', parentPassword: 'parent014',
    department: 'Computer Science', semester: 4, attendancePercentage: 50,
    attendanceHistory: generateAttendanceHistory(50), engagementScore: 45,
    learningSpeed: 'Needs Support', learningStyle: 'Practical', todayAttendance: null,
    subjects: [
      { name: 'Data Structures', internal1: 18, internal2: 20, internal3: 16, semesterGrade: 'D', gradePoint: 4.0, strength: false },
      { name: 'Database Systems', internal1: 22, internal2: 24, internal3: 20, semesterGrade: 'C', gradePoint: 5.0, strength: false },
      { name: 'Operating Systems', internal1: 26, internal2: 28, internal3: 24, semesterGrade: 'C', gradePoint: 6.0, strength: true },
      { name: 'Mathematics III', internal1: 14, internal2: 16, internal3: 12, semesterGrade: 'F', gradePoint: 2.0, strength: false },
      { name: 'Computer Networks', internal1: 20, internal2: 22, internal3: 18, semesterGrade: 'D', gradePoint: 4.5, strength: false },
    ],
  },
];

export const upcomingExams: Exam[] = [
  { name: 'Internal Assessment 3', date: '2026-03-25', subject: 'Data Structures' },
  { name: 'Semester Exam', date: '2026-04-15', subject: 'Database Systems' },
  { name: 'Semester Exam', date: '2026-04-18', subject: 'Operating Systems' },
  { name: 'Semester Exam', date: '2026-04-22', subject: 'Mathematics III' },
  { name: 'Semester Exam', date: '2026-04-25', subject: 'Computer Networks' },
];

export const dailyTasks = [
  { id: 1, task: 'Review Data Structures - Binary Trees', time: '9:00 AM', done: false },
  { id: 2, task: 'Practice SQL Queries', time: '11:00 AM', done: false },
  { id: 3, task: 'Read OS Chapter 5 - Deadlocks', time: '2:00 PM', done: true },
  { id: 4, task: 'Solve Math Problems Set 4', time: '4:00 PM', done: false },
  { id: 5, task: 'Network Lab Preparation', time: '6:00 PM', done: false },
];

export const studyTimetable = [
  { time: '8:00 - 9:30', subject: 'Data Structures', type: 'Theory' },
  { time: '9:45 - 11:00', subject: 'Database Systems', type: 'Lab' },
  { time: '11:15 - 12:30', subject: 'Operating Systems', type: 'Theory' },
  { time: '2:00 - 3:15', subject: 'Mathematics III', type: 'Practice' },
  { time: '3:30 - 5:00', subject: 'Computer Networks', type: 'Theory' },
];

export const facultyCredentials = {
  username: 'faculty',
  password: 'faculty123',
  name: 'Dr. Rajesh Kumar',
  department: 'Computer Science',
};
