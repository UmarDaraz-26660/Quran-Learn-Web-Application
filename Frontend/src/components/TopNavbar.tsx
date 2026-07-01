import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';

export function TopNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleColors: Record<string, string> = {
    admin: 'bg-destructive/10 text-destructive',
    teacher: 'bg-primary/10 text-primary',
    student: 'bg-accent/20 text-accent-foreground',
    parent: 'bg-success/10 text-success',
  };

  return (
    <header className="h-14 border-b bg-card flex items-center justify-between px-4 shadow-card">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
      </div>
      <div className="flex items-center gap-3">
        {user && (
          <>
            <Badge variant="outline" className={`${roleColors[user.role]} border-0 capitalize font-medium`}>
              {user.role}
            </Badge>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center">
                <User className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium">{user.name}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
