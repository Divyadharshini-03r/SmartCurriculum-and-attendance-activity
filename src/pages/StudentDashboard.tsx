import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { students, upcomingExams, dailyTasks, studyTimetable } from '@/data/mockData';
import { MessageSquare } from 'lucide-react';
import { ArrowLeft, Calendar, Clock, CheckCircle2, Circle, TrendingUp, TrendingDown, Brain, BookOpen, BarChart3, Target, Zap, Award, AlertTriangle, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const StudentDashboard = () => {
  const { currentUser, setCurrentUser, suggestions } = useApp();
  const navigate = useNavigate();
  const student = students.find(s => s.id === currentUser?.id) || students[0];

  const avgGPA = (student.subjects.reduce((a, s) => a + s.gradePoint, 0) / student.subjects.length).toFixed(1);
  const percentage = ((parseFloat(avgGPA) / 10) * 100).toFixed(0);

  const attendanceData = student.attendanceHistory.slice(-14).map((a, i) => ({
    day: `Day ${i + 1}`,
    status: a.status === 'present' ? 1 : 0,
  }));

  const marksData = student.subjects.map(s => ({
    subject: s.name.split(' ')[0],
    Internal1: s.internal1,
    Internal2: s.internal2,
    Internal3: s.internal3,
  }));

  const radarData = student.subjects.map(s => ({
    subject: s.name.split(' ')[0],
    score: s.gradePoint * 10,
  }));

  const attendanceVsMarks = student.subjects.map(s => ({
    subject: s.name.split(' ')[0],
    marks: ((s.internal1 + s.internal2 + s.internal3) / 150) * 100,
    attendance: student.attendancePercentage + Math.random() * 10 - 5,
  }));

  const strengths = student.subjects.filter(s => s.strength);
  const weaknesses = student.subjects.filter(s => !s.strength);

  const daysUntilExam = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold font-display text-foreground">{student.name}</h1>
              <p className="text-sm text-muted-foreground">{student.registerNumber} • {student.department} • Sem {student.semester}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button className="gradient-primary border-0 text-primary-foreground" onClick={() => navigate('/attendance')}>Mark Attendance</Button>
            <Button variant="outline" size="icon" onClick={handleLogout}><LogOut className="w-4 h-4" /></Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Attendance', value: `${student.attendancePercentage}%`, icon: BarChart3, gradient: student.attendancePercentage > 75 ? 'gradient-success' : 'gradient-warm' },
            { label: 'GPA', value: avgGPA, icon: Award, gradient: 'gradient-primary' },
            { label: 'Engagement', value: `${student.engagementScore}%`, icon: Zap, gradient: 'gradient-warm' },
            { label: 'Learning', value: student.learningSpeed, icon: Brain, gradient: 'bg-accent' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl bg-card border border-border">
              <div className={`w-10 h-10 rounded-xl ${stat.gradient} flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <p className="text-2xl font-bold font-display text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Attendance Trend */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" /> Attendance Trend (Last 14 Days)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 32% 91%)" />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <Tooltip />
                  <Bar dataKey="status" fill="hsl(199 89% 48%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Internal Marks */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" /> Internal Marks Comparison</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={marksData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 32% 91%)" />
                  <XAxis dataKey="subject" tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <Tooltip />
                  <Bar dataKey="Internal1" fill="hsl(199 89% 48%)" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Internal2" fill="hsl(262 83% 58%)" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Internal3" fill="hsl(142 71% 45%)" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Attendance vs Marks */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-primary" /> Attendance vs Marks</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={attendanceVsMarks}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 32% 91%)" />
                  <XAxis dataKey="subject" tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="marks" stroke="hsl(199 89% 48%)" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="attendance" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Strength & Weakness Radar */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Brain className="w-5 h-5 text-accent" /> Strength & Weakness Analysis</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(214 32% 91%)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <PolarRadiusAxis tick={{ fontSize: 9 }} stroke="hsl(210 15% 46%)" />
                  <Radar dataKey="score" stroke="hsl(262 83% 58%)" fill="hsl(262 83% 58% / 0.3)" />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Semester Grades Table */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4">Semester Grades</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border">
                    <th className="text-left py-3 text-muted-foreground font-medium">Subject</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">I1</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">I2</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">I3</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">Grade</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">GP</th>
                  </tr></thead>
                  <tbody>
                    {student.subjects.map(s => (
                      <tr key={s.name} className="border-b border-border/50">
                        <td className="py-3 font-medium text-foreground">{s.name}</td>
                        <td className="text-center py-3 text-muted-foreground">{s.internal1}</td>
                        <td className="text-center py-3 text-muted-foreground">{s.internal2}</td>
                        <td className="text-center py-3 text-muted-foreground">{s.internal3}</td>
                        <td className="text-center py-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${s.gradePoint >= 8 ? 'bg-success/10 text-success' : s.gradePoint >= 5 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'}`}>{s.semesterGrade}</span></td>
                        <td className="text-center py-3 font-semibold text-foreground">{s.gradePoint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 flex justify-between text-sm">
                  <span className="text-muted-foreground">CGPA: <strong className="text-foreground">{avgGPA}</strong></span>
                  <span className="text-muted-foreground">Percentage: <strong className="text-foreground">{percentage}%</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Student Profile Card */}
            <div className="p-6 rounded-2xl bg-card border border-border text-center">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">{student.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <h3 className="font-bold font-display text-foreground">{student.name}</h3>
              <p className="text-xs text-muted-foreground">{student.registerNumber}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-muted"><p className="text-xs text-muted-foreground">Style</p><p className="text-sm font-semibold text-foreground">{student.learningStyle}</p></div>
                <div className="p-3 rounded-xl bg-muted"><p className="text-xs text-muted-foreground">Speed</p><p className="text-sm font-semibold text-foreground">{student.learningSpeed}</p></div>
              </div>
            </div>

            {/* Exam Countdown */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-destructive" /> Exam Countdown</h3>
              <div className="space-y-3">
                {upcomingExams.map((exam, i) => {
                  const days = daysUntilExam(exam.date);
                  return (
                    <div key={i} className="p-3 rounded-xl bg-muted flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{exam.subject}</p>
                        <p className="text-xs text-muted-foreground">{exam.name}</p>
                      </div>
                      <span className={`text-sm font-bold ${days <= 7 ? 'text-destructive' : days <= 14 ? 'text-warning' : 'text-success'}`}>{days}d</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Study Timetable */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> AI Study Timetable</h3>
              <div className="space-y-2">
                {studyTimetable.map((s, i) => (
                  <div key={i} className="p-3 rounded-xl bg-muted flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{s.subject}</p>
                      <p className="text-xs text-muted-foreground">{s.time}</p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-lg bg-primary/10 text-primary font-medium">{s.type}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Tasks */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> Daily Tasks</h3>
              <div className="space-y-2">
                {dailyTasks.map(t => (
                  <div key={t.id} className={`p-3 rounded-xl flex items-center gap-3 ${t.done ? 'bg-success/5' : 'bg-muted'}`}>
                    {t.done ? <CheckCircle2 className="w-4 h-4 text-success shrink-0" /> : <Circle className="w-4 h-4 text-muted-foreground shrink-0" />}
                    <div className="flex-1">
                      <p className={`text-sm ${t.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{t.task}</p>
                      <p className="text-xs text-muted-foreground">{t.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Alerts */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-warning" /> Smart Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-success/10 border border-success/20">
                  <p className="text-xs font-semibold text-success mb-1">🏆 Strongest Subjects</p>
                  <p className="text-sm text-foreground">{strengths.map(s => s.name).join(', ')}</p>
                </div>
                <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20">
                  <p className="text-xs font-semibold text-destructive mb-1">⚠️ Needs Focus</p>
                  <p className="text-sm text-foreground">{weaknesses.map(s => s.name).join(', ')}</p>
                </div>
                {student.attendancePercentage < 75 && (
                  <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
                    <p className="text-xs font-semibold text-warning mb-1">📉 Low Attendance Alert</p>
                    <p className="text-sm text-foreground">Your attendance is below 75%. Please improve attendance.</p>
                  </div>
                )}
                {student.attendancePercentage < 70 && parseFloat(avgGPA) > 7 && (
                  <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                    <p className="text-xs font-semibold text-accent mb-1">🧠 Smart but Irregular</p>
                    <p className="text-sm text-foreground">High GPA with low attendance detected. Regular attendance can boost performance further.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Revision Reminders */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-accent" /> Smart Revision</h3>
              <div className="space-y-2">
                {weaknesses.slice(0, 3).map((s, i) => (
                  <div key={i} className="p-3 rounded-xl bg-accent/5 border border-accent/10 flex items-center gap-3">
                    <TrendingDown className="w-4 h-4 text-accent shrink-0" />
                    <p className="text-sm text-foreground">Revise <strong>{s.name}</strong> — focus on weak areas</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty Suggestions */}
            {suggestions.filter(s => s.studentId === student.id).length > 0 && (
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-primary" /> Faculty Suggestions</h3>
                <div className="space-y-2">
                  {suggestions.filter(s => s.studentId === student.id).map(s => (
                    <div key={s.id} className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="flex justify-between mb-1">
                        <p className="text-xs font-medium text-primary">{s.from}</p>
                        <p className="text-xs text-muted-foreground">{s.date}</p>
                      </div>
                      <p className="text-sm text-foreground">{s.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
