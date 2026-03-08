import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookOpen, ScanLine, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { students, facultyCredentials } from '@/data/mockData';
import { toast } from 'sonner';
import heroImage from '@/assets/students-hero.jpg';

type LoginType = 'student' | 'parent' | 'faculty' | null;

const HomePage = () => {
  const [loginType, setLoginType] = useState<LoginType>(null);
  const [regNumber, setRegNumber] = useState('');
  const [password, setPassword] = useState('');
  const [parentChildName, setParentChildName] = useState('');
  const navigate = useNavigate();
  const { setCurrentUser } = useApp();

  const handleLogin = () => {
    if (loginType === 'student') {
      const student = students.find(s => s.registerNumber === regNumber && s.password === password);
      if (student) {
        setCurrentUser({ type: 'student', id: student.id });
        toast.success(`Welcome, ${student.name}!`);
        navigate('/student-dashboard');
      } else {
        toast.error('Invalid register number or password');
      }
    } else if (loginType === 'parent') {
      const student = students.find(s => s.name.toLowerCase() === parentChildName.toLowerCase() && s.parentPassword === password);
      if (student) {
        setCurrentUser({ type: 'parent', id: student.id });
        toast.success(`Welcome, ${student.parentName}!`);
        navigate('/parent-dashboard');
      } else {
        toast.error('Invalid child name or password');
      }
    } else if (loginType === 'faculty') {
      if (regNumber === facultyCredentials.username && password === facultyCredentials.password) {
        setCurrentUser({ type: 'faculty' });
        toast.success(`Welcome, ${facultyCredentials.name}!`);
        navigate('/faculty-dashboard');
      } else {
        toast.error('Invalid credentials');
      }
    }
  };

  const loginCards = [
    { type: 'student' as const, icon: GraduationCap, title: 'Student Login', desc: 'Access your dashboard & attendance', gradient: 'gradient-primary' },
    { type: 'parent' as const, icon: Users, title: 'Parent Login', desc: 'Monitor your child\'s progress', gradient: 'gradient-warm' },
    { type: 'faculty' as const, icon: BookOpen, title: 'Faculty Login', desc: 'Manage attendance & grades', gradient: 'gradient-success' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <ScanLine className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold text-foreground">SmartAttend</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Features</a>
            <a href="#login" className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">Login</a>
            <Button size="sm" onClick={() => document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' })}>
              Get Started <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0" style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center py-20">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6" style={{ background: 'hsl(199 89% 48% / 0.2)', color: 'hsl(199 89% 70%)' }}>
                AI-Powered Attendance System
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" style={{ color: 'hsl(0 0% 100%)' }}>
                Smart Attendance &<br />
                <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Academic Tracker
                </span>
              </h1>
              <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto" style={{ color: 'hsl(210 30% 75%)' }}>
                QR Scanning • Face Recognition • Geolocation Tracking • Real-time Parent Notifications • AI-Powered Analytics
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="gradient-primary border-0 text-primary-foreground shadow-glow" onClick={() => document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' })}>
                Start Now <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </motion.div>
          </div>
        </div>
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none"><path d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(210,30%,98%)"/></svg>
        </div>
      </section>

      {/* Hero Image Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl overflow-hidden shadow-lg max-w-5xl mx-auto">
            <img src={heroImage} alt="Happy students on campus" className="w-full h-64 md:h-96 object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need for smart attendance management and academic excellence.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: '📱', title: 'QR Code Scanning', desc: 'Quick attendance with QR code scan' },
              { icon: '🤖', title: 'Face Recognition', desc: 'AI-powered facial attendance marking' },
              { icon: '📍', title: 'Geolocation', desc: 'Location-verified attendance' },
              { icon: '📊', title: 'Analytics Dashboard', desc: 'Attendance vs marks correlation' },
              { icon: '🔔', title: 'Parent Notifications', desc: 'Instant SMS alerts for absences' },
              { icon: '🧠', title: 'AI Study Planner', desc: 'Personalized study schedules' },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <h3 className="text-lg font-semibold font-display text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Login Section */}
      <section id="login" className="py-20 bg-muted/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Login Portal</h2>
            <p className="text-muted-foreground">Choose your role to access the system</p>
          </div>

          {!loginType ? (
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {loginCards.map((card, i) => (
                <motion.div key={card.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  onClick={() => setLoginType(card.type)}
                  className="p-8 rounded-2xl cursor-pointer group transition-all duration-300 hover:scale-105 hover:shadow-xl text-center border border-border bg-card">
                  <div className={`w-16 h-16 rounded-2xl ${card.gradient} flex items-center justify-center mx-auto mb-6`}>
                    <card.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto">
              <div className="p-8 rounded-2xl bg-card border border-border shadow-lg">
                <button onClick={() => setLoginType(null)} className="text-sm text-muted-foreground hover:text-foreground mb-6 flex items-center gap-1">
                  ← Back to roles
                </button>
                <h3 className="text-2xl font-bold font-display text-foreground mb-6 capitalize">{loginType} Login</h3>
                <div className="space-y-4">
                  {loginType === 'parent' ? (
                    <Input placeholder="Child's Full Name" value={parentChildName} onChange={e => setParentChildName(e.target.value)} className="h-12" />
                  ) : (
                    <Input placeholder={loginType === 'faculty' ? 'Username' : 'Register Number'} value={regNumber} onChange={e => setRegNumber(e.target.value)} className="h-12" />
                  )}
                  <Input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="h-12" />
                  <Button className="w-full h-12 gradient-primary border-0 text-primary-foreground font-semibold" onClick={handleLogin}>
                    Sign In <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <div className="mt-6 p-4 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground font-medium mb-2">Demo Credentials:</p>
                  {loginType === 'student' && <p className="text-xs text-muted-foreground">Reg: CSE2024001 | Pass: arun123</p>}
                  {loginType === 'parent' && <p className="text-xs text-muted-foreground">Name: Arun Kumar | Pass: parent001</p>}
                  {loginType === 'faculty' && <p className="text-xs text-muted-foreground">User: faculty | Pass: faculty123</p>}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-foreground">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm" style={{ color: 'hsl(210 30% 70%)' }}>© 2026 SmartAttend — AI-Powered Attendance & Academic Management System</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
