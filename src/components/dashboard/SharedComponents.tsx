import React from 'react';
import { motion } from 'framer-motion';
import { Card, Badge, ProgressBar } from '../ui/UIComponents';
import { manuscripts, statusConfig, activityFeed } from '../../data/mockData';
import { FileText, Clock, TrendingUp, AlertCircle, Eye, MessageSquare, Plus, PenTool } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ============ ANIMATED NUMBER ============
export const AnimatedNumber: React.FC<{ value: string | number }> = ({ value }) => {
  const [count, setCount] = React.useState<number | string>(0);

  React.useEffect(() => {
    const numValue = Number(value);
    if (isNaN(numValue)) {
      setCount(value);
      return;
    }

    const isDecimal = value.toString().includes('.');
    
    let start = 0;
    const duration = 1500;
    const incrementTime = 30;
    const steps = duration / incrementTime;
    const stepValue = numValue / steps;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= numValue) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? start.toFixed(1) : Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}</>;
};

// ============ STAT CARD ============
interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}
export const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType = 'up', icon }) => (
  <Card className="p-5 border border-[var(--rule-strong)]">
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] shadow-sm">
        {icon}
      </div>
      {change && (
        <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-[4px] border ${
          changeType === 'up' ? 'bg-[var(--green-bg)] text-[var(--green-ink)] border-[#C9C2AE]' : changeType === 'down' ? 'bg-[var(--red-bg)] text-[var(--red-ink)] border-[#E1DCCE]' : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule)]'
        }`}>
          {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'} {change}
        </span>
      )}
    </div>
    <div className="text-3xl font-mono font-semibold text-[var(--navy)] mb-1">
      <AnimatedNumber value={value} />
    </div>
    <div className="text-[12px] font-mono text-[var(--ink-faint)] uppercase tracking-wide border-t border-[var(--rule)] pt-2 mt-2">{title}</div>
  </Card>
);

// ============ MANUSCRIPT CARD ============
export const ManuscriptCard: React.FC<{ manuscript: typeof manuscripts[0] }> = ({ manuscript }) => {
  const navigate = useNavigate();
  // Map internal editorial_check status to 'submitted' for author view
  const isEditorialCheck = manuscript.status === 'editorial_check';
  const displayStatus = isEditorialCheck ? 'submitted' : manuscript.status;
  const status = statusConfig[displayStatus];
  
  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      onClick={() => navigate(`/author/history`)}
      className="bg-[var(--paper-raised)] rounded-[6px] p-5 border border-[var(--rule-strong)] cursor-pointer hover:border-[var(--navy)] transition-all group shadow-sm flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-3">
        <Badge variant={displayStatus === 'accepted' ? 'green' : displayStatus === 'rejected' ? 'red' : displayStatus === 'under_review' ? 'indigo' : displayStatus === 'revision_requested' ? 'amber' : 'slate'}>
          {status.label}
        </Badge>
        <span className="text-[11px] text-[var(--ink-faint)] font-mono tracking-wide">{manuscript.id}</span>
      </div>
      <h3 className="font-display font-semibold text-[var(--navy)] text-[15px] leading-snug mb-2 group-hover:text-[var(--amber-ink)] transition-colors line-clamp-2">{manuscript.title}</h3>
      <p className="text-[12.5px] text-[var(--ink-muted)] mb-4 flex-1">{manuscript.journal}</p>

      {displayStatus === 'under_review' && (
        <div className="mb-4">
          <ProgressBar value={manuscript.reviewsCompleted} max={manuscript.reviewers} label="Reviews" showValue />
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-[var(--rule)] mt-auto">
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-muted)] uppercase tracking-wide">
          <Clock size={12} className="text-[var(--ink-faint)]" />
          <span>Due: {manuscript.dueDate}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--navy)] bg-[var(--paper)] px-2 py-0.5 rounded-[4px] border border-[var(--rule)]">
          <FileText size={12} />
          {manuscript.version > 1 ? `Round ${manuscript.version} Revision` : `v${manuscript.version} Original`}
        </div>
      </div>
    </motion.div>
  );
};

// ============ ACTIVITY FEED ============
export const ActivityFeed: React.FC<{ role?: 'author' | 'editor' | 'reviewer' }> = ({ role: _role = 'editor' }) => (
  <Card className="border-[var(--rule-strong)]">
    <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-4 flex items-center gap-2 border-b border-[var(--rule)] pb-3">
      <TrendingUp size={18} className="text-[var(--navy-mute)]" />
      Recent Activity
    </h3>
    <div className="space-y-4">
      {activityFeed.slice(0, 5).map((a, i) => (
        <motion.div
          key={a.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-start gap-3"
        >
          <div className="w-8 h-8 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[14px] flex-shrink-0 text-[var(--navy)]">{a.icon}</div>
          <div className="flex-1 min-w-0 pt-1">
            <p className="text-[13px] text-[var(--ink)] leading-tight">{a.message}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[11px] font-mono text-[var(--navy)]">{a.manuscript}</span>
              <span className="text-[11px] text-[var(--ink-faint)]">{a.time}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </Card>
);

// ============ QUICK ACTIONS ============
export const QuickActions: React.FC<{ role?: 'author' | 'editor' | 'reviewer' }> = ({ role = 'editor' }) => {
  const navigate = useNavigate();
  
  const authorActions = [
    { label: 'New Submission', icon: <Plus size={18} />, path: '/author/submit' },
    { label: 'My Submissions', icon: <FileText size={18} />, path: '/author/history' },
    { label: 'Revision Requests', icon: <PenTool size={18} />, path: '/author/revisions' },
    { label: 'Author Guidelines', icon: <Eye size={18} />, path: '#' },
  ];
  
  const editorActions = [
    { label: 'View Queue', icon: <Eye size={18} />, path: '/editor/queue' },
    { label: 'Assign Reviewers', icon: <FileText size={18} />, path: '/editor/assign' },
    { label: 'Analytics', icon: <TrendingUp size={18} />, path: '/editor/analytics' },
    { label: 'Journal Settings', icon: <MessageSquare size={18} />, path: '/editor/settings' },
  ];

  const actions = role === 'author' ? authorActions : editorActions;

  return (
    <Card className="border-[var(--rule-strong)]">
      <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-4 border-b border-[var(--rule)] pb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(a => (
          <button
            key={a.label}
            onClick={() => navigate(a.path)}
            className="p-3 rounded-[6px] border border-[var(--rule-strong)] bg-[var(--paper-raised)] hover:border-[var(--navy)] hover:bg-[var(--paper)] transition-all text-left cursor-pointer group flex flex-col items-start gap-2"
          >
            <div className={`w-8 h-8 rounded-[4px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] group-hover:bg-[var(--navy)] group-hover:text-white transition-colors`}>
              {a.icon}
            </div>
            <div className="text-[12.5px] font-medium text-[var(--navy)]">{a.label}</div>
          </button>
        ))}
      </div>
    </Card>
  );
};

// ============ RECENT MANUSCRIPTS LIST ============
export const RecentManuscripts: React.FC = () => (
  <Card className="border-[var(--rule-strong)]">
    <div className="flex items-center justify-between mb-4 border-b border-[var(--rule)] pb-3">
      <h3 className="font-display font-semibold text-[var(--navy)] text-lg">Recent Updates</h3>
      <button className="text-[12px] text-[var(--navy)] font-medium hover:underline">View all</button>
    </div>
    <div className="space-y-3">
      {manuscripts.slice(0, 4).map(m => {
        const isEditorialCheck = m.status === 'editorial_check';
        const displayStatus = isEditorialCheck ? 'submitted' : m.status;
        const status = statusConfig[displayStatus];
        return (
          <div key={m.id} className="flex items-center gap-3 p-2.5 rounded-[6px] border border-transparent hover:border-[var(--rule-strong)] hover:bg-[var(--paper)] transition-colors">
            <div className="w-8 h-8 rounded-[4px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center flex-shrink-0 text-[var(--navy)]">
              <FileText size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-[var(--navy)] text-[13px] truncate">{m.title}</div>
              <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{m.journal}</div>
            </div>
            <Badge variant={displayStatus === 'accepted' ? 'green' : displayStatus === 'rejected' ? 'red' : displayStatus === 'under_review' ? 'indigo' : displayStatus === 'revision_requested' ? 'amber' : 'slate'} className="!text-[10px] uppercase tracking-wide">
              {status.label}
            </Badge>
          </div>
        );
      })}
    </div>
  </Card>
);

// ============ TASKS WIDGET ============
export const TasksWidget: React.FC<{ role?: 'author' | 'editor' | 'reviewer' }> = ({ role = 'editor' }) => {
  const authorTasks = [
    { id: 1, text: 'Submit revision for MS-2024-002', done: false, priority: 'high' },
    { id: 2, text: 'Complete co-author conflict of interest form', done: false, priority: 'high' },
    { id: 3, text: 'Review galley proofs for MS-2024-004', done: true, priority: 'medium' },
  ];
  
  const editorTasks = [
    { id: 1, text: 'Review revision for MS-2024-002', done: false, priority: 'high' },
    { id: 2, text: 'Assign 3rd reviewer for MS-2024-001', done: false, priority: 'high' },
    { id: 3, text: 'Send decision letter for MS-2024-004', done: true, priority: 'medium' },
    { id: 4, text: 'Update journal editorial board', done: false, priority: 'low' },
  ];

  const initialTasks = role === 'author' ? authorTasks : editorTasks;
  const [tasks, setTasks] = React.useState(initialTasks);

  return (
    <Card className="border-[var(--rule-strong)]">
      <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-4 border-b border-[var(--rule)] pb-3">Action Items</h3>
      <div className="space-y-2">
        {tasks.map(t => (
          <div key={t.id} className="flex items-center gap-3 p-2.5 rounded-[6px] hover:bg-[var(--paper)] transition-colors border border-transparent hover:border-[var(--rule)]">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => setTasks(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
              className="w-4 h-4 accent-[var(--navy)] cursor-pointer"
            />
            <span className={`flex-1 text-[13px] ${t.done ? 'line-through text-[var(--ink-faint)]' : 'text-[var(--ink)]'}`}>{t.text}</span>
            {t.priority === 'high' && !t.done && <AlertCircle size={14} className="text-[var(--amber-ink)]" />}
          </div>
        ))}
      </div>
    </Card>
  );
};
