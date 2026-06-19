import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard, ManuscriptCard, ActivityFeed, QuickActions, RecentManuscripts, TasksWidget } from '../../components/dashboard/SharedComponents';
import { SubmissionsChart } from '../../components/dashboard/Charts';
import { FileText, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Button } from '../../components/ui/UIComponents';
import { manuscripts } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function AuthorDashboard() {
  const navigate = useNavigate();
  const stats = [
    { title: 'Total Submissions', value: '8', icon: <FileText size={22} />, gradient: 'from-indigo-500 to-violet-500' },
    { title: 'Under Review', value: '3', icon: <Clock size={22} />, gradient: 'from-cyan-500 to-teal-500', change: '+1', changeType: 'up' as const },
    { title: 'Accepted', value: '4', icon: <CheckCircle size={22} />, gradient: 'from-green-500 to-emerald-500' },
    { title: 'Rejected', value: '1', icon: <XCircle size={22} />, gradient: 'from-red-500 to-rose-500' },
  ];

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-black text-slate-900">Welcome back, Nurain 👋</h1>
            <p className="text-slate-500 mt-1">Here's what's happening with your manuscripts today.</p>
          </div>
          <Button glow onClick={() => navigate('/author/submit')}>
            <Plus size={18} /> New Submission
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

        {/* Chart */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SubmissionsChart />
          </div>
          <ActivityFeed />
        </div>

        {/* Manuscripts grid */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Your Manuscripts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {manuscripts.filter(m => m.author === 'Dr. Sarah Chen' || m.author === 'Prof. James Wilson').slice(0, 6).map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <ManuscriptCard manuscript={m} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <QuickActions />
          <RecentManuscripts />
          <TasksWidget />
        </div>
      </div>
    </DashboardLayout>
  );
}
