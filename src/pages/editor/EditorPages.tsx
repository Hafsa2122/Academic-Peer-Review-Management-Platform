import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Breadcrumbs, ProgressBar } from '../../components/ui/UIComponents';
import { SubmissionsChart, StatusDistributionChart, ReviewerPerformanceChart } from '../../components/dashboard/Charts';
import { manuscripts, reviewers } from '../../data/mockData';
import { Search, Filter, UserPlus, Users, GripVertical, CheckSquare, Settings as SettingsIcon, Bell, Shield } from 'lucide-react';

// ============ SUBMISSION QUEUE (KANBAN) ============
export function SubmissionQueue() {
  const columns = [
    { id: 'new', title: 'New Submissions', color: 'border-slate-200', items: manuscripts.filter(m => m.status === 'submitted' || m.status === 'editorial_check') },
    { id: 'review', title: 'Under Review', color: 'border-indigo-200', items: manuscripts.filter(m => m.status === 'under_review') },
    { id: 'revision', title: 'Revision', color: 'border-amber-200', items: manuscripts.filter(m => m.status === 'revision_requested') },
    { id: 'decision', title: 'Decision Ready', color: 'border-green-200', items: manuscripts.filter(m => m.status === 'accepted' || m.status === 'rejected') },
  ];

  return (
    <DashboardLayout role="editor">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Submission Queue' }]} />
            <h1 className="text-3xl font-black text-slate-900 mt-2">Submission Queue</h1>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input placeholder="Search..." className="pl-9 pr-4 py-2 bg-slate-50 rounded-xl text-sm border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
            </div>
            <Button variant="outline" size="sm"><Filter size={14} /> Filter</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map(col => (
            <div key={col.id} className={`bg-slate-50 rounded-3xl p-4 border-t-4 ${col.color}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">{col.title}</h3>
                <span className="px-2 py-1 bg-white rounded-lg text-xs font-bold text-slate-600 shadow-sm">{col.items.length}</span>
              </div>
              <div className="space-y-3">
                {col.items.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <GripVertical size={14} className="text-slate-300 mt-0.5 flex-shrink-0" />
                      <p className="text-sm font-semibold text-slate-900 line-clamp-2">{m.title}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-slate-500">{m.author}</span>
                      <span className="text-xs font-mono text-slate-400">{m.id}</span>
                    </div>
                    {m.status === 'under_review' && (
                      <div className="mt-3">
                        <ProgressBar value={m.reviewsCompleted} max={m.reviewers} />
                      </div>
                    )}
                  </motion.div>
                ))}
                {col.items.length === 0 && (
                  <div className="text-center py-8 text-sm text-slate-400">No items</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

// ============ ASSIGN REVIEWERS ============
export function AssignReviewers() {
  const [selected, setSelected] = useState<number[]>([]);
  const [manuscriptFilter, setManuscriptFilter] = useState('');

  const toggleReviewer = (id: number) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const pendingReviewManuscripts = manuscripts.filter(m => m.status === 'submitted' || m.status === 'editorial_check' || m.status === 'under_review');

  return (
    <DashboardLayout role="editor">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Assign Reviewers' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Assign Reviewers</h1>
          <p className="text-slate-500">Match manuscripts with qualified reviewers.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Manuscript selection */}
          <Card className="lg:col-span-1">
            <h3 className="font-bold text-slate-900 mb-4">Select Manuscript</h3>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                value={manuscriptFilter}
                onChange={e => setManuscriptFilter(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-xl text-sm border-0 focus:outline-none"
              />
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {pendingReviewManuscripts.map(m => (
                <button
                  key={m.id}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900 line-clamp-2">{m.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="indigo" className="!text-[10px]">{m.id}</Badge>
                    <span className="text-xs text-slate-400">{m.author}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Reviewer matching */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">Suggested Reviewers</h3>
              <Button size="sm" disabled={selected.length === 0}>
                <UserPlus size={14} /> Invite Selected ({selected.length})
              </Button>
            </div>
            <div className="space-y-3">
              {reviewers.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    selected.includes(r.id) ? 'border-indigo-500 bg-indigo-50' : 'border-transparent bg-slate-50 hover:bg-white hover:border-slate-200'
                  }`}
                  onClick={() => toggleReviewer(r.id)}
                >
                  <input type="checkbox" checked={selected.includes(r.id)} onChange={() => {}} className="custom-checkbox" />
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold">{r.avatar}</div>
                  <div className="flex-1">
                    <div className="font-bold text-slate-900">{r.name}</div>
                    <div className="text-sm text-slate-500">{r.affiliation}</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {r.expertise.map(e => <span key={e} className="text-xs px-2 py-0.5 bg-white rounded-full text-slate-600">{e}</span>)}
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-bold text-slate-900">h-index: {r.hIndex}</div>
                    <Badge variant={r.status === 'available' ? 'green' : r.status === 'busy' ? 'amber' : 'slate'}>
                      {r.status}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

// ============ ANALYTICS ============
export function Analytics() {
  return (
    <DashboardLayout role="editor">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Analytics' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Journal Analytics</h1>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Impact Factor', value: '8.4', sub: '+0.6 from last year' },
            { label: 'Acceptance Rate', value: '34%', sub: '124 accepted of 365' },
            { label: 'Avg Days to Decision', value: '28', sub: '↓ 12 days' },
            { label: 'Citation Count', value: '12,847', sub: '+2,341 this year' },
          ].map(s => (
            <Card key={s.label} hover>
              <div className="text-sm text-slate-500 font-medium mb-1">{s.label}</div>
              <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
              <div className="text-xs text-slate-400">{s.sub}</div>
            </Card>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <SubmissionsChart />
          <StatusDistributionChart />
        </div>
        <ReviewerPerformanceChart />
      </div>
    </DashboardLayout>
  );
}

// ============ SETTINGS ============
export function Settings() {
  return (
    <DashboardLayout role="editor">
      <div className="max-w-3xl mx-auto space-y-6">
        <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Settings' }]} />
        <h1 className="text-3xl font-black text-slate-900">Journal Settings</h1>

        {[
          { icon: <SettingsIcon size={20} />, title: 'General', desc: 'Journal name, description, and contact information', fields: ['Journal Name', 'ISSN', 'Publisher', 'Contact Email'] },
          { icon: <Users size={20} />, title: 'Editorial Board', desc: 'Manage editors, associate editors, and board members', fields: ['Editor-in-Chief', 'Associate Editors', 'Editorial Board'] },
          { icon: <CheckSquare size={20} />, title: 'Review Form', desc: 'Configure review criteria and rating scales', fields: ['Review Criteria', 'Rating Scale', 'Checklist Items'] },
          { icon: <Bell size={20} />, title: 'Notifications', desc: 'Email notification preferences and templates', fields: ['Author Notifications', 'Reviewer Reminders', 'Editor Alerts'] },
          { icon: <Shield size={20} />, title: 'Security & Access', desc: 'Manage permissions, SSO, and API access', fields: ['SSO Configuration', 'API Keys', 'IP Whitelist'] },
        ].map(section => (
          <Card key={section.title} hover>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                {section.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 mb-1">{section.title}</h3>
                <p className="text-sm text-slate-500 mb-3">{section.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {section.fields.map(f => <Badge key={f} variant="slate">{f}</Badge>)}
                </div>
              </div>
              <Button variant="ghost" size="sm">Configure</Button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
