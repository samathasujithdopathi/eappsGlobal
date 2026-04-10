import React from 'react';
import { useAuth } from '../lib/AuthContext';
import { logout } from '../lib/firebase';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Settings, Bell, Menu, Users, Briefcase, FileText, Activity } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getNavItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: 'Dashboard', path: `/${userData?.role}` }
    ];

    if (userData?.role === 'customer') {
      baseItems.push({ icon: FileText, label: 'My Orders', path: '/customer' });
      baseItems.push({ icon: Activity, label: 'Timeline', path: '/customer' });
    } else if (userData?.role === 'employee') {
      baseItems.push({ icon: Briefcase, label: 'My Tasks', path: '/employee' });
    } else if (userData?.role === 'manager') {
      baseItems.push({ icon: Briefcase, label: 'All Tasks', path: '/manager' });
      baseItems.push({ icon: FileText, label: 'Orders', path: '/manager' });
      baseItems.push({ icon: Users, label: 'Team', path: '/manager' });
    } else if (userData?.role === 'admin') {
      baseItems.push({ icon: Users, label: 'Users', path: '/admin' });
      baseItems.push({ icon: Settings, label: 'System', path: '/admin' });
    }

    return baseItems;
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl flex-shrink-0 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-zinc-800 cursor-pointer" onClick={() => navigate('/')}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xl">
              e
            </div>
            <span className="font-bold text-lg tracking-tight">eApps Global</span>
          </div>
        </div>
        
        <div className="flex-1 py-6 px-4 flex flex-col gap-2">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path && idx === 0; // Simplified active state
            return (
              <Button 
                key={idx} 
                variant={isActive ? "secondary" : "ghost"} 
                className={`w-full justify-start ${isActive ? 'bg-zinc-900 text-zinc-100' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'}`}
                onClick={() => navigate(item.path)}
              >
                <Icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </div>

        <div className="p-4 border-t border-zinc-800">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start px-2 hover:bg-zinc-900">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarImage src={userData?.photoURL} />
                  <AvatarFallback className="bg-indigo-500 text-white">
                    {userData?.displayName?.charAt(0) || userData?.email?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-sm overflow-hidden">
                  <span className="truncate w-full font-medium">{userData?.displayName || 'User'}</span>
                  <span className="truncate w-full text-xs text-zinc-400 capitalize">{userData?.role}</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-zinc-900 border-zinc-800 text-zinc-100">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-zinc-800" />
              <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout} className="text-red-400 focus:bg-red-400/10 focus:text-red-400 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-xl flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4 md:hidden">
            <Button variant="ghost" size="icon" className="text-zinc-400">
              <Menu className="h-5 w-5" />
            </Button>
            <span className="font-bold text-lg tracking-tight">eApps Global</span>
          </div>
          <h1 className="text-xl font-semibold hidden md:block">{title}</h1>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-zinc-100 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full"></span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
