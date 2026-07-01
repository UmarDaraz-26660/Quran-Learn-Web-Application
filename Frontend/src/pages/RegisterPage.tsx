




import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, UserRole } from '@/context/AuthContext';
import { BookOpen, Mail, Lock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const RegisterPage = () => {
  const { register } = useAuth();

  const [showTeacherPopup, setShowTeacherPopup] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');

  const [courseId, setCourseId] = useState("");
  const [courses, setCourses] = useState<any[]>([]);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // fetch courses
  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 🔥 validation
    if (!name || !email || !password || !role) {
      setError('All fields are required');
      return;
    }

    // 👇 ONLY required for teacher
    if (role === "teacher" && !courseId) {
      setError('Please select a course');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Invalid email format');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const res = await register(
      name,
      email,
      password,
      role as UserRole,
      role === "teacher" ? courseId : null
    );

    setLoading(false);

if (res.success) {
  if (role === "student") {
    navigate("/select-course");
  } 
  else if (role === "parent") {
    navigate("/link-child");
  } 
  else if (role === "teacher") {
    setShowTeacherPopup(true); // 🔥 SHOW POPUP
  } 
  else {
    navigate(`/${role}`);
  }
}else {
      setError(res.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold">Quran Learn</span>
        </div>

        <div className="bg-card rounded-xl shadow-card p-6">
          <h2 className="text-2xl font-bold mb-1">Create Account</h2>
          <p className="text-muted-foreground mb-6">Join the platform</p>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <Label>Full Name</Label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                <Input className="pl-10" value={name} onChange={e => setName(e.target.value)} />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label>Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                <Input type="email" className="pl-10" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label>Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                <Input type="password" className="pl-10" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
            </div>

            {/* Role */}
            <div>
              <Label>Role</Label>
              <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* ✅ ONLY FOR TEACHER */}
            {role === "teacher" && (
              <div>
                <Label>Course</Label>
                <Select value={courseId} onValueChange={(v) => setCourseId(v)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id.toString()}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account'}
            </Button>
          </form>

          <p className="text-center text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary">
              Sign In
            </Link>
          </p>
        </div>
      </div>

{showTeacherPopup && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md text-center">

      <h2 className="text-xl font-bold mb-2">
        🎉 Registration Successful
      </h2>

      <p className="text-muted-foreground mb-4">
        You have successfully registered as a teacher.
      </p>

      {/* 💰 PACKAGE INFO */}
      <div className="bg-muted rounded-lg p-4 mb-4">
        <p className="font-semibold text-lg text-primary">
          Monthly Package: $50
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Please complete your payment to activate your account.
        </p>
      </div>

      {/* ⏳ APPROVAL INFO */}
      <p className="text-sm text-muted-foreground mb-6">
        Your account will be reviewed by admin.  
        Once approved, you can start teaching.
      </p>

      <Button
        className="w-full gradient-teal text-primary-foreground"
        onClick={() => {
          setShowTeacherPopup(false);
          navigate("/login"); // or /teacher if you want
        }}
      >
        Continue
      </Button>

    </div>
  </div>
)}

    </div>
  );
};

export default RegisterPage;