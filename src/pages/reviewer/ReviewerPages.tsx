import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Textarea, Breadcrumbs, ProgressBar, Tabs, Toast } from '../../components/ui/UIComponents';
import { StatCard, QuickActions } from '../../components/dashboard/SharedComponents';
import { manuscripts } from '../../data/mockData';
import { FileText, Clock, CheckCircle, AlertCircle, Star, Save, Send, MessageSquare, Eye, ThumbsUp, ThumbsDown, HelpCircle, Award, User, Mail, Building } from 'lucide-react';
import { useProfileData } from '../../utils/useProfileData';

// ============ REVIEWER DASHBOARD ============
export function ReviewerDashboard() {
  const stats = [
    { title: 'Active Reviews', value: 3, icon: <FileText size={22} />, gradient: 'from-pink-500 to-rose-500' },
    { title: 'Completed', value: 12, icon: <CheckCircle size={22} />, gradient: 'from-green-500 to-emerald-500' },
    { title: 'Due Soon', value: 2, icon: <Clock size={22} />, gradient: 'from-amber-500 to-orange-500' },
    { title: 'Avg Rating', value: '4.8', icon: <Star size={22} />, gradient: 'from-indigo-500 to-violet-500' },
  ];

  return (
    <DashboardLayout role="reviewer">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Reviewer Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, Nurain. You have 3 active review assignments.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="font-bold text-slate-900 text-lg mb-6">Active Assignments</h3>
              <div className="space-y-4">
                {manuscripts.slice(0, 3).map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center flex-shrink-0">
                      <FileText size={22} className="text-pink-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-slate-900 line-clamp-1">{m.title}</h4>
                      <p className="text-sm text-slate-500">{m.journal} · Due {m.dueDate}</p>
                      <div className="mt-2"><ProgressBar value={65 + i * 10} label="" showValue={false} /></div>
                    </div>
                    <Button size="sm" variant="outline">Continue Review</Button>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <h3 className="font-bold text-slate-900 text-lg mb-4">Reviewer Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">On-time Rate</span>
                  <span className="font-bold text-green-600">92%</span>
                </div>
                <ProgressBar value={92} color="bg-green-500" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Avg Response</span>
                  <span className="font-bold text-slate-900">3 days</span>
                </div>
                <ProgressBar value={30} max={100} />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Editor Rating</span>
                  <span className="font-bold text-amber-600">4.8/5.0</span>
                </div>
              </div>
            </Card>
            <QuickActions />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

// ============ ASSIGNED REVIEWS ============
export function AssignedReviews() {
  const [filter, setFilter] = useState('all');
  return (
    <DashboardLayout role="reviewer">
      <div className="space-y-6">
        <div>
          <Breadcrumbs items={[{ label: 'Reviewer' }, { label: 'Assigned Reviews' }]} />
          <h1 className="text-3xl font-black text-slate-900 mt-2">Assigned Reviews</h1>
        </div>
        <Tabs
          tabs={[
            { id: 'all', label: 'All (3)' },
            { id: 'pending', label: 'Pending (2)' },
            { id: 'completed', label: 'Completed (1)' },
          ]}
          activeTab={filter}
          onChange={setFilter}
        />
        <div className="space-y-4">
          {manuscripts.slice(0, 3).map((m, i) => (
            <Card key={m.id} gradient>
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={i === 0 ? 'amber' : i === 2 ? 'green' : 'indigo'}>
                      {i === 0 ? 'Due Soon' : i === 2 ? 'Completed' : 'In Progress'}
                    </Badge>
                    <span className="text-xs text-slate-400 font-mono">{m.id}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{m.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{m.journal}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-1 text-slate-500"><Clock size={14} /> Due: {m.dueDate}</span>
                    <span className="flex items-center gap-1 text-slate-500"><FileText size={14} /> v{m.version}</span>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <Button variant="outline" size="sm"><Eye size={14} /> View</Button>
                  <Link to={`/reviewer/review/${m.id}`}>
                    <Button size="sm">Start Review</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

// ============ REVIEW FORM ============
export function ReviewForm() {
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [ratings, setRatings] = useState({ novelty: 0, methodology: 0, clarity: 0, significance: 0 });
  const [recommendation, setRecommendation] = useState('');
  const [comments, setComments] = useState('');

  const handleSubmit = () => {
    setToast('Review submitted successfully!');
    setTimeout(() => {
      navigate('/reviewer/assigned');
    }, 1500);
  };

  useEffect(() => {
    setSaved(false);
    const t = setTimeout(() => setSaved(true), 1500);
    return () => clearTimeout(t);
  }, [ratings, recommendation, comments]);

  const ratingLabels = [
    { key: 'novelty', label: 'Novelty / Originality', desc: 'Does the work present new ideas or findings?' },
    { key: 'methodology', label: 'Methodology', desc: 'Are the methods appropriate and well-described?' },
    { key: 'clarity', label: 'Clarity of Presentation', desc: 'Is the manuscript clear and well-organized?' },
    { key: 'significance', label: 'Significance', desc: 'Are the findings significant to the field?' },
  ];

  return (
    <DashboardLayout role="reviewer">
      <div className="max-w-4xl mx-auto space-y-6">
        <Breadcrumbs items={[{ label: 'Reviewer' }, { label: 'Assigned Reviews' }, { label: 'MS-2024-001' }]} />
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black text-slate-900">Review Form</h1>
          <div className="flex items-center gap-2 text-sm">
            <div className={`w-2 h-2 rounded-full ${saved ? 'bg-green-500' : 'bg-amber-500'}`} />
            <span className="text-slate-500">{saved ? 'Auto-saved' : 'Saving...'}</span>
          </div>
        </div>

        <Card>
          <h3 className="font-bold text-slate-900 mb-2">Machine Learning Approaches to Protein Folding Dynamics</h3>
          <p className="text-sm text-slate-500">Dr. Sarah Chen · Journal of Computational Biology · Due: Dec 20, 2024</p>
        </Card>

        {/* Rating sliders */}
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
            <Star size={20} className="text-amber-500" /> Evaluation Criteria
          </h3>
          <div className="space-y-6">
            {ratingLabels.map(r => (
              <div key={r.key}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-semibold text-slate-900">{r.label}</div>
                    <div className="text-sm text-slate-500">{r.desc}</div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(n => (
                      <button
                        key={n}
                        onClick={() => setRatings({ ...ratings, [r.key]: n })}
                        className="p-1"
                      >
                        <Star
                          size={24}
                          className={n <= ratings[r.key as keyof typeof ratings] ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommendation */}
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
            <ThumbsUp size={20} className="text-indigo-600" /> Recommendation
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { value: 'accept', label: 'Accept', icon: <ThumbsUp size={18} />, color: 'from-green-500 to-emerald-500' },
              { value: 'minor', label: 'Minor Revision', icon: <CheckCircle size={18} />, color: 'from-cyan-500 to-teal-500' },
              { value: 'major', label: 'Major Revision', icon: <AlertCircle size={18} />, color: 'from-amber-500 to-orange-500' },
              { value: 'reject', label: 'Reject', icon: <ThumbsDown size={18} />, color: 'from-red-500 to-rose-500' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setRecommendation(opt.value)}
                className={`p-4 rounded-2xl border-2 transition-all text-center ${
                  recommendation === opt.value
                    ? `border-transparent bg-gradient-to-br ${opt.color} text-white shadow-lg`
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex justify-center mb-2">{opt.icon}</div>
                <div className="text-sm font-semibold">{opt.label}</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Comments */}
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
            <MessageSquare size={20} className="text-indigo-600" /> Comments to Author
          </h3>
          <Textarea
            rows={8}
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder="Provide your detailed review comments. Be constructive and specific..."
          />
        </Card>

        {/* Confidential to editor */}
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
            <HelpCircle size={20} className="text-slate-500" /> Confidential Comments to Editor
          </h3>
          <Textarea rows={4} placeholder="These comments will only be visible to the editor..." />
        </Card>

        {/* Checklist */}
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-4">Review Checklist</h3>
          <div className="space-y-3">
            {[
              'The manuscript is within the scope of the journal',
              'The methodology is sound and well-described',
              'The results are clearly presented and supported by data',
              'The conclusions are justified by the findings',
              'The figures and tables are appropriate and clear',
              'There are no concerns about plagiarism or duplicate publication',
              'I have no conflicts of interest to declare',
            ].map((item, i) => (
              <label key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" className="custom-checkbox" />
                <span className="text-sm text-slate-700">{item}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <Button variant="outline"><Save size={16} /> Save Draft</Button>
          <Button glow onClick={handleSubmit}><Send size={16} /> Submit Review</Button>
        </div>
      </div>
      {toast && <Toast message={toast} type="success" visible={!!toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}

// ============ REVIEWER PROFILE ============
export function ReviewerProfile() {
  const { dp, bg } = useProfileData();

  return (
    <DashboardLayout role="reviewer">
      <div className="max-w-4xl mx-auto space-y-6">
        <Breadcrumbs items={[{ label: 'Reviewer' }, { label: 'Profile' }]} />
        <Card className="p-0 overflow-hidden">
          <div className="h-32 overflow-hidden relative">
            <img src={bg || "/images/mj-solutions-bg.jpg"} className="absolute inset-0 w-full h-full object-cover" alt="MJ Solutions" />
            <div className="absolute inset-0 bg-gradient-to-r from-pink-900/70 via-rose-900/70 to-orange-900/70" />
          </div>
          <div className="px-8 pb-8 -mt-12">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden ring-4 ring-white shadow-xl bg-white flex-shrink-0">
                <img src={dp || "/images/profile-photo.jpg"} className="w-full h-full object-contain" alt="Nurain Designs" />
              </div>
              <div className="flex-1 pt-2 sm:pt-14">
                <h1 className="text-2xl font-black text-slate-900">Nurain Designs</h1>
                <p className="text-slate-500">Reviewer · Academic Publishing & Research Infrastructure</p>
              </div>
              <Button variant="outline" size="sm">Edit Profile</Button>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-bold text-slate-900 mb-4">Information</h3>
            <div className="space-y-4">
              {[
                { icon: <Mail size={18} />, label: 'Email', value: 'nurain@research.edu' },
                { icon: <User size={18} />, label: 'ORCID', value: '0000-0003-1234-5678' },
                { icon: <Building size={18} />, label: 'Institution', value: 'Nurain Research Institute' },
                { icon: <Award size={18} />, label: 'H-Index', value: '32' },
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
            <h3 className="font-bold text-slate-900 mb-4">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Machine Learning', 'Computational Biology', 'Protein Folding', 'Bioinformatics', 'Deep Learning'].map(tag => (
                <Badge key={tag} variant="indigo">{tag}</Badge>
              ))}
            </div>
            <h4 className="font-semibold text-slate-700 mb-3">Review Statistics</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Total Reviews', value: 12 },
                { label: 'On-time Rate', value: '92%' },
                { label: 'Avg Response', value: '3 days' },
                { label: 'Editor Rating', value: '4.8★' },
              ].map(s => (
                <div key={s.label} className="p-3 bg-slate-50 rounded-xl text-center">
                  <div className="text-xl font-black gradient-text">{s.value}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
