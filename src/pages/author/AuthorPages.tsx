import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Tabs, EmptyState, Breadcrumbs, Toast, Textarea } from '../../components/ui/UIComponents';
import { EditProfileModal } from '../../components/shared/WorkableModals';
import { ManuscriptCard } from '../../components/dashboard/SharedComponents';
import { manuscripts, statusConfig } from '../../data/mockData';
import { MessageSquare, CheckCircle, XCircle, Mail, Calendar, User, Building, ArrowLeft, Send, FileText } from 'lucide-react';
import { useProfileData } from '../../utils/useProfileData';

// ============ SUBMISSION HISTORY ============
export function SubmissionHistory() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = manuscripts
    .filter(m => filter === 'all' || m.status === filter || (filter === 'under_review' && m.status === 'editorial_check'))
    .filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()) || m.id.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime();
      if (sortBy === 'oldest') return new Date(a.submittedDate).getTime() - new Date(b.submittedDate).getTime();
      return a.title.localeCompare(b.title);
    });

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Submission History' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Submission History</h1>
          <p className="text-[14px] text-[var(--ink-muted)] mt-1">Track all your manuscript submissions and their current status.</p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Submissions' },
              { key: 'under_review', label: 'Under Review' },
              { key: 'revision_requested', label: 'Revision Requested' },
              { key: 'accepted', label: 'Accepted' },
              { key: 'rejected', label: 'Rejected' },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium transition-colors border ${
                  filter === f.key 
                    ? 'bg-[var(--navy)] text-white border-[var(--navy)]' 
                    : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule-strong)] hover:border-[var(--navy)] hover:text-[var(--navy)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]">🔍</span>
              <input 
                type="text" 
                placeholder="Search manuscripts..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-1.5 text-[12px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)] w-full md:w-48"
              />
            </div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 text-[12px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)] text-[var(--ink)]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="📭"
            title="No submissions found"
            description="There are no manuscripts matching the selected filter."
            action={<Button>Submit New Manuscript</Button>}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
  const submittedRevisions = manuscripts.filter(m => m.version > 1 && m.status !== 'revision_requested');

  const [activeTab, setActiveTab] = useState('pending');
  const [selectedManuscript, setSelectedManuscript] = useState<any>(null);
  const [showToast, setShowToast] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, size: string, type: string}[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    setSelectedManuscript(null);
    setShowToast(true);
  };

  const reviewerComments = [
    { id: 1, text: "The introduction lacks a clear definition of the primary variables. Please operationalize 'cognitive load' in the context of this specific experimental paradigm." },
    { id: 2, text: "Figure 3 is difficult to interpret. The color scale used for the heatmap is not colorblind-friendly and the axes lack proper units. Please revise." },
    { id: 3, text: "The discussion section overstates the implications of the findings. The sample size (N=42) is too small to generalize to the broader population. Please add a limitations paragraph." }
  ];

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Revision Requests' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Revision Requests</h1>
          <p className="text-[14px] text-[var(--ink-muted)] mt-1">Respond to reviewer comments and submit your revised manuscript.</p>
        </div>

        <Tabs
          tabs={[
            { id: 'pending', label: `Pending (${revisions.length})` },
            { id: 'submitted', label: `Submitted (${submittedRevisions.length})` },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'pending' ? (
          revisions.length === 0 ? (
            <EmptyState icon="✅" title="All caught up!" description="You have no pending revision requests." />
          ) : (
            <div className="space-y-4">
              {revisions.map(m => (
                <Card key={m.id} className="border-l-4 border-l-[var(--amber)]">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="amber">{statusConfig[m.status].label}</Badge>
                        <span className="text-[12px] text-[var(--ink-faint)] font-mono">{m.id}</span>
                      </div>
                      <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{m.title}</h3>
                      <p className="text-[13.5px] text-[var(--ink-muted)] mb-4">{m.journal}</p>
                      <div className="flex flex-wrap gap-4 text-[13px] text-[var(--ink-muted)] font-mono">
                        <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[var(--ink-faint)]" /> DUE: {m.dueDate}</span>
                        <span className="flex items-center gap-1.5"><MessageSquare size={14} className="text-[var(--ink-faint)]" /> 3 COMMENTS</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={() => setSelectedManuscript(m)}>Prepare Revision</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-4">
            {submittedRevisions.map(m => (
              <Card key={m.id}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="indigo">Processing</Badge>
                      <span className="text-[12px] text-[var(--ink-faint)] font-mono">{m.id}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{m.title}</h3>
                    <p className="text-[13.5px] text-[var(--ink-muted)] mb-4">{m.journal}</p>
                    <div className="flex flex-wrap gap-4 text-[13px] text-[var(--ink-muted)] font-mono">
                      <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-[var(--green)]" /> SUBMITTED: {m.submittedDate}</span>
                      <span className="flex items-center gap-1.5"><FileText size={14} className="text-[var(--ink-faint)]" /> Round {m.version}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline">View Submission</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Side-by-side Revision UI Modal */}
        <AnimatePresence>
          {selectedManuscript && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed inset-0 z-50 bg-[var(--paper-raised)] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--rule)] bg-[var(--paper)]">
                <div className="flex items-center gap-4">
                  <button onClick={() => setSelectedManuscript(null)} className="p-2 hover:bg-[var(--paper-raised)] rounded-[6px] text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">
                    <ArrowLeft size={20} />
                  </button>
                  <div>
                    <h2 className="font-display font-semibold text-[var(--navy)] text-lg leading-tight">Revise Manuscript</h2>
                    <div className="text-[12px] font-mono text-[var(--ink-faint)]">{selectedManuscript.id}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={() => setSelectedManuscript(null)}>Save Draft</Button>
                  <Button onClick={handleSubmit}><Send size={14} /> Submit Revision</Button>
                </div>
              </div>

              <div className="flex-1 flex overflow-hidden">
                {/* Left Side: Reviewer Comments */}
                <div className="w-1/2 border-r border-[var(--rule)] bg-[var(--paper)] overflow-y-auto p-8">
                  <h3 className="font-display text-xl font-semibold text-[var(--navy)] mb-6 flex items-center gap-2">
                    <MessageSquare size={20} className="text-[var(--amber)]" />
                    Reviewer Comments
                  </h3>
                  
                  <div className="space-y-6">
                    {reviewerComments.map((comment, i) => (
                      <div key={comment.id} className="bg-[var(--paper-raised)] border border-[var(--rule)] p-5 rounded-[8px]">
                        <div className="text-[11px] font-mono font-bold text-[var(--ink-faint)] mb-2 uppercase tracking-wide">Comment {i+1}</div>
                        <p className="text-[14px] text-[var(--ink)] leading-relaxed font-sans">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Author Responses & File Upload */}
                <div className="w-1/2 bg-[var(--paper-raised)] overflow-y-auto p-8">
                  <h3 className="font-display text-xl font-semibold text-[var(--navy)] mb-6 flex items-center gap-2">
                    <FileText size={20} className="text-[var(--green)]" />
                    Your Responses & Files
                  </h3>

                  <div className="space-y-8">
                    {/* File Upload Area */}
                    <div className="bg-[var(--paper)] border border-[var(--rule-strong)] p-6 rounded-[8px]">
                       <h4 className="font-medium text-[14px] text-[var(--navy)] mb-4">Revised Manuscript File</h4>
                       {uploadedFiles.length === 0 ? (
                         <div 
                           className="border-2 border-dashed border-[var(--rule-strong)] rounded-[6px] p-8 text-center hover:bg-[var(--paper-raised)] transition-colors cursor-pointer"
                           onClick={() => fileInputRef.current?.click()}
                         >
                          <input 
                            type="file" 
                            multiple 
                            className="hidden"
                            ref={fileInputRef}
                            onChange={(e) => {
                              const selectedFiles = e.target.files;
                              if (selectedFiles && selectedFiles.length > 0) {
                                const newFiles = Array.from(selectedFiles).map(f => {
                                  const hasExt = f.name.includes('.');
                                  const ext = hasExt ? f.name.split('.').pop()?.toUpperCase() || 'FILE' : 'FILE';
                                  const size = f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.round(f.size / 1024)} KB`;
                                  return { type: ext, name: f.name, size };
                                });
                                setUploadedFiles(prev => [...prev, ...newFiles]);
                                e.target.value = '';
                              }
                            }}
                          />
                          <div className="w-10 h-10 bg-[var(--navy-soft)] text-white rounded-[6px] flex items-center justify-center mx-auto mb-3">📄</div>
                          <p className="text-[14px] font-medium text-[var(--navy)]">Click to upload or drag and drop</p>
                          <p className="text-[12px] text-[var(--ink-faint)] mt-1">PDF, DOCX (Max. 50MB)</p>
                        </div>
                       ) : (
                         <div className="space-y-2">
                           {uploadedFiles.map((f, i) => (
                             <div key={i} className="flex items-center gap-4 p-3 border border-[var(--rule)] rounded-[6px] bg-[var(--paper-raised)]">
                               <span className="font-mono text-[11px] bg-[#EFEAE0] px-2 py-0.5 rounded-[4px] text-[var(--ink-muted)]">{f.type}</span>
                               <span className="flex-1 text-[14px]">{f.name}</span>
                               <span className="font-mono text-[12px] text-[var(--ink-faint)]">{f.size}</span>
                               <button className="text-[var(--ink-faint)] hover:text-[var(--red)] transition-colors" onClick={() => setUploadedFiles(uploadedFiles.filter((_, idx) => idx !== i))}>
                                 <XCircle size={16} />
                               </button>
                             </div>
                           ))}
                           <button 
                             className="text-[12.5px] text-[var(--navy)] hover:underline mt-2 inline-block"
                             onClick={() => fileInputRef.current?.click()}
                           >
                             + Upload another file
                           </button>
                           <input 
                            type="file" 
                            multiple 
                            className="hidden"
                            ref={fileInputRef}
                            onChange={(e) => {
                              const selectedFiles = e.target.files;
                              if (selectedFiles && selectedFiles.length > 0) {
                                const newFiles = Array.from(selectedFiles).map(f => {
                                  const hasExt = f.name.includes('.');
                                  const ext = hasExt ? f.name.split('.').pop()?.toUpperCase() || 'FILE' : 'FILE';
                                  const size = f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.round(f.size / 1024)} KB`;
                                  return { type: ext, name: f.name, size };
                                });
                                setUploadedFiles(prev => [...prev, ...newFiles]);
                                e.target.value = '';
                              }
                            }}
                          />
                         </div>
                       )}
                    </div>

                    {/* Point-by-point responses */}
                    <div className="space-y-6">
                      <h4 className="font-medium text-[14px] text-[var(--navy)]">Point-by-Point Responses</h4>
                      {reviewerComments.map((comment, i) => (
                        <div key={comment.id} className="space-y-2">
                          <label className="text-[12px] font-mono text-[var(--ink-muted)]">Response to Comment {i+1}</label>
                          <Textarea 
                            placeholder={`Detail the changes made in response to comment ${i+1}...`}
                            rows={3}
                            className="bg-[var(--paper)]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedLetter, setSelectedLetter] = useState<any>(null);

  const letters = [
    { id: 'MS-2024-004', title: 'Neural Correlates of Consciousness', decision: 'accepted', date: '2024-12-01', journal: 'Frontiers in Neuroscience', content: 'Dear Dr. Patel,\n\nWe are pleased to inform you that your manuscript, "Neural Correlates of Consciousness in Meditation", has been accepted for publication in Frontiers in Neuroscience.\n\nThank you for submitting your excellent work to our journal.\n\nSincerely,\nEditorial Board\nFrontiers in Neuroscience' },
    { id: 'MS-2024-005', title: 'Sustainable Battery Technologies', decision: 'rejected', date: '2024-10-15', journal: 'Advanced Energy Materials', content: 'Dear Dr. Santos,\n\nThank you for submitting your manuscript to Advanced Energy Materials. After careful review, we regret to inform you that we cannot accept it for publication at this time.\n\nWe appreciate the opportunity to review your work and wish you success in submitting it elsewhere.\n\nSincerely,\nEditorial Board\nAdvanced Energy Materials' },
  ];

  const filteredLetters = letters
    .filter(l => l.title.toLowerCase().includes(searchQuery.toLowerCase()) || l.id.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
      return a.title.localeCompare(b.title);
    });

  return (
    <DashboardLayout role="author">
      <div className="space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Author' }, { label: 'Decision Letters' }]} />
            <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Decision Letters</h1>
            <p className="text-[14px] text-[var(--ink-muted)] mt-1">Read final decisions and editor feedback on your submissions.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]">🔍</span>
              <input 
                type="text" 
                placeholder="Search letters..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-1.5 text-[12px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)] w-full md:w-48"
              />
            </div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 text-[12px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)] text-[var(--ink)]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>

        {filteredLetters.length === 0 ? (
          <EmptyState icon="📭" title="No letters found" description="You have no decision letters matching your search." />
        ) : (
          <div className="space-y-4">
            {filteredLetters.map(l => (
              <Card key={l.id} hover>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className={`w-12 h-12 rounded-[6px] flex items-center justify-center border ${
                    l.decision === 'accepted' ? 'bg-[#E7F2EA] border-[#C9C2AE]' : 'bg-[#FAEAEA] border-[#E1DCCE]'
                  }`}>
                    {l.decision === 'accepted' ? <CheckCircle size={24} className="text-[#1C4E33]" /> : <XCircle size={24} className="text-[#6E2424]" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge variant={l.decision === 'accepted' ? 'green' : 'red'}>{l.decision.toUpperCase()}</Badge>
                      <span className="text-[12px] text-[var(--ink-faint)] font-mono">{l.id}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{l.title}</h3>
                    <p className="text-[13px] text-[var(--ink-muted)]">{l.journal} · <span className="font-mono">{l.date}</span></p>
                  </div>
                  <Button variant="outline" onClick={() => setSelectedLetter(l)}>Read Letter</Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Letter Reading Modal */}
        <AnimatePresence>
          {selectedLetter && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#211E19]/60 flex items-center justify-center p-4"
              onClick={() => setSelectedLetter(null)}
            >
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                onClick={e => e.stopPropagation()}
                className="bg-[var(--paper)] rounded-[12px] shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-[var(--rule-strong)]"
              >
                <div className="p-6 border-b border-[var(--rule)] flex justify-between items-start bg-[var(--paper-raised)]">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={selectedLetter.decision === 'accepted' ? 'green' : 'red'}>{selectedLetter.decision.toUpperCase()}</Badge>
                      <span className="text-[12px] text-[var(--ink-faint)] font-mono">{selectedLetter.id}</span>
                    </div>
                    <h2 className="font-display font-semibold text-[var(--navy)] text-xl">{selectedLetter.title}</h2>
                    <p className="text-[13px] text-[var(--ink-muted)] mt-1">{selectedLetter.journal} · {selectedLetter.date}</p>
                  </div>
                  <button onClick={() => setSelectedLetter(null)} className="text-[var(--ink-muted)] hover:text-[var(--navy)] p-1">
                    <XCircle size={24} />
                  </button>
                </div>
                <div className="p-8 overflow-y-auto">
                  <div className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-[var(--ink)]">
                    {selectedLetter.content}
                  </div>
                </div>
                <div className="p-4 border-t border-[var(--rule)] bg-[var(--paper-raised)] flex justify-end">
                  <Button variant="outline" onClick={() => setSelectedLetter(null)}>Close</Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}

// ============ ANIMATED NUMBER ============
function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const incrementTime = 30;
    const steps = duration / incrementTime;
    const stepValue = value / steps;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}</>;
}

// ============ AUTHOR PROFILE ============
export function AuthorProfile() {
  const { dp, bg } = useProfileData();
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  
  return (
    <DashboardLayout role="author">
      <EditProfileModal open={editProfileOpen} onClose={() => setEditProfileOpen(false)} role="author" />
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Author' }, { label: 'Profile' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Author Profile</h1>
        </div>

        <Card className="p-0 overflow-hidden border-[var(--rule)]">
          <div className="h-32 bg-[var(--navy)] relative overflow-hidden">
             {bg && <img src={bg} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50" alt="Cover" />}
          </div>
          <div className="px-8 pb-8 -mt-12 relative z-10">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-[8px] overflow-hidden border-4 border-[var(--paper)] shadow-sm bg-white flex-shrink-0">
                <img src={dp || "/images/profile-photo.jpg"} className="w-full h-full object-cover" alt="Nurain Designs" />
              </div>
              <div className="flex-1 pt-2 sm:pt-14">
                <h1 className="text-2xl font-display font-semibold text-[var(--navy)]">Nurain Designs</h1>
                <p className="text-[14px] text-[var(--ink-muted)]">Researcher · Academic Publishing & Workflow Systems</p>
              </div>
              <Button variant="outline" className="mt-4 sm:mt-14" onClick={() => setEditProfileOpen(true)}>Edit Profile</Button>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Personal Information</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)]"><Mail size={16} /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">Email</div>
                  <div className="text-[14px] font-medium text-[var(--ink)] truncate">nurain@research.edu</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-[6px] bg-[var(--green-bg)] border border-[#C9C2AE] flex items-center justify-center text-[var(--green-ink)]"><User size={16} /></div>
                <div className="flex-1 flex items-center justify-between min-w-0 gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">ORCID iD</div>
                    <div className="text-[14px] font-medium text-[var(--ink)] flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      <span className="truncate">0000-0003-1234-5678</span>
                      <Badge variant="green" className="!text-[10px] shrink-0">Verified via API</Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="text-[12px] py-1 h-auto shrink-0">Sync Profile</Button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center text-[var(--amber-ink)] font-bold text-[18px]">Cr</div>
                <div className="flex-1 flex items-center justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">CrossRef Integration</div>
                    <div className="text-[14px] font-medium text-[var(--ink)] flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      <span className="truncate">DOI Minting Enabled</span>
                      <Badge variant="green" className="!text-[10px] shrink-0">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] font-bold text-[18px]">PM</div>
                <div className="flex-1 flex items-center justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">PubMed Indexing</div>
                    <div className="text-[14px] font-medium text-[var(--ink)] flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      <span className="truncate">Automated Deposit</span>
                      <Badge variant="green" className="!text-[10px] shrink-0">Connected</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)]"><Building size={16} /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">Institution</div>
                  <div className="text-[14px] font-medium text-[var(--ink)] truncate">Nurain Research Institute</div>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Publication Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Accepted', value: 4 },
                { label: 'CrossRef DOIs', value: 3 },
                { label: 'PubMed Indexed', value: 2 },
                { label: 'H-Index', value: 28 },
              ].map(s => (
                <div key={s.label} className="text-center p-5 bg-[var(--paper-raised)] border border-[var(--rule)] rounded-[8px]">
                  <div className="text-3xl font-mono font-semibold text-[var(--navy)] mb-1">
                    <AnimatedNumber value={s.value} />
                  </div>
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
