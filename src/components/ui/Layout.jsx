import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { authAPI } from '../../api/client';
import { LayoutDashboard, Settings, LogOut, Bot, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (e) {
      console.error('Logout failed', e);
    }
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/docs', icon: BookOpen, label: 'Documentation' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-accent-violet/30 overflow-x-hidden relative flex">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      {/* Sidebar */}
      <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-[#0a0a0a] border-r border-white/5 flex flex-col shrink-0 transition-all duration-300 relative z-20`}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/5 flex items-center">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center shadow-lg shadow-accent-violet/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-32'}`}>
              <h1 className="text-base font-bold text-white tracking-tight">BotLab</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Workflow Studio</p>
            </div>
          </div>
        </div>

        {/* Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-8 bg-[#0a0a0a] border border-white/10 rounded-full p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-all z-30 shadow-xl"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-x-hidden">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent-violet/10 text-white border border-accent-violet/30 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
              title={isCollapsed ? label : undefined}
            >
              <div className="w-6 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-32'}`}>
                {label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-white/5 overflow-hidden">
          <div className="flex items-center justify-between group px-2 py-2">
            <NavLink to="/profile" className="flex items-center gap-3 hover:bg-white/5 rounded-lg p-1.5 transition-colors -ml-1.5 cursor-pointer" title={isCollapsed ? "Profile" : undefined}>
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-xs font-bold text-slate-300 border border-white/10">
                {user?.email?.[0].toUpperCase() || 'U'}
              </div>
              <div className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-24'}`}>
                <p className="text-sm font-medium text-white truncate group-hover:text-accent-violet-light transition-colors">{user?.email || 'User'}</p>
                <p className="text-[10px] text-slate-500 truncate">{user?.isAdmin ? 'Administrator' : 'Free Plan'}</p>
              </div>
            </NavLink>
            <button
              onClick={handleLogout}
              className={`p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-rose-400 transition-all duration-300 overflow-hidden shrink-0 ${isCollapsed ? 'opacity-0 w-0 px-0' : 'opacity-100 w-8'}`}
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-screen overflow-auto relative z-10">
        <Outlet />
      </main>
    </div>
  );
}
