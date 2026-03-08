import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { students, upcomingExams } from '@/data/mockData';
import { ArrowLeft, CheckCircle2, XCircle, Calendar, TrendingUp, AlertTriangle, Award, Brain, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ParentDashboard = () => {
  const { currentUser, setCurrentUser, notifications } = useApp();
  const navigate = useNavigate();
  const student = students.find(s => s.id === currentUser?.id) || students[0];

  const avgGPA = (student.subjects.reduce((a, s) => a + s.gradePoint, 0) / student.subjects.length).toFixed(1);
  const percentage = ((parseFloat(avgGPA) / 10) * 100).toFixed(0);
  const parentNotifs = notifications.filter(n => n.registerNumber === student.registerNumber);
  const strengths = student.subjects.filter(s => s.strength);
  const weaknesses = student.subjects.filter(s => !s.strength);

  const improvementData = student.subjects.map(s => ({
    subject: s.name.split(' ')[0],
    I1: s.internal1,
    I2: s.internal2,
    I3: s.internal3,
  }));

  const daysUntilExam = (d: string) => Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}><ArrowLeft className="w-5 h-5" /></Button>
            <div>
              <h1 className="text-2xl font-bold font-display text-foreground">Parent Portal</h1>
              <p className="text-sm text-muted-foreground">Monitoring: {student.name} ({student.registerNumber})</p>
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={() => { setCurrentUser(null); navigate('/'); }}><LogOut className="w-4 h-4" /></Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Attendance', value: `${student.attendancePercentage}%`, color: student.attendancePercentage > 75 ? 'gradient-success' : 'gradient-warm' },
            { label: 'CGPA', value: avgGPA, color: 'gradient-primary' },
            { label: 'Percentage', value: `${percentage}%`, color: 'bg-accent' },
            { label: 'Today', value: student.todayAttendance === 'present' ? 'Present' : student.todayAttendance === 'absent' ? 'Absent' : 'Pending', color: student.todayAttendance === 'present' ? 'gradient-success' : 'gradient-warm' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl bg-card border border-border">
              <div className={`w-8 h-8 rounded-lg ${s.color} mb-3`} />
              <p className="text-2xl font-bold font-display text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Attendance Status */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4">Today's Attendance</h3>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                {student.todayAttendance === 'present' ? (
                  <><CheckCircle2 className="w-8 h-8 text-success" /><div><p className="font-semibold text-foreground">Present</p><p className="text-sm text-muted-foreground">Your child is present today</p></div></>
                ) : student.todayAttendance === 'absent' ? (
                  <><XCircle className="w-8 h-8 text-destructive" /><div><p className="font-semibold text-foreground">Absent</p><p className="text-sm text-muted-foreground">Your child was marked absent today</p></div></>
                ) : (
                  <><Calendar className="w-8 h-8 text-muted-foreground" /><div><p className="font-semibold text-foreground">Pending</p><p className="text-sm text-muted-foreground">Attendance not yet marked</p></div></>
                )}
              </div>
            </div>

            {/* Improvement Trend */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" /> Improvement Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={improvementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 32% 91%)" />
                  <XAxis dataKey="subject" tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(210 15% 46%)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="I1" stroke="hsl(199 89% 48%)" strokeWidth={2} />
                  <Line type="monotone" dataKey="I2" stroke="hsl(262 83% 58%)" strokeWidth={2} />
                  <Line type="monotone" dataKey="I3" stroke="hsl(142 71% 45%)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Grades Table */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-warning" /> Academic Performance</h3>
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
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Absence Notifications */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-destructive" /> Absence Alerts</h3>
              {parentNotifs.length === 0 ? (
                <p className="text-sm text-muted-foreground p-3 rounded-xl bg-muted text-center">No absence alerts 🎉</p>
              ) : (
                <div className="space-y-2">
                  {parentNotifs.map(n => (
                    <div key={n.id} className="p-3 rounded-xl bg-destructive/5 border border-destructive/10">
                      <p className="text-sm text-foreground">{n.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{n.date}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Exam Countdown */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-destructive" /> Exam Countdown</h3>
              <div className="space-y-2">
                {upcomingExams.map((e, i) => (
                  <div key={i} className="p-3 rounded-xl bg-muted flex justify-between items-center">
                    <div><p className="text-sm font-medium text-foreground">{e.subject}</p><p className="text-xs text-muted-foreground">{e.name}</p></div>
                    <span className={`text-sm font-bold ${daysUntilExam(e.date) <= 7 ? 'text-destructive' : 'text-success'}`}>{daysUntilExam(e.date)}d</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Alerts */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><Brain className="w-5 h-5 text-accent" /> Smart Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-success/10 border border-success/20">
                  <p className="text-xs font-semibold text-success mb-1">🏆 Best Subjects</p>
                  <p className="text-sm text-foreground">{strengths.map(s => s.name).join(', ')}</p>
                </div>
                <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20">
                  <p className="text-xs font-semibold text-destructive mb-1">⚠️ Needs Focus</p>
                  <p className="text-sm text-foreground">{weaknesses.map(s => s.name).join(', ')}</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                  <p className="text-xs font-semibold text-primary mb-1">📊 Learning Profile</p>
                  <p className="text-sm text-foreground">Speed: {student.learningSpeed} • Style: {student.learningStyle}</p>
                </div>
                {student.attendancePercentage < 75 && (
                  <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
                    <p className="text-xs font-semibold text-warning mb-1">📉 Attendance Warning</p>
                    <p className="text-sm text-foreground">Below 75% — please ensure regular attendance.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
