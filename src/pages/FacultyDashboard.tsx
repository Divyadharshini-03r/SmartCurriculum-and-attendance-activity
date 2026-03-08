import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, CheckCircle2, XCircle, Bell, Users, LogOut, AlertTriangle, Edit3, MessageSquare, Save, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const FacultyDashboard = () => {
  const { students, markAttendance, updateStudentMarks, notifications, suggestions, addSuggestion, setCurrentUser } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'notifications' | 'analytics' | 'marks' | 'suggestions'>('marks');
  const [editingStudent, setEditingStudent] = useState<string | null>(null);
  const [editMarks, setEditMarks] = useState<Record<string, number>>({});
  const [suggestionStudent, setSuggestionStudent] = useState<string>('');
  const [suggestionText, setSuggestionText] = useState('');

  const handleMark = (studentId: string, status: 'present' | 'absent') => {
    markAttendance(studentId, status);
    const student = students.find(s => s.id === studentId);
    if (status === 'absent') {
      toast.error(`${student?.name} marked absent. SMS sent to parent.`);
    } else {
      toast.success(`${student?.name} marked present!`);
    }
  };

  const startEditing = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    const marks: Record<string, number> = {};
    student.subjects.forEach((sub, i) => {
      marks[`${i}-i1`] = sub.internal1;
      marks[`${i}-i2`] = sub.internal2;
      marks[`${i}-i3`] = sub.internal3;
    });
    setEditMarks(marks);
    setEditingStudent(studentId);
  };

  const saveMarks = () => {
    if (!editingStudent) return;
    const student = students.find(s => s.id === editingStudent);
    if (!student) return;
    student.subjects.forEach((_, i) => {
      updateStudentMarks(editingStudent, i, {
        internal1: editMarks[`${i}-i1`] ?? 0,
        internal2: editMarks[`${i}-i2`] ?? 0,
        internal3: editMarks[`${i}-i3`] ?? 0,
      });
    });
    toast.success(`Marks updated for ${student.name}!`);
    setEditingStudent(null);
  };

  const handleSendSuggestion = () => {
    if (!suggestionStudent || !suggestionText.trim()) {
      toast.error('Select a student and enter suggestion');
      return;
    }
    const student = students.find(s => s.id === suggestionStudent);
    if (!student) return;
    addSuggestion({ studentId: suggestionStudent, studentName: student.name, message: suggestionText, from: 'Dr. Rajesh Kumar' });
    toast.success(`Suggestion sent to ${student.name}!`);
    setSuggestionText('');
    setSuggestionStudent('');
  };

  const absentToday = students.filter(s => s.todayAttendance === 'absent');
  const presentToday = students.filter(s => s.todayAttendance === 'present');
  const lowAttendance = students.filter(s => s.attendancePercentage < 75);
  const smartIrregular = students.filter(s => {
    const avg = s.subjects.reduce((a, sub) => a + sub.gradePoint, 0) / s.subjects.length;
    return s.attendancePercentage < 70 && avg > 7;
  });

  const generateAutoSuggestion = (studentId: string) => {
    const s = students.find(st => st.id === studentId);
    if (!s) return '';
    const weak = s.subjects.filter(sub => !sub.strength).map(sub => sub.name);
    const strong = s.subjects.filter(sub => sub.strength).map(sub => sub.name);
    const avg = (s.subjects.reduce((a, sub) => a + sub.gradePoint, 0) / s.subjects.length).toFixed(1);
    let msg = `Hi ${s.name}, your GPA is ${avg}. `;
    if (weak.length > 0) msg += `Focus more on: ${weak.join(', ')}. `;
    if (strong.length > 0) msg += `Great work in: ${strong.join(', ')}! `;
    if (s.attendancePercentage < 75) msg += `⚠️ Your attendance (${s.attendancePercentage}%) needs improvement. `;
    if (s.learningSpeed === 'Needs Support') msg += `Consider attending extra tutorials. `;
    msg += `Keep working hard! 💪`;
    return msg;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}><ArrowLeft className="w-5 h-5" /></Button>
            <div>
              <h1 className="text-2xl font-bold font-display text-foreground">Faculty Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage attendance, marks & suggestions</p>
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={() => { setCurrentUser(null); navigate('/'); }}><LogOut className="w-4 h-4" /></Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { key: 'marks' as const, label: 'Edit Marks', icon: Edit3 },
            { key: 'suggestions' as const, label: 'Suggestions', icon: MessageSquare },
            { key: 'notifications' as const, label: `Alerts (${notifications.length})`, icon: Bell },
            { key: 'analytics' as const, label: 'Analytics', icon: Users },
          ].map(t => (
            <Button key={t.key} variant={tab === t.key ? 'default' : 'outline'} size="sm" onClick={() => setTab(t.key)}
              className={tab === t.key ? 'gradient-primary border-0 text-primary-foreground' : ''}>
              <t.icon className="w-4 h-4 mr-2" />{t.label}
            </Button>
          ))}
        </div>


        {tab === 'marks' && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-2">Click a student to edit their internal marks</p>
            {students.map(s => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-card border border-border overflow-hidden">
                <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/30 transition-colors"
                  onClick={() => editingStudent === s.id ? setEditingStudent(null) : startEditing(s.id)}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-primary-foreground">{s.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.registerNumber}</p>
                    </div>
                  </div>
                  <Edit3 className="w-4 h-4 text-muted-foreground" />
                </div>
                {editingStudent === s.id && (
                  <div className="px-4 pb-4 border-t border-border pt-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-2 text-muted-foreground font-medium">Subject</th>
                            <th className="text-center py-2 text-muted-foreground font-medium">IA-1</th>
                            <th className="text-center py-2 text-muted-foreground font-medium">IA-2</th>
                            <th className="text-center py-2 text-muted-foreground font-medium">IA-3</th>
                          </tr>
                        </thead>
                        <tbody>
                          {s.subjects.map((sub, i) => (
                            <tr key={i} className="border-b border-border/50">
                              <td className="py-2 text-foreground">{sub.name}</td>
                              <td className="text-center py-2">
                                <Input type="number" className="w-16 h-8 text-center mx-auto" value={editMarks[`${i}-i1`] ?? sub.internal1}
                                  onChange={e => setEditMarks(prev => ({ ...prev, [`${i}-i1`]: Number(e.target.value) }))} min={0} max={50} />
                              </td>
                              <td className="text-center py-2">
                                <Input type="number" className="w-16 h-8 text-center mx-auto" value={editMarks[`${i}-i2`] ?? sub.internal2}
                                  onChange={e => setEditMarks(prev => ({ ...prev, [`${i}-i2`]: Number(e.target.value) }))} min={0} max={50} />
                              </td>
                              <td className="text-center py-2">
                                <Input type="number" className="w-16 h-8 text-center mx-auto" value={editMarks[`${i}-i3`] ?? sub.internal3}
                                  onChange={e => setEditMarks(prev => ({ ...prev, [`${i}-i3`]: Number(e.target.value) }))} min={0} max={50} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex justify-end mt-4">
                      <Button size="sm" className="gradient-primary border-0 text-primary-foreground" onClick={saveMarks}>
                        <Save className="w-4 h-4 mr-1" /> Save Marks
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {tab === 'suggestions' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" /> Send Suggestion to Student
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Select Student</label>
                  <select className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
                    value={suggestionStudent} onChange={e => setSuggestionStudent(e.target.value)}>
                    <option value="">Choose a student...</option>
                    {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.registerNumber})</option>)}
                  </select>
                </div>
                {suggestionStudent && (
                  <Button variant="outline" size="sm" onClick={() => setSuggestionText(generateAutoSuggestion(suggestionStudent))}>
                    🤖 Auto-generate suggestion
                  </Button>
                )}
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Suggestion Message</label>
                  <textarea className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground min-h-[100px] resize-none"
                    placeholder="Type your suggestion or use auto-generate..."
                    value={suggestionText} onChange={e => setSuggestionText(e.target.value)} />
                </div>
                <Button className="gradient-primary border-0 text-primary-foreground" onClick={handleSendSuggestion}>
                  <Send className="w-4 h-4 mr-2" /> Send Suggestion
                </Button>
              </div>
            </div>

            {suggestions.length > 0 && (
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="text-lg font-bold font-display text-foreground mb-4">Sent Suggestions</h3>
                <div className="space-y-3">
                  {suggestions.map(s => (
                    <div key={s.id} className="p-4 rounded-xl bg-muted/30 border border-border">
                      <div className="flex justify-between mb-1">
                        <p className="font-medium text-foreground text-sm">{s.studentName}</p>
                        <p className="text-xs text-muted-foreground">{s.date}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{s.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'notifications' && (
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-card border border-border">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No notifications yet. Mark attendance to see absence alerts.</p>
              </div>
            ) : notifications.map(n => (
              <div key={n.id} className="p-4 rounded-2xl bg-card border border-border flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{n.studentName} — Absent</p>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">📱 SMS sent to {n.parentPhone} • {n.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'analytics' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-warning" /> Low Attendance Students</h3>
              {lowAttendance.length === 0 ? <p className="text-sm text-muted-foreground">All students have good attendance 🎉</p> : (
                <div className="space-y-2">
                  {lowAttendance.map(s => (
                    <div key={s.id} className="p-3 rounded-xl bg-warning/5 border border-warning/10 flex justify-between">
                      <div><p className="text-sm font-medium text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">{s.registerNumber}</p></div>
                      <span className="text-sm font-bold text-warning">{s.attendancePercentage}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold font-display text-foreground mb-4 flex items-center gap-2">🧠 Smart but Irregular</h3>
              {smartIrregular.length === 0 ? <p className="text-sm text-muted-foreground">No smart-but-irregular students detected</p> : (
                <div className="space-y-2">
                  {smartIrregular.map(s => {
                    const avg = (s.subjects.reduce((a, sub) => a + sub.gradePoint, 0) / s.subjects.length).toFixed(1);
                    return (
                      <div key={s.id} className="p-3 rounded-xl bg-accent/5 border border-accent/10 flex justify-between">
                        <div><p className="text-sm font-medium text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">GPA: {avg} • Att: {s.attendancePercentage}%</p></div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border md:col-span-2">
              <h3 className="text-lg font-bold font-display text-foreground mb-4">All Students Overview</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border">
                    <th className="text-left py-3 text-muted-foreground font-medium">Name</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">Reg No</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">Attendance</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">Engagement</th>
                    <th className="text-center py-3 text-muted-foreground font-medium">Learning</th>
                  </tr></thead>
                  <tbody>
                    {students.map(s => (
                      <tr key={s.id} className="border-b border-border/50">
                        <td className="py-3 font-medium text-foreground">{s.name}</td>
                        <td className="text-center py-3 text-muted-foreground">{s.registerNumber}</td>
                        <td className="text-center py-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${s.attendancePercentage >= 75 ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>{s.attendancePercentage}%</span></td>
                        <td className="text-center py-3 text-muted-foreground">{s.engagementScore}%</td>
                        <td className="text-center py-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${s.learningSpeed === 'Fast' ? 'bg-success/10 text-success' : s.learningSpeed === 'Moderate' ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'}`}>{s.learningSpeed}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
