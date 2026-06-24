import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard, ManuscriptCard, ActivityFeed, QuickActions, RecentManuscripts, TasksWidget } from '../../components/dashboard/SharedComponents';
import { FileText, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Button } from '../../components/ui/UIComponents';
import { manuscripts } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function AuthorDashboard() {
  const navigate = useNavigate();
  const stats = [
    { title: 'Total Submissions', value: '8', icon: <FileText size={20} />, gradient: '' },
    { title: 'Under Review', value: '3', icon: <Clock size={20} />, gradient: '', change: '+1', changeType: 'up' as const },
    { title: 'Accepted', value: '4', icon: <CheckCircle size={20} />, gradient: '' },
    { title: 'Rejected', value: '1', icon: <XCircle size={20} />, gradient: '' },
  ];

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--rule)] pb-6 mb-6"
        >
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--navy)]">Welcome back, Nurain 👋</h1>
            <p className="text-[14px] text-[var(--ink-muted)] mt-1">Here's what's happening with your manuscripts today.</p>
          </div>
          <Button onClick={() => navigate('/author/submit')}>
            <Plus size={16} className="mr-1" /> New Submission
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </div>

        {/* Activity Feed in place of Chart */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
             <div className="bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[8px] p-8 h-full flex flex-col justify-center items-center text-center">
                 <div className="w-16 h-16 bg-[var(--paper)] rounded-full flex items-center justify-center mb-4 border border-[var(--rule)] text-[var(--navy-mute)]">
                     <FileText size={24} />
                 </div>
                 <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-2">No pending reviews required</h3>
                 <p className="text-[13.5px] text-[var(--ink-muted)] max-w-sm">All your submitted manuscripts are currently processing. You'll receive a notification when an editorial decision or reviewer request is made.</p>
             </div>
          </div>
          <ActivityFeed role="author" />
        </div>

        {/* Manuscripts grid */}
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-[var(--rule)] pb-3">
            <h2 className="font-display font-semibold text-[var(--navy)] text-xl">Active Manuscripts</h2>
            <button onClick={() => navigate('/author/history')} className="text-[13px] font-medium text-[var(--navy)] hover:underline">View all</button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {manuscripts.filter(m => m.author === 'Dr. Sarah Chen' || m.author === 'Prof. James Wilson').slice(0, 3).map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <ManuscriptCard manuscript={m} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <QuickActions role="author" />
          <RecentManuscripts />
          <TasksWidget role="author" />
        </div>
      </div>
    </DashboardLayout>
  );
}
