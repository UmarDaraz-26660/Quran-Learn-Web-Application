import { useAuth, UserRole } from '@/context/AuthContext';
import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { BarChart3 } from "lucide-react";
import {
  LayoutDashboard, Users, UserCheck, CalendarDays, BookOpen,
  ClipboardList, GraduationCap, Clock, FileText, MessageSquare, User
} from 'lucide-react';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from '@/components/ui/sidebar';

const menuByRole: Record<UserRole, { title: string; url: string; icon: React.ElementType }[]> = {
  admin: [
    { title: 'Dashboard', url: '/admin', icon: LayoutDashboard },
    { title: 'Users', url: '/admin/users', icon: Users },
    { title: 'Approvals', url: '/admin/approvals', icon: UserCheck },
  ],
  teacher: [
    { title: 'Dashboard', url: '/teacher', icon: LayoutDashboard },
    { title: 'My Students', url: '/teacher/students', icon: GraduationCap },
    { title: 'Availability', url: '/teacher/availability', icon: Clock },
    { title: 'Attendance', url: '/teacher/attendance', icon: ClipboardList },
    { title: 'PTM Requests', url: '/teacher/ptm', icon: CalendarDays },
    { title: 'Results', url: '/teacher/results', icon: BarChart3 },
        { title: 'chat', url: '/teacher/chat', icon: MessageSquare },


    
  ],
  student: [
    { title: 'Dashboard', url: '/student', icon: LayoutDashboard },
    { title: 'Schedule', url: '/student/schedule', icon: CalendarDays },
    { title: 'Attendance', url: '/student/attendance', icon: ClipboardList },
    { title: 'Results', url: '/student/results', icon: BarChart3 },
  ],
  parent: [
    { title: 'Dashboard', url: '/parent', icon: LayoutDashboard },
    { title: 'Performance', url: '/parent/performance', icon: BookOpen },
    { title: 'Attendance', url: '/parent/attendance', icon: ClipboardList },
    { title: 'Book PTM', url: '/parent/ptm', icon: CalendarDays },
    { title: 'Messages', url: '/parent/messages', icon: MessageSquare },
    { title: 'results', url: '/parent/results', icon: BarChart3 },
  ],
};

export function AppSidebar() {
  const { user } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const location = useLocation();

  if (!user) return null;
  const items = menuByRole[user.role];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className={`p-4 ${collapsed ? 'px-2' : ''}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-primary-foreground" />
            </div>
            {!collapsed && <span className="font-display text-lg font-bold text-sidebar-foreground">Quran Learn</span>}
          </div>
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase text-xs tracking-wider">
            {!collapsed && 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === `/${user.role}`}
                      className="hover:bg-sidebar-accent/50 transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
