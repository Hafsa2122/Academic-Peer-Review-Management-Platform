import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Tabs, EmptyState, Breadcrumbs, Toast, Modal, Textarea } from '../../components/ui/UIComponents';
import { ManuscriptCard } from '../../components/dashboard/SharedComponents';
import { manuscripts, statusConfig } from '../../data/mockData';
import { MessageSquare, CheckCircle, XCircle, Mail, Calendar, User, Award, Building } from 'lucide-react';
import { useProfileData } from '../../utils/useProfileData';

// ============ SUBMISSION HISTORY ============
export function SubmissionHistory() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? manuscripts : manuscripts.filter(m => m.status === filter);

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Submission History' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Submission History</h1>
          <p className="text-slate-500">Track all your manuscript submissions and their current status.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'under_review', label: 'Under Review' },
            { key: 'revision_requested', label: 'Revision' },
            { key: 'accepted', label: 'Accepted' },
            { key: 'rejected', label: 'Rejected' },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === f.key ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="📭"
            title="No submissions found"
            description="There are no manuscripts matching the selected filter."
            action={<Button>Submit New Manuscript</Button>}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ManuscriptCard manuscript={m} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// ============ REVISION REQUESTS ============
export function RevisionRequests() {
  const revisions = manuscripts.filter(m => m.status === 'revision_requested');
  const [activeTab, setActiveTab] = useState('pending');
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting revision for manuscript ID:', selectedId);
    setShowModal(false);
    setShowToast(true);
  };

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Revision Requests' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Revision Requests</h1>
          <p className="text-slate-500">Respond to reviewer comments and submit your revised manuscript.</p>
        </div>

        <Tabs
          tabs={[
            { id: 'pending', label: `Pending (${revisions.length})` },
            { id: 'submitted', label: 'Submitted (2)' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {revisions.length === 0 ? (
          <EmptyState icon="✅" title="All caught up!" description="You have no pending revision requests." />
        ) : (
          <div className="space-y-4">
            {revisions.map(m => (
              <Card key={m.id} gradient>
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="amber">{statusConfig[m.status].label}</Badge>
                      <span className="text-xs text-slate-400 font-mono">{m.id}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">{m.title}</h3>
                    <p className="text-sm text-slate-500 mb-4">{m.journal}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><Calendar size={14} /> Due: {m.dueDate}</span>
                      <span className="flex items-center gap-1"><MessageSquare size={14} /> 3 reviewer comments</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">View Comments</Button>
                    <Button onClick={() => { setSelectedId(m.id); setShowModal(true); }}>Submit Revision</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Modal open={showModal} onClose={() => setShowModal(false)} title="Submit Revision">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Revised Manuscript</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">📄</div>
                  <p className="text-slate-600 font-medium">Click to upload or drag and drop</p>
                  <p className="text-sm text-slate-400 mt-1">PDF, DOCX (Max. 50MB)</p>
                </div>
              </div>
              <Textarea 
                label="Response to Reviewers" 
                placeholder="Detail the changes you have made in response to the reviewers' comments..."
                rows={5}
                required
              />
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
              <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button type="submit">Submit Revision</Button>
            </div>
          </form>
        </Modal>

        <Toast 
          message="Revision submitted successfully! The editor will be notified." 
          visible={showToast} 
          onClose={() => setShowToast(false)} 
          type="success"
        />
      </div>
    </DashboardLayout>
  );
}

// ============ DECISION LETTERS ============
export function DecisionLetters() {
  const letters = [
    { id: 'MS-2024-004', title: 'Neural Correlates of Consciousness', decision: 'accepted', date: '2024-12-01', journal: 'Frontiers in Neuroscience' },
    { id: 'MS-2024-005', title: 'Sustainable Battery Technologies', decision: 'rejected', date: '2024-10-15', journal: 'Advanced Energy Materials' },
  ];
  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Decision Letters' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Decision Letters</h1>
        </div>
        <div className="space-y-4">
          {letters.map(l => (
            <Card key={l.id} hover>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  l.decision === 'accepted' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {l.decision === 'accepted' ? <CheckCircle size={28} className="text-green-600" /> : <XCircle size={28} className="text-red-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={l.decision === 'accepted' ? 'green' : 'red'}>{l.decision.toUpperCase()}</Badge>
                    <span className="text-xs text-slate-400 font-mono">{l.id}</span>
                  </div>
                  <h3 className="font-bold text-slate-900">{l.title}</h3>
                  <p className="text-sm text-slate-500">{l.journal} · {l.date}</p>
                </div>
                <Button variant="outline" size="sm">Read Letter</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

// ============ AUTHOR PROFILE ============
export function AuthorProfile() {
  const { dp, bg } = useProfileData();
  
  return (
    <DashboardLayout role="author">
      <div className="max-w-4xl mx-auto space-y-6">
        <Breadcrumbs items={[{ label: 'Author' }, { label: 'Profile' }]} />
        <Card className="p-0 overflow-hidden">
          <div className="h-32 overflow-hidden relative">
            <img src={bg || "/images/mj-solutions-bg.jpg"} className="absolute inset-0 w-full h-full object-cover" alt="MJ Solutions" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/70 via-violet-900/70 to-cyan-900/70" />
          </div>
          <div className="px-8 pb-8 -mt-12">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden ring-4 ring-white shadow-xl bg-white flex-shrink-0">
                <img src={dp || "/images/profile-photo.jpg"} className="w-full h-full object-contain" alt="Nurain Designs" />
              </div>
              <div className="flex-1 pt-2 sm:pt-14">
                <h1 className="text-2xl font-black text-slate-900">Nurain Designs</h1>
                <p className="text-slate-500">Researcher · Academic Publishing & Workflow Systems</p>
              </div>
              <Button variant="outline" size="sm">Edit Profile</Button>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-bold text-slate-900 mb-4">Personal Information</h3>
            <div className="space-y-4">
              {[
                { icon: <Mail size={18} />, label: 'Email', value: 'nurain@research.edu' },
                { icon: <User size={18} />, label: 'ORCID', value: '0000-0003-1234-5678' },
                { icon: <Building size={18} />, label: 'Institution', value: 'Nurain Research Institute' },
                { icon: <Award size={18} />, label: 'H-Index', value: '28' },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500">{f.icon}</div>
                  <div>
                    <div className="text-xs text-slate-500">{f.label}</div>
                    <div className="font-medium text-slate-900">{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-bold text-slate-900 mb-4">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Submissions', value: 8 },
                { label: 'Published', value: 4 },
                { label: 'In Review', value: 3 },
                { label: 'Avg. Review Time', value: '32d' },
              ].map(s => (
                <div key={s.label} className="text-center p-4 bg-slate-50 rounded-2xl">
                  <div className="text-3xl font-black gradient-text">{s.value}</div>
                  <div className="text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
