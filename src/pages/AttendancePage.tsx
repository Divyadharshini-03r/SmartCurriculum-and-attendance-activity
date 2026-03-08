import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QrCode, Fingerprint, MapPin, KeyRound, CheckCircle2, ArrowLeft, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { students } from '@/data/mockData';
import { toast } from 'sonner';

type AttendanceMethod = 'qr' | 'register' | 'face' | 'geo' | null;

const AttendancePage = () => {
  const [method, setMethod] = useState<AttendanceMethod>(null);
  const [regNumber, setRegNumber] = useState('');
  const [password, setPassword] = useState('');
  const [scanning, setScanning] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [geoLocation, setGeoLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { markAttendance, currentUser } = useApp();
  const navigate = useNavigate();

  const handleRegisterLogin = () => {
    const student = students.find(s => s.registerNumber === regNumber && s.password === password);
    if (student) {
      markAttendance(student.id, 'present');
      setSuccess(student.name);
      toast.success(`Attendance marked for ${student.name}!`);
    } else {
      toast.error('Invalid register number or password');
    }
  };

  const simulateQR = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      // Pick first student or current user
      const student = currentUser?.id ? students.find(s => s.id === currentUser.id) : students[0];
      if (student) {
        markAttendance(student.id, 'present');
        setSuccess(student.name);
        toast.success(`QR Scanned! Attendance marked for ${student.name}!`);
      }
    }, 2500);
  };

  const simulateFace = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      const student = currentUser?.id ? students.find(s => s.id === currentUser.id) : students[0];
      if (student) {
        markAttendance(student.id, 'present');
        setSuccess(student.name);
        toast.success(`Face recognized! Attendance marked for ${student.name}!`);
      }
    }, 3000);
  };

  const simulateGeo = () => {
    setScanning(true);
    // Simulate getting location
    setTimeout(() => {
      setGeoLocation({ lat: 13.0827, lng: 80.2707 });
      setScanning(false);
      const student = currentUser?.id ? students.find(s => s.id === currentUser.id) : students[0];
      if (student) {
        markAttendance(student.id, 'present');
        setSuccess(student.name);
        toast.success(`Location verified! Attendance marked for ${student.name}!`);
      }
    }, 2000);
  };

  const methods = [
    { type: 'qr' as const, icon: QrCode, title: 'QR Code Scan', desc: 'Scan classroom QR code', color: 'gradient-primary' },
    { type: 'register' as const, icon: KeyRound, title: 'Register Number', desc: 'Enter reg number & password', color: 'gradient-warm' },
    { type: 'face' as const, icon: Camera, title: 'Face Recognition', desc: 'AI face detection', color: 'gradient-success' },
    { type: 'geo' as const, icon: MapPin, title: 'Geolocation', desc: 'Location-based check-in', color: 'bg-accent' },
  ];

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 rounded-full gradient-success flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-success-foreground" />
          </motion.div>
          <h1 className="text-3xl font-bold font-display text-foreground mb-3">Successfully Marked Present!</h1>
          <p className="text-lg text-muted-foreground mb-2">{success}</p>
          <p className="text-sm text-muted-foreground mb-8">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => { setSuccess(null); setMethod(null); }}>Mark Another</Button>
            <Button className="gradient-primary border-0 text-primary-foreground" onClick={() => navigate(currentUser?.type === 'faculty' ? '/faculty-dashboard' : '/student-dashboard')}>
              Go to Dashboard
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => method ? setMethod(null) : navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">Mark Attendance</h1>
            <p className="text-sm text-muted-foreground">Choose your preferred method</p>
          </div>
        </div>

        {!method ? (
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mt-12">
            {methods.map((m, i) => (
              <motion.div key={m.type} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                onClick={() => setMethod(m.type)}
                className="p-8 rounded-2xl bg-card border border-border cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 text-center">
                <div className={`w-16 h-16 rounded-2xl ${m.color} flex items-center justify-center mx-auto mb-4`}>
                  <m.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-bold font-display text-foreground mb-1">{m.title}</h3>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        ) : method === 'register' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto mt-12">
            <div className="p-8 rounded-2xl bg-card border border-border">
              <div className="w-14 h-14 rounded-2xl gradient-warm flex items-center justify-center mx-auto mb-6">
                <KeyRound className="w-7 h-7 text-warning-foreground" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground text-center mb-6">Enter Credentials</h3>
              <div className="space-y-4">
                <Input placeholder="Register Number (e.g. CSE2024001)" value={regNumber} onChange={e => setRegNumber(e.target.value)} className="h-12" />
                <Input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="h-12" />
                <Button className="w-full h-12 gradient-primary border-0 text-primary-foreground" onClick={handleRegisterLogin}>Mark Present</Button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto mt-12 text-center">
            <div className="p-8 rounded-2xl bg-card border border-border">
              {method === 'qr' && (
                <>
                  <div className="w-48 h-48 rounded-2xl border-4 border-dashed border-primary mx-auto mb-6 flex items-center justify-center bg-muted">
                    {scanning ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                        <QrCode className="w-16 h-16 text-primary" />
                      </motion.div>
                    ) : (
                      <QrCode className="w-16 h-16 text-muted-foreground" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">QR Code Scanner</h3>
                  <p className="text-sm text-muted-foreground mb-6">Point your camera at the classroom QR code</p>
                  {!scanning && <Button className="gradient-primary border-0 text-primary-foreground" onClick={simulateQR}>Start Scanning</Button>}
                  {scanning && <p className="text-primary font-medium animate-pulse">Scanning...</p>}
                </>
              )}
              {method === 'face' && (
                <>
                  <div className="w-48 h-48 rounded-full border-4 border-dashed border-success mx-auto mb-6 flex items-center justify-center bg-muted overflow-hidden">
                    {scanning ? (
                      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <Camera className="w-16 h-16 text-success" />
                      </motion.div>
                    ) : (
                      <Camera className="w-16 h-16 text-muted-foreground" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">Face Recognition</h3>
                  <p className="text-sm text-muted-foreground mb-6">Position your face within the circle</p>
                  {!scanning && <Button className="gradient-success border-0 text-success-foreground" onClick={simulateFace}>Start Recognition</Button>}
                  {scanning && <p className="text-success font-medium animate-pulse">Analyzing face...</p>}
                </>
              )}
              {method === 'geo' && (
                <>
                  <div className="w-32 h-32 rounded-full bg-accent/20 mx-auto mb-6 flex items-center justify-center">
                    {scanning ? (
                      <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                        <MapPin className="w-12 h-12 text-accent" />
                      </motion.div>
                    ) : (
                      <MapPin className="w-12 h-12 text-accent" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">Geolocation Check-in</h3>
                  {geoLocation && <p className="text-xs text-muted-foreground mb-2">Location: {geoLocation.lat.toFixed(4)}, {geoLocation.lng.toFixed(4)}</p>}
                  <p className="text-sm text-muted-foreground mb-6">Verify you're within campus premises</p>
                  {!scanning && <Button className="bg-accent border-0 text-accent-foreground" onClick={simulateGeo}>Verify Location</Button>}
                  {scanning && <p className="text-accent font-medium animate-pulse">Getting location...</p>}
                </>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
