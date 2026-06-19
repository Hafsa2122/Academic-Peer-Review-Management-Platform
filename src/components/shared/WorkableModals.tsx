import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Modal, Button, Input, Textarea, Toast, Badge } from '../ui/UIComponents';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Award, X, Upload } from 'lucide-react';
import { useProfileData } from '../../utils/useProfileData';

// Schedule Demo Modal
export function ScheduleDemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setToast(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1400);
  };

  return (
    <>
      <Modal open={open} onClose={onClose} title="Schedule a Demo">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Full Name" placeholder="Nurain Designs" required />
              <Input label="Email" type="email" placeholder="nurain@research.edu" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Journal / Institution</label>
                <input className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white" placeholder="Nurain Research Institute" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Role</label>
                <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white">
                  <option>Editor-in-Chief</option>
                  <option>Associate Editor</option>
                  <option>Author</option>
                  <option>Reviewer</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Preferred Date</label>
              <input type="date" className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white" required />
            </div>
            <Textarea label="What would you like to discuss?" placeholder="We're interested in migrating from ScholarOne..." rows={3} />
            <Button type="submit" className="w-full" glow>Request Demo <Calendar size={16} /></Button>
          </form>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Thank you!</h3>
            <p className="text-slate-600">Our team will contact you within 24 hours.</p>
          </div>
        )}
      </Modal>
      <Toast message="Demo request submitted! We'll reach out soon." type="success" visible={toast} onClose={() => setToast(false)} />
    </>
  );
}

// Profile Edit Modal with DP Upload
export function EditProfileModal({ open, onClose, role }: { open: boolean; onClose: () => void; role: string }) {
  const { dp: savedDp, bg: savedBg, saveProfileData } = useProfileData();
  const [avatar, setAvatar] = useState<string | null>(null);
  const [background, setBackground] = useState<string | null>(null);
  const [toast, setToast] = useState(false);

  React.useEffect(() => {
    if (open) {
      setAvatar(savedDp);
      setBackground(savedBg);
    }
  }, [open, savedDp, savedBg]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleBgFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setBackground(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    saveProfileData(avatar, background);
    setToast(true);
    setTimeout(onClose, 900);
  };

  return (
    <>
      <Modal open={open} onClose={onClose} title="Edit Profile">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32">
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-4xl font-black overflow-hidden ring-4 ring-white shadow-xl bg-white">
                  {avatar ? <img src={avatar} className="w-full h-full object-contain" /> : 'ND'}
                </div>
                <label className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow-lg border cursor-pointer hover:bg-slate-50">
                  <Upload size={20} className="text-indigo-600" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
                </label>
                {avatar && (
                  <button type="button" onClick={() => setAvatar(null)} className="absolute -top-1 -right-1 bg-white p-1.5 rounded-full shadow-lg border cursor-pointer text-red-500 hover:bg-red-50" title="Clear photo">
                    <X size={16} />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-3 text-center">Profile Photo</p>
            </div>

            <div className="flex flex-col items-center flex-1 w-full">
              <div className="relative w-full h-32">
                <div className="w-full h-32 rounded-3xl bg-slate-100 flex items-center justify-center overflow-hidden ring-4 ring-white shadow-xl">
                  {background ? (
                    <img src={background} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-slate-400 text-sm">No Cover</div>
                  )}
                </div>
                <label className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg border cursor-pointer hover:bg-slate-50">
                  <Upload size={20} className="text-indigo-600" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleBgFile} />
                </label>
                {background && (
                  <button type="button" onClick={() => setBackground(null)} className="absolute -top-2 -right-2 bg-white p-1.5 rounded-full shadow-lg border cursor-pointer text-red-500 hover:bg-red-50" title="Clear cover">
                    <X size={16} />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-3 text-center">Cover Image</p>
            </div>
          </div>

          <div className="grid gap-4">
            <Input label="Full Name" defaultValue="Nurain Designs" />
            <Input label="Email" defaultValue="nurain@research.edu" />
            <Input label="Institution" defaultValue="Nurain Research Institute" />
            <Input label="ORCID" defaultValue="0000-0003-1234-5678" />
          </div>

          <Button onClick={handleSave} className="w-full" glow>Save Changes</Button>
        </div>
      </Modal>
      <Toast message="Profile updated successfully!" type="success" visible={toast} onClose={() => setToast(false)} />
    </>
  );
}

// Generic Notification Modal for Bell/Search
export function NotificationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const notifications = [
    { title: 'New review completed', desc: 'Prof. Moore finished review for MS-2024-001', time: '2h ago' },
    { title: 'Revision submitted', desc: 'Dr. Chen uploaded revised manuscript', time: '1d ago' },
    { title: 'Decision letter ready', desc: 'MS-2024-004 accepted for publication', time: '3d ago' },
  ];
  return (
    <Modal open={open} onClose={onClose} title="Notifications">
      <div className="space-y-3">
        {notifications.map((n, i) => (
          <div key={i} className="p-4 bg-slate-50 rounded-2xl flex gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500 flex-shrink-0" />
            <div className="flex-1">
              <div className="font-semibold text-slate-900">{n.title}</div>
              <div className="text-sm text-slate-600">{n.desc}</div>
              <div className="text-xs text-slate-400 mt-1">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}

// Search Modal
export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const results = [
    { id: 'MS-2024-001', title: 'Machine Learning Approaches to Protein Folding', type: 'Manuscript' },
    { id: 'Prof. Moore', title: 'Prof. Katherine Moore', type: 'Reviewer' },
    { id: 'JCB', title: 'Journal of Computational Biology', type: 'Journal' },
  ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.id.toLowerCase().includes(query.toLowerCase()));

  return (
    <Modal open={open} onClose={onClose} title="Search">
      <Input placeholder="Search manuscripts, reviewers, journals..." value={query} onChange={e => setQuery(e.target.value)} />
      <div className="mt-4 space-y-2 max-h-80 overflow-auto">
        {results.length > 0 ? results.map(r => (
          <button
            key={r.id}
            onClick={() => { onClose(); navigate('/author/history'); }}
            className="w-full text-left p-4 rounded-2xl hover:bg-slate-50 flex items-center justify-between"
          >
            <div>
              <div className="font-semibold text-slate-900">{r.title}</div>
              <div className="text-sm text-slate-500">{r.id}</div>
            </div>
            <Badge variant="indigo">{r.type}</Badge>
          </button>
        )) : <div className="text-center py-8 text-slate-400">No results found</div>}
      </div>
    </Modal>
  );
}

// Generic Apply Modal (Careers)
export function ApplyModal({ open, onClose, jobTitle }: { open: boolean; onClose: () => void; jobTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Modal open={open} onClose={onClose} title={`Apply for ${jobTitle}`}>
      {!submitted ? (
        <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
          <Input label="Full Name" placeholder="Nurain Designs" />
          <Input label="Email" type="email" placeholder="nurain@research.edu" />
          <Input label="LinkedIn / Portfolio" placeholder="https://linkedin.com/in/nurain" />
          <Textarea label="Why are you interested in this role?" rows={4} placeholder="I have 10+ years experience..." />
          <Button type="submit" className="w-full" glow>Submit Application</Button>
        </form>
      ) : (
        <div className="text-center py-10">
          <Award className="mx-auto mb-4 text-green-500" size={48} />
          <h3 className="text-xl font-bold">Application Submitted!</h3>
          <p className="text-slate-500 mt-2">Thank you. We'll get back to you soon.</p>
        </div>
      )}
    </Modal>
  );
}

// Read Letter Modal
export function DecisionLetterModal({ open, onClose, letter }: { open: boolean; onClose: () => void; letter?: any }) {
  return (
    <Modal open={open} onClose={onClose} title="Decision Letter">
      <div className="prose text-sm text-slate-700 space-y-4">
        <div className="flex justify-between text-xs">
          <span className="font-mono">{letter?.id}</span>
          <span>{letter?.date}</span>
        </div>
        <p>Dear {letter?.author || 'Nurain Designs'},</p>
        <p>After careful consideration by our editorial board and peer reviewers, we are pleased to inform you that your manuscript has been <strong className={letter?.decision === 'accepted' ? 'text-green-600' : 'text-red-600'}>{letter?.decision?.toUpperCase()}</strong> for publication in <em>{letter?.journal}</em>.</p>
        <p>Thank you for your contribution to the scientific community.</p>
        <div className="pt-4 text-right text-sm font-medium">— Editorial Board, {letter?.journal}</div>
        <div className="pt-4 border-t">
          <Button onClick={onClose} className="w-full">Close Letter</Button>
        </div>
      </div>
    </Modal>
  );
}

// Editor Filters Modal
export function EditorFiltersModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Filter Submissions">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-2">Status</label>
          <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white">
            <option>All Statuses</option>
            <option>Under Review</option>
            <option>Accepted</option>
            <option>Rejected</option>
            <option>Needs Revision</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-2">Date Range</label>
          <div className="flex gap-2">
            <input type="date" className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white" />
            <input type="date" className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white" />
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-2">Editor Assignment</label>
          <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white">
            <option>Assigned to Me</option>
            <option>Unassigned</option>
            <option>All Editors</option>
          </select>
        </div>
        <div className="pt-2 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>Clear</Button>
          <Button className="flex-1" glow onClick={onClose}>Apply Filters</Button>
        </div>
      </div>
    </Modal>
  );
}

// Generate Report Modal
export function GenerateReportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setDone(true);
      setTimeout(() => {
        setDone(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <Modal open={open} onClose={onClose} title="Generate Editorial Report">
      {!done ? (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Report Type</label>
            <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white">
              <option>Monthly Performance Summary</option>
              <option>Reviewer Engagement</option>
              <option>Submission Outcomes</option>
              <option>Turnaround Times</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Format</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2"><input type="radio" name="format" defaultChecked /> PDF</label>
              <label className="flex items-center gap-2"><input type="radio" name="format" /> Excel (CSV)</label>
            </div>
          </div>
          <Button className="w-full mt-4" glow onClick={handleGenerate} disabled={generating}>
            {generating ? 'Generating...' : 'Download Report'}
          </Button>
        </div>
      ) : (
        <div className="text-center py-8">
          <Award className="mx-auto mb-4 text-green-500" size={48} />
          <h3 className="text-xl font-bold">Report Generated!</h3>
          <p className="text-slate-500 mt-2">Your download should start automatically.</p>
        </div>
      )}
    </Modal>
  );
}
