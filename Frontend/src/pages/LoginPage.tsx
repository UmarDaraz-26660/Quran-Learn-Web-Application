import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { BookOpen, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('All fields are required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Invalid email format'); return; }
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) {
      const user = JSON.parse(localStorage.getItem('quran_user') || '{}');
      navigate(`/${user.role}`);
    } else {
      setError(res.error || 'Login failed');
    }
  };




  
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-teal items-center justify-center p-12">
        <div className="text-center text-primary-foreground">
          <div className="w-20 h-20 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-4">Quran Learning Platform</h1>
          <p className="text-lg opacity-90 max-w-md">Empowering students, teachers, and families on the journey of Quranic education</p>
          <div className="mt-8 space-y-2 text-sm opacity-75">
            <p className="text-center text-sm text-muted-foreground mt-6">
           <Link to="/" className="w-full gradient-teal text-white text-sm rounded-sm border-1 border-white hover:underline">Back to Home</Link>
          </p>
  
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold">Quran Learn</span>
          </div>
          <h2 className="text-2xl font-display font-bold mb-1">Welcome back</h2>
          <p className="text-muted-foreground mb-6">Sign in to your account</p>
          {error && <div className="bg-destructive/10 text-destructive text-sm rounded-lg p-3 mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-10" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="pl-10 pr-10" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          

            {/* LOGIN BUTTON */}
<Button
  type="submit"
  className="w-full gradient-teal text-primary-foreground border-0"
  disabled={loading}
>
  {loading ? 'Signing in...' : 'Sign In'}
</Button>

{/* ADMIN LOGIN BUTTON */}
<Link to="/admin-login">
  <Button
    type="button"
    variant="outline"
    className="w-full mt-3 border-primary text-primary hover:bg-primary/10"
  >
    Login as Admin
  </Button>
</Link>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
