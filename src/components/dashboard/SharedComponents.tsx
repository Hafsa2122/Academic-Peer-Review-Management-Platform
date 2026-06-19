import React from 'react';
import { motion } from 'framer-motion';
import { Card, Badge, ProgressBar } from '../ui/UIComponents';
import { manuscripts, statusConfig, activityFeed } from '../../data/mockData';
import { FileText, Clock, TrendingUp, CheckCircle, AlertCircle, Eye, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ============ STAT CARD ============
interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  gradient: string;
}
export const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType = 'up', icon, gradient }) => (
  <Card hover>
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg`}>
        {icon}
      </div>
      {change && (
        <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
          changeType === 'up' ? 'bg-green-50 text-green-600' : changeType === 'down' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-600'
        }`}>
          {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'} {change}
        </span>
      )}
    </div>
    <div className="text-3xl font-black text-slate-900 mb-1">{value}</div>
    <div className="text-sm text-slate-500 font-medium">{title}</div>
  </Card>
);

// ============ MANUSCRIPT CARD ============
export const ManuscriptCard: React.FC<{ manuscript: typeof manuscripts[0] }> = ({ manuscript }) => {
  const navigate = useNavigate();
  const status = statusConfig[manuscript.status];
  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/author/history`)}
      className="bg-white rounded-2xl p-5 border border-slate-100 cursor-pointer hover:shadow-lg transition-all group"
    >
      <div className="flex items-start justify-between mb-3">
        <Badge variant={manuscript.status === 'accepted' ? 'green' : manuscript.status === 'rejected' ? 'red' : manuscript.status === 'under_review' ? 'indigo' : 'amber'}>
          {status.label}
        </Badge>
        <span className="text-xs text-slate-400 font-mono">{manuscript.id}</span>
      </div>
      <h3 className="font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">{manuscript.title}</h3>
      <p className="text-sm text-slate-500 mb-4">{manuscript.journal}</p>

      {manuscript.status === 'under_review' && (
        <div className="mb-4">
          <ProgressBar value={manuscript.reviewsCompleted} max={manuscript.reviewers} label="Reviews" showValue />
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={14} />
          <span>Due: {manuscript.dueDate}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <FileText size={14} />
          v{manuscript.version}
        </div>
      </div>
    </motion.div>
  );
};

// ============ ACTIVITY FEED ============
export const ActivityFeed: React.FC = () => (
  <Card>
    <h3 className="font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
      <TrendingUp size={20} className="text-indigo-600" />
      Recent Activity
    </h3>
    <div className="space-y-4">
      {activityFeed.slice(0, 6).map((a, i) => (
        <motion.div
          key={a.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-start gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-lg flex-shrink-0">{a.icon}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-slate-700">{a.message}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono text-indigo-600 font-semibold">{a.manuscript}</span>
              <span className="text-xs text-slate-400">{a.time}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </Card>
);

// ============ QUICK ACTIONS ============
export const QuickActions: React.FC = () => {
  const navigate = useNavigate();
  const actions = [
    { label: 'New Submission', icon: <FileText size={20} />, color: 'from-indigo-500 to-violet-500', path: '/author/submit' },
    { label: 'View Queue', icon: <Eye size={20} />, color: 'from-cyan-500 to-teal-500', path: '/editor/queue' },
    { label: 'My Reviews', icon: <CheckCircle size={20} />, color: 'from-pink-500 to-rose-500', path: '/reviewer/assigned' },
    { label: 'Messages', icon: <MessageSquare size={20} />, color: 'from-amber-500 to-orange-500', path: '#' },
  ];
  return (
    <Card>
      <h3 className="font-bold text-slate-900 text-lg mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(a => (
          <motion.button
            key={a.label}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(a.path)}
            className="p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all text-left cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center text-white mb-3 group-hover:shadow-lg transition-shadow`}>
              {a.icon}
            </div>
            <div className="text-sm font-semibold text-slate-900">{a.label}</div>
          </motion.button>
        ))}
      </div>
    </Card>
  );
};

// ============ RECENT MANUSCRIPTS LIST ============
export const RecentManuscripts: React.FC = () => (
  <Card>
    <div className="flex items-center justify-between mb-6">
      <h3 className="font-bold text-slate-900 text-lg">Recent Manuscripts</h3>
      <button className="text-sm text-indigo-600 font-semibold hover:underline">View all</button>
    </div>
    <div className="space-y-3">
      {manuscripts.slice(0, 4).map(m => {
        const status = statusConfig[m.status];
        return (
          <div key={m.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 flex items-center justify-center flex-shrink-0">
              <FileText size={18} className="text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 text-sm truncate">{m.title}</div>
              <div className="text-xs text-slate-500">{m.author} · {m.journal}</div>
            </div>
            <Badge variant={m.status === 'accepted' ? 'green' : m.status === 'rejected' ? 'red' : m.status === 'under_review' ? 'indigo' : 'amber'}>
              {status.label}
            </Badge>
          </div>
        );
      })}
    </div>
  </Card>
);

// ============ TASKS WIDGET ============
export const TasksWidget: React.FC = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: 'Review revision for MS-2024-002', done: false, priority: 'high' },
    { id: 2, text: 'Assign 3rd reviewer for MS-2024-001', done: false, priority: 'high' },
    { id: 3, text: 'Send decision letter for MS-2024-004', done: true, priority: 'medium' },
    { id: 4, text: 'Update journal editorial board', done: false, priority: 'low' },
  ]);
  return (
    <Card>
      <h3 className="font-bold text-slate-900 text-lg mb-6">Tasks</h3>
      <div className="space-y-2">
        {tasks.map(t => (
          <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => setTasks(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
              className="custom-checkbox"
            />
            <span className={`flex-1 text-sm ${t.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t.text}</span>
            {t.priority === 'high' && <AlertCircle size={14} className="text-red-500" />}
          </div>
        ))}
      </div>
    </Card>
  );
};
