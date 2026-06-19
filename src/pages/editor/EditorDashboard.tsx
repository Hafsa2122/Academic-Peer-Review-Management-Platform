import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard, ActivityFeed, TasksWidget } from '../../components/dashboard/SharedComponents';
import { SubmissionsChart, StatusDistributionChart, ReviewerPerformanceChart } from '../../components/dashboard/Charts';
import { Card, Badge, Button, Tabs } from '../../components/ui/UIComponents';
import { manuscripts, reviewers, statusConfig, stats } from '../../data/mockData';
import { Inbox, Users, CheckCircle, Clock, Search, Filter, MoreHorizontal, Eye, UserPlus, TrendingUp, Award } from 'lucide-react';
import { EditorFiltersModal, GenerateReportModal } from '../../components/shared/WorkableModals';

export default function EditorDashboard() {
  const [activeTab, setActiveTab] = useState('queue');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const statCards = [
    { title: 'In Queue', value: stats.submissionsThisMonth, icon: <Inbox size={22} />, gradient: 'from-indigo-500 to-violet-500', change: '+12%', changeType: 'up' as const },
    { title: 'Under Review', value: stats.underReview, icon: <Users size={22} />, gradient: 'from-cyan-500 to-teal-500', change: '+5', changeType: 'up' as const },
    { title: 'Decisions Made', value: stats.decisionsThisMonth, icon: <CheckCircle size={22} />, gradient: 'from-green-500 to-emerald-500' },
    { title: 'Avg. Review Days', value: stats.avgReviewDays, icon: <Clock size={22} />, gradient: 'from-amber-500 to-orange-500', change: '-3d', changeType: 'up' as const },
  ];

  return (
    <DashboardLayout role="editor">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Editor Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage submissions and oversee the editorial process.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setFiltersOpen(true)}><Filter size={16} /> Filters</Button>
            <Button size="sm" glow onClick={() => setReportOpen(true)}><Award size={16} /> Generate Report</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'queue', label: 'Submission Queue', icon: <Inbox size={16} /> },
            { id: 'reviewers', label: 'Reviewer Pool', icon: <Users size={16} /> },
            { id: 'analytics', label: 'Analytics', icon: <TrendingUp size={16} /> },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        <AnimatePresence mode="wait">
          {activeTab === 'queue' && (
            <motion.div key="queue" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              {/* Search + Table */}
              <Card>
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input placeholder="Search manuscripts by title, author, or ID..." className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-0 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Manuscript</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reviewers</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due</th>
                        <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {manuscripts.map((m, i) => {
                        const st = statusConfig[m.status];
                        return (
                          <motion.tr
                            key={m.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="font-semibold text-slate-900 text-sm line-clamp-1 max-w-xs">{m.title}</div>
                              <div className="text-xs text-slate-500">{m.author} · {m.id}</div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant={m.status === 'accepted' ? 'green' : m.status === 'rejected' ? 'red' : m.status === 'under_review' ? 'indigo' : 'amber'}>
                                {st.label}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                                  <Users size={14} className="text-indigo-600" />
                                </div>
                                <span className="text-sm font-medium text-slate-700">{m.reviewsCompleted}/{m.reviewers}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-sm text-slate-600">{m.dueDate}</td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button className="p-2 hover:bg-indigo-50 rounded-lg text-indigo-600"><Eye size={16} /></button>
                                <button className="p-2 hover:bg-green-50 rounded-lg text-green-600"><UserPlus size={16} /></button>
                                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"><MoreHorizontal size={16} /></button>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'reviewers' && (
            <motion.div key="reviewers" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reviewers.map((r, i) => (
                    <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="p-5 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold">{r.avatar}</div>
                        <div className="flex-1">
                          <div className="font-bold text-slate-900">{r.name}</div>
                          <div className="text-sm text-slate-500">{r.affiliation}</div>
                        </div>
                        <Badge variant={r.status === 'available' ? 'green' : r.status === 'busy' ? 'amber' : 'slate'}>{r.status}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {r.expertise.map(e => <span key={e} className="text-xs px-2 py-1 bg-slate-50 rounded-lg text-slate-600">{e}</span>)}
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div><div className="font-bold text-slate-900">{r.hIndex}</div><div className="text-xs text-slate-400">h-index</div></div>
                        <div><div className="font-bold text-slate-900">{r.reviewsCompleted}</div><div className="text-xs text-slate-400">Reviews</div></div>
                        <div><div className="font-bold text-slate-900">{r.avgResponseTime}</div><div className="text-xs text-slate-400">Avg</div></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div key="analytics" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid lg:grid-cols-2 gap-6">
              <SubmissionsChart />
              <StatusDistributionChart />
              <div className="lg:col-span-2"><ReviewerPerformanceChart /></div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><ActivityFeed /></div>
          <TasksWidget />
        </div>
      </div>

      <EditorFiltersModal open={filtersOpen} onClose={() => setFiltersOpen(false)} />
      <GenerateReportModal open={reportOpen} onClose={() => setReportOpen(false)} />
    </DashboardLayout>
  );
}
