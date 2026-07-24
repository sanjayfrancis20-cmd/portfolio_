'use client';

import { useSelector } from 'react-redux';
import Link from 'next/link';
import { 
  FolderGit, 
  FileText, 
  MessageSquare, 
  User, 
  Mail, 
  ArrowRight,
  TrendingUp,
  Inbox
} from 'lucide-react';

export default function OverviewPage() {
  const { home, projects, skills, education, messages, richDocuments } = useSelector((state) => state.cms);

  const stats = [
    {
      name: 'Total Projects',
      value: projects.length,
      icon: FolderGit,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'Works displayed on portfolio grid'
    },
    {
      name: 'CV Experience Items',
      value: education.length + skills.length,
      icon: FileText,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      description: 'Timeline milestones & core skills'
    },
    {
      name: 'Rich Documents',
      value: richDocuments.length,
      icon: TrendingUp,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      description: 'Markdown documentation pages'
    },
    {
      name: 'Feedback Messages',
      value: messages.length,
      icon: MessageSquare,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      description: `${messages.filter(m => !m.isRead).length} unread submissions received`
    }
  ];

  const unreadMessages = messages.filter(m => !m.isRead).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Admin <span className="text-primary">Dashboard</span></h1>
        <p className="text-muted mt-2 text-sm">Welcome back. Manage your digital developer portal and review incoming inquiries.</p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="glass-panel p-6 border border-border flex flex-col justify-between hover-scale">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-muted">{stat.name}</p>
                <div className={`p-2 rounded-lg border ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                <p className="text-xs text-muted/80 mt-1">{stat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Developer Bio Preview */}
        <div className="glass-panel p-6 lg:col-span-2 border border-border space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <span>Bio Profile Status</span>
            </h2>
            <Link 
              href="/dashboard/home" 
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              <span>Edit Info</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="h-24 w-24 shrink-0 rounded-full border-2 border-primary/40 overflow-hidden bg-background/50">
              {home.profileImageUrl ? (
                <img src={home.profileImageUrl} alt="Sanjay Profile" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-border text-muted">No Image</div>
              )}
            </div>

            <div className="space-y-3 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">{home.name || 'Sanjay Francis'}</h3>
              <p className="text-xs inline-block px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-primary font-bold tracking-wider uppercase">
                {home.role || 'Developer'}
              </p>
              <p className="text-sm text-muted leading-relaxed max-w-xl">
                {home.description || 'No Bio summary provided yet.'}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Inquiries Quick view */}
        <div className="glass-panel p-6 border border-border flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Inbox className="h-5 w-5 text-primary" />
                <span>Recent Messages</span>
              </h2>
              <Link 
                href="/dashboard/messages" 
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>All Messages</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {unreadMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center text-muted gap-2">
                <Mail className="h-8 w-8 text-border" />
                <p className="text-xs font-semibold">Inbox is clear!</p>
                <p className="text-[10px] text-muted/60">No unread client messages.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {unreadMessages.map((msg) => (
                  <div key={msg.id} className="p-3 rounded-lg bg-background/50 border border-border/60 hover:border-primary/20 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate max-w-[120px]">{msg.name}</span>
                      <span className="text-[10px] text-muted">{new Date(msg.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-primary font-semibold truncate mt-1">{msg.subject}</p>
                    <p className="text-[11px] text-muted truncate mt-0.5">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border mt-4">
            <div className="flex justify-between items-center text-xs text-muted bg-background/40 p-2.5 rounded-lg border border-border">
              <span>Public API Server Status</span>
              <span className="flex items-center gap-1 text-primary font-bold">
                <span className="h-2 w-2 rounded-full bg-primary animate-ping"></span>
                <span>Active</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
