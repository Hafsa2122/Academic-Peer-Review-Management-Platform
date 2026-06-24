import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Breadcrumbs, ProgressBar, Tabs, StatCounter } from '../../components/ui/UIComponents';
import { StatCard, QuickActions } from '../../components/dashboard/SharedComponents';
import { EditProfileModal } from '../../components/shared/WorkableModals';
import { manuscripts } from '../../data/mockData';
import { FileText, Clock, CheckCircle, Star, Eye, Award, User, Mail, Building } from 'lucide-react';
import { useProfileData } from '../../utils/useProfileData';

// ============ REVIEWER DASHBOARD ============
export function ReviewerDashboard() {
  const stats = [
    { title: 'Active Reviews', value: 3, icon: <FileText size={20} />, bg: 'bg-[var(--navy)]', text: 'text-[var(--navy)]' },
    { title: 'Completed', value: 12, icon: <CheckCircle size={20} />, bg: 'bg-[var(--green)]', text: 'text-[var(--green)]' },
    { title: 'Due Soon', value: 2, icon: <Clock size={20} />, bg: 'bg-[var(--amber)]', text: 'text-[var(--amber)]' },
    { title: 'Avg Rating', value: 4.8, decimals: 1, icon: <Star size={20} />, bg: 'bg-[var(--navy-soft)]', text: 'text-[var(--navy-soft)]' },
  ];

  return (
    <DashboardLayout role="reviewer">
      <div className="space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)]">Reviewer Dashboard</h1>
          <p className="text-[14px] text-[var(--ink-muted)] mt-1">Welcome back, Nurain. You have 3 active review assignments.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="p-5">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-[12px] font-mono text-[var(--ink-faint)] uppercase tracking-wide">{s.title}</span>
                    <div className={`w-8 h-8 rounded-[4px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center ${s.text}`}>{s.icon}</div>
                 </div>
                 <div className={`text-3xl font-mono font-medium ${s.text}`}>
                    <StatCounter value={s.value} decimals={s.decimals || 0} />
                 </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Active Assignments</h3>
              <div className="space-y-4">
                {manuscripts.slice(0, 3).map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] hover:border-[var(--navy)] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center flex-shrink-0">
                      <FileText size={18} className="text-[var(--navy)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-[var(--navy)] text-[14px] line-clamp-1">{m.title}</h4>
                      <p className="text-[12.5px] text-[var(--ink-muted)] font-mono mt-1">{m.journal} · DUE {m.dueDate}</p>
                      <div className="mt-3"><ProgressBar value={65 + i * 10} label="" showValue={false} /></div>
                    </div>
                    <Link to={`/reviewer/review/${m.id}`}>
                      <Button size="sm" variant="outline" className="mt-2 sm:mt-0">Continue Review</Button>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Reviewer Stats</h3>
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12.5px] font-medium text-[var(--ink)]">On-time Rate</span>
                    <span className="font-mono text-[12.5px] font-bold text-[var(--green-ink)]">92%</span>
                  </div>
                  <ProgressBar value={92} color="bg-[var(--green)]" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12.5px] font-medium text-[var(--ink)]">Avg Response</span>
                    <span className="font-mono text-[12.5px] font-bold text-[var(--navy)]">3 days</span>
                  </div>
                  <ProgressBar value={30} max={100} />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[var(--rule)]">
                  <span className="text-[12.5px] font-medium text-[var(--ink)]">Editor Rating</span>
                  <span className="font-mono text-[12.5px] font-bold text-[var(--amber-ink)]">4.8/5.0</span>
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

  const assignedMss = manuscripts.slice(0, 3).map((m, i) => {
    const isDueSoon = i === 0;
    const isCompleted = i === 2;
    const variant = isDueSoon ? 'amber' : isCompleted ? 'green' : 'indigo';
    const label = isDueSoon ? 'Due Soon' : isCompleted ? 'Completed' : 'In Progress';
    const statusType = isCompleted ? 'completed' : 'pending';
    return { ...m, variant, label, statusType };
  });

  const filteredMss = assignedMss.filter(m => filter === 'all' || m.statusType === filter);

  return (
    <DashboardLayout role="reviewer">
      <div className="space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Reviewer' }, { label: 'Assigned Reviews' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Assigned Reviews</h1>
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
          {filteredMss.map((m) => (
            <Card key={m.id} className={`border-l-4 border-l-[var(--${m.variant})]`}>
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant={m.variant as any}>{m.label}</Badge>
                    <span className="text-[12px] font-mono text-[var(--ink-faint)]">{m.id}</span>
                  </div>
                  <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{m.title}</h3>
                  <p className="text-[13.5px] text-[var(--ink-muted)] mb-4">{m.journal}</p>
                  <div className="flex flex-wrap gap-4 text-[13px] font-mono text-[var(--ink-muted)]">
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-[var(--ink-faint)]" /> DUE: {m.dueDate}</span>
                    <span className="flex items-center gap-1.5"><FileText size={14} className="text-[var(--ink-faint)]" /> v{m.version}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline"><Eye size={14} /> View</Button>
                  <Link to={`/reviewer/review/${m.id}`}>
                    <Button>Start Review</Button>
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
  const [coi, setCoi] = useState('no'); // 'no' or 'yes'
  const [coiDetail, setCoiDetail] = useState('');
  const [ratings, setRatings] = useState<Record<string, number>>({
    originality: 4,
    methodology: 3,
    clarity: 5,
    significance: 4,
  });
  const [authorComments, setAuthorComments] = useState("The paper addresses an important gap in evaluating hallucination under constrained decoding. The constrained-decoding baselines in Section 4 would benefit from a comparison against beam search with repetition penalty...");
  const [editorComments, setEditorComments] = useState("I'd lean toward major revision rather than reject — the core method is sound, the evaluation just needs broadening.");
  const [recommendation, setRecommendation] = useState('major');

  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState('All changes saved');

  useEffect(() => {
    setSaving(true);
    setLastSaved('Saving…');
    const timer = setTimeout(() => {
      const now = new Date();
      const t = now.toLocaleTimeString('en-GB', { hour12: false });
      setLastSaved('Saved at ' + t);
      setSaving(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [coi, coiDetail, ratings, authorComments, editorComments, recommendation]);

  const wordCount = authorComments.trim().split(/\s+/).filter(Boolean).length;

  const handleSaveAndExit = () => navigate('/reviewer/assigned');
  const handleSubmit = () => navigate('/reviewer/assigned');

  return (
    <div className="lattice-reviewer-portal">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,500;0,600;1,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        
        .lattice-reviewer-portal {
          --navy:#16243F; --navy-soft:#2B3D5C; --navy-mute:#5B6B86;
          --paper:#FAF7F1; --paper-raised:#FFFFFF;
          --rule:#E1DCCE; --rule-strong:#C9C2AE;
          --ink:#211E19; --ink-muted:#6B6457; --ink-faint:#9A937F;
          --amber:#B8762A; --amber-bg:#FBF0DE; --amber-ink:#7A4D16;
          --green:#2C6E49; --green-bg:#E7F2EA; --green-ink:#1C4E33;
          --red:#9C3B3B; --red-bg:#FAEAEA; --red-ink:#6E2424;
          --font-display:'Source Serif 4', Georgia, serif;
          --font-sans:'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-mono:'IBM Plex Mono', 'SF Mono', monospace;
          
          background:var(--paper);
          color:var(--ink);
          font-family:var(--font-sans);
          font-size:14px;
          -webkit-font-smoothing:antialiased;
          min-height: 100vh;
          text-align: left;
        }

        .lattice-reviewer-portal * { box-sizing:border-box; }

        .lattice-reviewer-portal .topbar { position:sticky; top:0; z-index:4; background:var(--paper-raised); border-bottom:1px solid var(--rule); padding:16px 28px; }
        .lattice-reviewer-portal .topbar-inner { max-width:100%; padding: 0 24px; margin:0 auto; display:flex; flex-direction:column; gap:10px; }
        .lattice-reviewer-portal .brand-row { display:flex; align-items:center; justify-content:space-between; }
        .lattice-reviewer-portal .brand { display:flex; align-items:baseline; gap:8px; }
        .lattice-reviewer-portal .brand-mark { width:9px; height:9px; background:var(--amber); transform:rotate(45deg); }
        .lattice-reviewer-portal .brand-name { font-family:var(--font-display); font-style:italic; font-size:17px; color:var(--navy); }
        .lattice-reviewer-portal .ctx { font-size:11.5px; color:var(--ink-muted); }

        .lattice-reviewer-portal .saved { font-size:12px; color:var(--ink-muted); display:flex; align-items:center; gap:6px; font-family:var(--font-mono); }
        .lattice-reviewer-portal .saved::before { content:""; width:6px; height:6px; border-radius:50%; background:var(--green); }
        .lattice-reviewer-portal .saved.saving::before { background:var(--amber); }

        .lattice-reviewer-portal .ms-sig { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; }
        .lattice-reviewer-portal .ms-sig .id { font-family:var(--font-mono); font-size:11.5px; color:var(--ink-faint); }
        .lattice-reviewer-portal .ms-sig h1 { font-family:var(--font-display); font-style:italic; font-weight:500; font-size:18px; margin:3px 0 0; line-height:1.35; }
        .lattice-reviewer-portal .deadline { text-align:right; flex:none; }
        .lattice-reviewer-portal .deadline .k { font-size:10.5px; text-transform:uppercase; letter-spacing:.07em; color:var(--ink-faint); }
        .lattice-reviewer-portal .deadline .v { font-family:var(--font-mono); font-size:13px; color:var(--amber-ink); font-weight:500; }

        .lattice-reviewer-portal .wrap { max-width:100%; margin:0 auto; padding:28px 48px 100px; }

        .lattice-reviewer-portal .card { background:var(--paper-raised); border:1px solid var(--rule); border-radius:10px; padding:26px 28px; margin-bottom:18px; text-align: left; box-shadow: none; }
        .lattice-reviewer-portal .card h2 { font-family:var(--font-display); font-weight:600; font-size:16.5px; margin:0 0 4px; color:var(--navy); }
        .lattice-reviewer-portal .card .hint { font-size:12.5px; color:var(--ink-muted); margin:0 0 18px; }

        .lattice-reviewer-portal .coi-options { display:flex; flex-direction:column; gap:10px; }
        .lattice-reviewer-portal .coi-opt { display:flex; align-items:flex-start; gap:10px; padding:12px 14px; border:1px solid var(--rule-strong); border-radius:8px; cursor:pointer; background:var(--paper); }
        .lattice-reviewer-portal .coi-opt.checked { border-color:var(--navy); background:var(--paper-raised); }
        .lattice-reviewer-portal .coi-opt input { margin-top:2px; accent-color:var(--navy); }
        .lattice-reviewer-portal .coi-opt .t { font-size:13px; font-weight:500; color:var(--navy); }
        .lattice-reviewer-portal .coi-opt .d { font-size:12px; color:var(--ink-muted); margin-top:2px; }
        .lattice-reviewer-portal textarea#coiDetail { width:100%; margin-top:10px; font-family:var(--font-sans); font-size:13px; padding:10px 12px; border:1px solid var(--rule-strong); border-radius:6px; min-height:70px; display:none; background:var(--paper-raised); }
        .lattice-reviewer-portal textarea#coiDetail.show { display:block; }

        .lattice-reviewer-portal .criterion { display:flex; align-items:center; justify-content:space-between; padding:14px 0; border-bottom:1px solid var(--rule); }
        .lattice-reviewer-portal .criterion:last-child { border-bottom:none; }
        .lattice-reviewer-portal .criterion .ct { font-size:13.5px; font-weight:500; color:var(--navy); }
        .lattice-reviewer-portal .criterion .cd { font-size:11.5px; color:var(--ink-muted); margin-top:2px; }
        .lattice-reviewer-portal .scale { display:flex; gap:5px; }
        .lattice-reviewer-portal .scale button { width:30px; height:30px; border-radius:6px; border:1px solid var(--rule-strong); background:var(--paper-raised); font-family:var(--font-mono); font-size:12.5px; color:var(--ink-muted); cursor:pointer; }
        .lattice-reviewer-portal .scale button.sel { background:var(--navy); border-color:var(--navy); color:#fff; }

        .lattice-reviewer-portal textarea.full { width:100%; font-family:var(--font-sans); font-size:13.5px; line-height:1.6; padding:12px 14px; border:1px solid var(--rule-strong); border-radius:7px; background:var(--paper-raised); min-height:130px; resize:vertical; outline:none; }
        .lattice-reviewer-portal textarea.full:focus { border-color:var(--navy); box-shadow:0 0 0 3px rgba(22,36,63,.08); }
        .lattice-reviewer-portal .wordcount { font-size:11px; color:var(--ink-faint); text-align:right; margin-top:6px; font-family:var(--font-mono); }

        .lattice-reviewer-portal .confidential-tag { display:inline-flex; align-items:center; gap:6px; font-size:10.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--amber-ink); background:var(--amber-bg); padding:3px 8px; border-radius:4px; margin-left:8px; border: 1px solid var(--rule); }

        .lattice-reviewer-portal .rec-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; }
        .lattice-reviewer-portal .rec-opt { border:1px solid var(--rule-strong); border-radius:8px; padding:14px 10px; text-align:center; cursor:pointer; background:var(--paper); transition: all 0.1s ease; }
        .lattice-reviewer-portal .rec-opt .dot { width:9px; height:9px; border-radius:50%; margin:0 auto 8px; }
        .lattice-reviewer-portal .rec-opt .t { font-size:12.5px; font-weight:500; color:var(--ink); }
        .lattice-reviewer-portal .rec-opt[data-rec="accept"] .dot { background:var(--green); }
        .lattice-reviewer-portal .rec-opt[data-rec="minor"] .dot { background:var(--amber); }
        .lattice-reviewer-portal .rec-opt[data-rec="major"] .dot { background:var(--amber); opacity:.6; }
        .lattice-reviewer-portal .rec-opt[data-rec="reject"] .dot { background:var(--red); }
        .lattice-reviewer-portal .rec-opt.sel[data-rec="accept"] { border-color:var(--green); background:var(--green-bg); }
        .lattice-reviewer-portal .rec-opt.sel[data-rec="minor"] { border-color:var(--amber); background:var(--amber-bg); }
        .lattice-reviewer-portal .rec-opt.sel[data-rec="major"] { border-color:var(--amber); background:var(--amber-bg); }
        .lattice-reviewer-portal .rec-opt.sel[data-rec="reject"] { border-color:var(--red); background:var(--red-bg); }

        .lattice-reviewer-portal .footer-actions { display:flex; justify-content:flex-end; gap:10px; }
        .lattice-reviewer-portal .btn { font-family:var(--font-sans); font-size:13.5px; padding:11px 20px; border-radius:7px; cursor:pointer; border:1px solid var(--rule-strong); background:var(--paper); color:var(--ink); transition: background-color 0.15s ease; font-weight: 500; }
        .lattice-reviewer-portal .btn.primary { background:var(--navy); border-color:var(--navy); color:#fff; font-weight:600; }
        .lattice-reviewer-portal .btn.primary:hover { background:var(--navy-soft); }

        .lattice-reviewer-portal footer.note { max-width:100%; margin:0 auto; padding:10px 48px 60px; font-size:12px; color:var(--ink-faint); }

        @media (max-width: 768px) {
          .lattice-reviewer-portal .rec-grid { grid-template-columns:repeat(2,1fr); }
          .lattice-reviewer-portal .criterion { flex-direction:column; align-items:flex-start; gap:8px; }
          .lattice-reviewer-portal .deadline { text-align:left; }
          .lattice-reviewer-portal .wrap { padding: 20px; }
        }
      `}</style>

      <div className="topbar">
        <div className="topbar-inner">
          <div className="brand-row">
            <div className="brand">
              <span className="brand-mark"></span>
              <span className="brand-name">Lattice</span>
              <span className="ctx">/ Reviewer</span>
            </div>
            <span className={`saved ${saving ? 'saving' : ''}`} id="savedIndicator">
              {lastSaved}
            </span>
          </div>
          <div className="ms-sig">
            <div>
              <span className="id">MRD-2026-00163 · Meridian — Journal of Computational Linguistics</span>
              <h1>Evaluating Hallucination Rates in Constrained Decoding</h1>
            </div>
            <div className="deadline">
              <div className="k">Due</div>
              <div className="v">21 Jun 2026</div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="card">
          <h2>Conflict of interest</h2>
          <p className="hint">Declare any relationship with the authors before continuing your review.</p>
          <div className="coi-options">
            <label className={`coi-opt ${coi === 'no' ? 'checked' : ''}`}>
              <input type="radio" name="coi" checked={coi === 'no'} onChange={() => setCoi('no')} />
              <div>
                <div className="t">No conflict of interest</div>
                <div className="d">I have no financial, professional, or personal relationship with the authors that could bias this review.</div>
              </div>
            </label>
            <label className={`coi-opt ${coi === 'yes' ? 'checked' : ''}`}>
              <input type="radio" name="coi" checked={coi === 'yes'} onChange={() => setCoi('yes')} />
              <div>
                <div className="t">I have a potential conflict</div>
                <div className="d">Describe the relationship — the editor will decide whether you should continue.</div>
              </div>
            </label>
          </div>
          <textarea
            id="coiDetail"
            className={coi === 'yes' ? 'show' : ''}
            placeholder="Describe the nature of the conflict..."
            value={coiDetail}
            onChange={(e) => setCoiDetail(e.target.value)}
          ></textarea>
        </div>

        <div className="card">
          <h2>Structured criteria</h2>
          <p className="hint">Rate each dimension from 1 (poor) to 5 (excellent).</p>

          {[
            { id: 'originality', label: 'Originality', desc: 'Novelty of the research question and approach' },
            { id: 'methodology', label: 'Methodology', desc: 'Soundness of experimental design and analysis' },
            { id: 'clarity', label: 'Clarity', desc: 'Quality of writing and presentation' },
            { id: 'significance', label: 'Significance', desc: 'Contribution to the field' },
          ].map((c) => (
            <div className="criterion" key={c.id}>
              <div>
                <div className="ct">{c.label}</div>
                <div className="cd">{c.desc}</div>
              </div>
              <div className="scale">
                {[1, 2, 3, 4, 5].map((v) => (
                  <button
                    key={v}
                    className={ratings[c.id] === v ? 'sel' : ''}
                    onClick={() => setRatings({ ...ratings, [c.id]: v })}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Comments to author</h2>
          <p className="hint">Shared with the author alongside the editor's decision.</p>
          <textarea
            className="full"
            id="authorComments"
            value={authorComments}
            onChange={(e) => setAuthorComments(e.target.value)}
          ></textarea>
          <div className="wordcount" id="authorWC">
            {wordCount} words
          </div>
        </div>

        <div className="card">
          <h2>
            Confidential comments<span className="confidential-tag">Editor only</span>
          </h2>
          <p className="hint">Not shared with the author.</p>
          <textarea
            className="full"
            id="editorComments"
            style={{ minHeight: '90px' }}
            value={editorComments}
            onChange={(e) => setEditorComments(e.target.value)}
          ></textarea>
        </div>

        <div className="card">
          <h2>Recommendation</h2>
          <div className="rec-grid">
            {[
              { id: 'accept', label: 'Accept' },
              { id: 'minor', label: 'Minor revision' },
              { id: 'major', label: 'Major revision' },
              { id: 'reject', label: 'Reject' },
            ].map((rec) => (
              <div
                key={rec.id}
                className={`rec-opt ${recommendation === rec.id ? 'sel' : ''}`}
                data-rec={rec.id}
                onClick={() => setRecommendation(rec.id)}
              >
                <div className="dot"></div>
                <div className="t">{rec.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-actions">
          <button className="btn" onClick={handleSaveAndExit}>Save and exit</button>
          <button className="btn primary" onClick={handleSubmit}>Submit review</button>
        </div>
      </div>

      <footer className="note">Reference 3 of 3 — Reviewer workspace. The autosave indicator at top responds to any edit below; scale, recommendation, and COI controls are interactive.</footer>
    </div>
  );
}

// ============ REVIEWER PROFILE ============
export function ReviewerProfile() {
  const { dp, bg } = useProfileData();
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  return (
    <DashboardLayout role="reviewer">
      <EditProfileModal open={editProfileOpen} onClose={() => setEditProfileOpen(false)} role="reviewer" />
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Reviewer' }, { label: 'Profile' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Reviewer Profile</h1>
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
                <p className="text-[14px] text-[var(--ink-muted)]">Reviewer · Academic Publishing & Research Infrastructure</p>
              </div>
              <Button variant="outline" className="mt-4 sm:mt-14" onClick={() => setEditProfileOpen(true)}>Edit Profile</Button>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Information</h3>
            <div className="space-y-5">
              {[
                { icon: <Mail size={16} />, label: 'Email', value: 'nurain@research.edu' },
                { icon: <User size={16} />, label: 'ORCID', value: '0000-0003-1234-5678' },
                { icon: <Building size={16} />, label: 'Institution', value: 'Nurain Research Institute' },
                { icon: <Award size={16} />, label: 'H-Index', value: '32' },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[6px] bg-[var(--paper-raised)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)]">{f.icon}</div>
                  <div>
                    <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-0.5">{f.label}</div>
                    <div className="text-[14px] font-medium text-[var(--ink)]">{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-5 pb-3 border-b border-[var(--rule)]">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {['Machine Learning', 'Computational Biology', 'Protein Folding', 'Bioinformatics', 'Deep Learning'].map(tag => (
                <Badge key={tag} variant="indigo">{tag}</Badge>
              ))}
            </div>
            <h4 className="font-medium text-[14px] text-[var(--navy)] mb-3">Review Statistics</h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Total Reviews', value: 12 },
                { label: 'On-time Rate', value: '92%' },
                { label: 'Avg Response', value: '3 days' },
                { label: 'Editor Rating', value: '4.8★' },
              ].map(s => (
                <div key={s.label} className="p-4 bg-[var(--paper-raised)] border border-[var(--rule)] rounded-[8px] text-center">
                  <div className="text-xl font-mono font-semibold text-[var(--navy)] mb-1">{s.value}</div>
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
