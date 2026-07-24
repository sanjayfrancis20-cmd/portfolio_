'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { checkSession, logout } from '../../store/authSlice';
import { fetchCMSContent, fetchMessages, fetchRichDocs } from '../../store/cmsSlice';
import { 
  LayoutDashboard, 
  Home, 
  FolderGit, 
  FileText, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  User, 
  ShieldAlert,
  BookOpen
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { isAuthenticated, loading: authLoading, user } = useSelector((state) => state.auth);
  const { messages } = useSelector((state) => state.cms);

  useEffect(() => {
    // Check session validity first
    dispatch(checkSession()).then((action) => {
      if (action.type === 'auth/checkSession/rejected') {
        router.replace('/login');
      }
    });
  }, [dispatch, router]);

  useEffect(() => {
    if (isAuthenticated) {
      // Prefetch dashboard layout data and messages on success
      dispatch(fetchCMSContent());
      dispatch(fetchMessages());
      dispatch(fetchRichDocs());
    }
  }, [dispatch, isAuthenticated]);

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/login');
  };

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Home Content', href: '/dashboard/home', icon: Home },
    { name: 'Projects List', href: '/dashboard/projects', icon: FolderGit },
    { name: 'Resume Config', href: '/dashboard/resume', icon: FileText },
    { name: 'Rich Documents', href: '/dashboard/rich-content', icon: BookOpen },
    { name: 'User Messages', href: '/dashboard/messages', icon: MessageSquare, badge: messages.filter(m => !m.isRead).length },
  ];

  if (authLoading && !isAuthenticated) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-sm text-muted">Authorizing session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-white flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-panel border-r border-border shrink-0">
        <div className="h-20 flex items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary animate-spin" style={{ animationDuration: '8s' }} />
            <span className="font-extrabold text-lg tracking-wider text-white">PORTFOLIO <span className="text-primary">CMS</span></span>
          </div>
        </div>

        {/* User Card */}
        <div className="p-4 border-b border-border bg-background/30 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-semibold text-muted tracking-wide uppercase">Admin</p>
            <p className="text-sm font-bold text-white truncate max-w-[150px]">{user?.username}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  active 
                    ? 'bg-primary text-background shadow-[0_4px_12px_rgba(124,240,61,0.25)]' 
                    : 'text-muted hover:bg-border/40 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </div>
                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${active ? 'bg-background text-primary' : 'bg-red-500 text-white'}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-500/30 hover:bg-red-500/10 text-red-400 font-bold rounded-lg text-sm transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="flex md:hidden h-16 bg-panel border-b border-border items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-md tracking-wider text-white">PORTFOLIO <span className="text-primary">CMS</span></span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 rounded bg-border/40 hover:bg-border text-white transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/90 backdrop-blur-sm flex">
          <aside className="w-64 bg-panel border-r border-border flex flex-col h-full z-50">
            <div className="h-16 flex items-center justify-between px-6 border-b border-border">
              <span className="font-extrabold tracking-wider text-white">ADMIN <span className="text-primary">CMS</span></span>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-muted hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                      active 
                        ? 'bg-primary text-background font-bold' 
                        : 'text-muted hover:bg-border/40 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </div>
                    {item.badge > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${active ? 'bg-background text-primary' : 'bg-red-500 text-white'}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
            
            <div className="p-4 border-t border-border">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-500/30 hover:bg-red-500/10 text-red-400 font-bold rounded-lg text-sm transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
          <div className="flex-1" onClick={() => setMobileOpen(false)}></div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto h-[calc(100vh-64px)] md:h-screen">
        <div className="max-w-5xl mx-auto space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
