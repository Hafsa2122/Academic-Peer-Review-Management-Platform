import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Breadcrumbs, Toast } from '../../components/ui/UIComponents';
import { SubmissionsChart, StatusDistributionChart, ReviewerPerformanceChart } from '../../components/dashboard/Charts';
import { manuscripts, reviewers } from '../../data/mockData';
import { Search, UserPlus, Users, CheckSquare, Settings as SettingsIcon, Bell, Shield } from 'lucide-react';

// ============ SUBMISSION QUEUE ============
export function SubmissionQueue() {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeMs, setActiveMs] = useState<any>(null);

  const handleBulkAction = (action: string) => {
    if (action === 'assign') {
      navigate('/editor/assign');
    } else {
      setToastMessage(`${action} completed for ${selectedRows.size} manuscript(s)`);
      setTimeout(() => setToastMessage(null), 3000);
      setSelectedRows(new Set());
    }
  };

  const mss = [
    { id: 'MRD-2026-00142', title: 'Sparse Attention Mechanisms for Low-Resource Morphological Parsing', author: 'N. Mokoena, U. Cape Town', date: '11 Apr 2026', status: 'revision', label: 'Revision requested', revs: ['RF', 'JK'], days: '38 days', warn: true },
    { id: 'MRD-2026-00151', title: 'Cross-Lingual Transfer in Tonal Language Speech Recognition', author: 'T. Vermeer, TU Delft', date: '22 Apr 2026', status: 'review', label: 'Under review', revs: ['SM'], days: '27 days', warn: false },
    { id: 'MRD-2026-00159', title: 'Annotation Schema Drift Across Multi-Site Corpora', author: 'H. Lindqvist, Lund Univ.', date: '03 May 2026', status: 'new', label: 'New', revs: [], days: '12 days', warn: false },
    { id: 'MRD-2026-00163', title: 'Evaluating Hallucination Rates in Constrained Decoding', author: 'R. Ferreira, U. Lisbon', date: '06 May 2026', status: 'review', label: 'Under review', revs: ['TO', 'HL', '+1'], days: '9 days', warn: false },
    { id: 'MRD-2026-00104', title: 'Morphology-Aware Tokenization for Agglutinative Languages', author: 'J. Kalinowski, U. Warsaw', date: '02 Feb 2026', status: 'accept', label: 'Accepted', revs: ['NM', 'RF'], days: '—', warn: false },
    { id: 'MRD-2026-00098', title: 'Benchmarking Code-Switch Detection on Noisy Social Text', author: 'S. Mwangi, U. Nairobi', date: '14 Jan 2026', status: 'reject', label: 'Rejected', revs: ['JK'], days: '—', warn: false },
  ];

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(new Set(mss.map(m => m.id)));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (e: React.ChangeEvent<HTMLInputElement> | any, id: string) => {
    e.stopPropagation();
    const newSet = new Set(selectedRows);
    if (e.target?.checked) {
      newSet.add(id);
    } else {
      newSet.delete(id);
    }
    setSelectedRows(newSet);
  };

  const openDrawer = (ms: any) => {
    setActiveMs(ms);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  const statusMap: Record<string, string> = {
    new: 'pill--new',
    review: 'pill--review',
    revision: 'pill--revision',
    accept: 'pill--accept',
    reject: 'pill--reject',
  };

  return (
    <div className="lattice-editorial-dashboard">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,500;0,600;1,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        
        .lattice-editorial-dashboard {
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
          
          background:var(--paper); color:var(--ink); font-family:var(--font-sans); font-size:14px; -webkit-font-smoothing:antialiased;
        }

        .lattice-editorial-dashboard * { box-sizing:border-box; }
        .lattice-editorial-dashboard a { color:inherit; text-decoration:none; }

        .lattice-editorial-dashboard .shell { display:grid; grid-template-columns:240px 1fr; min-height:100vh; text-align: left; }
        .lattice-editorial-dashboard .sidebar { background:var(--navy); color:#E9ECF3; padding:28px 18px; display:flex; flex-direction:column; gap:28px; position:sticky; top:0; height:100vh; z-index: 4;}
        .lattice-editorial-dashboard .brand { display:flex; align-items:baseline; gap:8px; padding:0 6px; }
        .lattice-editorial-dashboard .brand-mark { width:9px; height:9px; background:var(--amber); transform:rotate(45deg); flex:none; }
        .lattice-editorial-dashboard .brand-name { font-family:var(--font-display); font-style:italic; font-size:20px; letter-spacing:.2px; }

        .lattice-editorial-dashboard .role-switch { display:flex; flex-direction:column; gap:4px; padding:10px 6px; border-top:1px solid rgba(255,255,255,.12); border-bottom:1px solid rgba(255,255,255,.12); }
        .lattice-editorial-dashboard .role-label { font-size:10px; text-transform:uppercase; letter-spacing:.12em; color:#8C9AB5; margin-bottom:6px; padding:0 6px; }
        .lattice-editorial-dashboard .role-pill { display:flex; align-items:center; justify-content:space-between; padding:7px 10px; border-radius:5px; font-size:13px; color:#AFB9CC; cursor:default; }
        .lattice-editorial-dashboard .role-pill.active { background:rgba(255,255,255,.1); color:#fff; font-weight:500; }
        .lattice-editorial-dashboard .role-pill .dot { width:6px; height:6px; border-radius:50%; background:#516180; }
        .lattice-editorial-dashboard .role-pill.active .dot { background:var(--amber); }

        .lattice-editorial-dashboard nav.primary { display:flex; flex-direction:column; gap:2px; }
        .lattice-editorial-dashboard .nav-item { padding:8px 10px; border-radius:5px; font-size:13.5px; color:#C2C9D8; cursor:pointer; }
        .lattice-editorial-dashboard .nav-item.active { background:rgba(255,255,255,.08); color:#fff; border-left:2px solid var(--amber); padding-left:8px; }

        .lattice-editorial-dashboard .sidebar-foot { margin-top:auto; display:flex; align-items:center; gap:10px; padding:0 6px; }
        .lattice-editorial-dashboard .avatar { width:28px; height:28px; border-radius:50%; background:var(--navy-soft); border:1px solid rgba(255,255,255,.2); display:flex; align-items:center; justify-content:center; font-size:11px; color:#fff; font-family:var(--font-mono); }
        .lattice-editorial-dashboard .sidebar-foot .who { font-size:12px; line-height:1.3; }
        .lattice-editorial-dashboard .sidebar-foot .who b { display:block; color:#fff; font-weight:500; }
        .lattice-editorial-dashboard .sidebar-foot .who span { color:#8C9AB5; }

        .lattice-editorial-dashboard main { padding:0 0 60px; }
        .lattice-editorial-dashboard .topbar { display:flex; align-items:center; justify-content:space-between; padding:22px 36px; border-bottom:1px solid var(--rule); background:var(--paper-raised); }
        .lattice-editorial-dashboard .topbar h1 { font-family:var(--font-display); font-weight:600; font-size:21px; margin:0; }
        .lattice-editorial-dashboard .topbar .journal { font-size:12.5px; color:var(--ink-muted); margin-top:3px; }
        .lattice-editorial-dashboard .search { display:flex; align-items:center; gap:8px; border:1px solid var(--rule-strong); border-radius:6px; padding:7px 12px; background:var(--paper); width:280px; }
        .lattice-editorial-dashboard .search input { border:none; background:none; outline:none; font-family:var(--font-sans); font-size:13px; width:100%; color:var(--ink); }
        .lattice-editorial-dashboard .search svg { flex:none; opacity:.5; }

        .lattice-editorial-dashboard .content { padding:28px 36px; }

        .lattice-editorial-dashboard .stat-row { display:flex; gap:14px; margin-bottom:24px; }
        .lattice-editorial-dashboard .stat { flex:1; background:var(--paper-raised); border:1px solid var(--rule); border-radius:8px; padding:14px 16px; }
        .lattice-editorial-dashboard .stat .n { font-family:var(--font-display); font-size:26px; font-weight:600; }
        .lattice-editorial-dashboard .stat .l { font-size:11.5px; color:var(--ink-muted); text-transform:uppercase; letter-spacing:.06em; margin-top:2px; }
        .lattice-editorial-dashboard .stat.flag-amber .n { color:var(--amber-ink); }
        .lattice-editorial-dashboard .stat.flag-green .n { color:var(--green-ink); }
        .lattice-editorial-dashboard .stat.flag-red .n { color:var(--red-ink); }

        .lattice-editorial-dashboard .toolbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; }
        .lattice-editorial-dashboard .chips { display:flex; gap:6px; }
        .lattice-editorial-dashboard .chip { font-size:12.5px; padding:6px 12px; border-radius:20px; border:1px solid var(--rule-strong); background:var(--paper-raised); cursor:pointer; color:var(--ink-muted); user-select:none; }
        .lattice-editorial-dashboard .chip.active { background:var(--navy); border-color:var(--navy); color:#fff; }
        .lattice-editorial-dashboard .sort { font-size:12.5px; color:var(--ink-muted); display:flex; align-items:center; gap:6px; }

        .lattice-editorial-dashboard table { width:100%; border-collapse:collapse; background:var(--paper-raised); border:1px solid var(--rule); border-radius:8px; overflow:hidden; }
        .lattice-editorial-dashboard thead th { text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:.07em; color:var(--ink-faint); font-weight:500; padding:11px 14px; border-bottom:1px solid var(--rule); background:#F6F2E9; }
        .lattice-editorial-dashboard tbody td { padding:13px 14px; border-bottom:1px solid var(--rule); font-size:13.5px; vertical-align:middle; }
        .lattice-editorial-dashboard tbody tr:last-child td { border-bottom:none; }
        .lattice-editorial-dashboard tbody tr { cursor:pointer; transition:background .12s; }
        .lattice-editorial-dashboard tbody tr:hover { background:#FBF9F3; }
        .lattice-editorial-dashboard tbody tr.selected { background:#F4EFE0; }

        .lattice-editorial-dashboard .ms-id { font-family:var(--font-mono); font-size:12px; color:var(--ink-muted); }
        .lattice-editorial-dashboard .ms-title { font-weight:500; max-width:320px; }
        .lattice-editorial-dashboard .ms-title .sub { display:block; font-size:12px; color:var(--ink-muted); font-weight:400; margin-top:2px; }

        .lattice-editorial-dashboard .pill { display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:500; padding:4px 10px; border-radius:20px; white-space:nowrap; }
        .lattice-editorial-dashboard .pill::before { content:""; width:6px; height:6px; border-radius:50%; }
        .lattice-editorial-dashboard .pill--new { background:#EDF0F5; color:var(--navy); }
        .lattice-editorial-dashboard .pill--new::before { background:var(--navy-mute); }
        .lattice-editorial-dashboard .pill--review { background:#E4E9F1; color:var(--navy); }
        .lattice-editorial-dashboard .pill--review::before { background:var(--navy); }
        .lattice-editorial-dashboard .pill--revision { background:var(--amber-bg); color:var(--amber-ink); }
        .lattice-editorial-dashboard .pill--revision::before { background:var(--amber); }
        .lattice-editorial-dashboard .pill--accept { background:var(--green-bg); color:var(--green-ink); }
        .lattice-editorial-dashboard .pill--accept::before { background:var(--green); }
        .lattice-editorial-dashboard .pill--reject { background:var(--red-bg); color:var(--red-ink); }
        .lattice-editorial-dashboard .pill--reject::before { background:var(--red); }

        .lattice-editorial-dashboard .stack { display:flex; }
        .lattice-editorial-dashboard .stack .av { width:22px; height:22px; border-radius:50%; background:var(--navy-soft); color:#fff; font-size:9.5px; font-family:var(--font-mono); display:flex; align-items:center; justify-content:center; border:2px solid var(--paper-raised); margin-left:-6px; }
        .lattice-editorial-dashboard .stack .av:first-child { margin-left:0; }

        .lattice-editorial-dashboard .days { font-family:var(--font-mono); font-size:12.5px; color:var(--ink-muted); }
        .lattice-editorial-dashboard .days.warn { color:var(--red-ink); font-weight:500; }

        .lattice-editorial-dashboard td.checkbox { width:36px; }
        .lattice-editorial-dashboard input[type=checkbox] { width:15px; height:15px; accent-color:var(--navy); cursor:pointer; }

        /* bulk action bar */
        .lattice-editorial-dashboard .bulkbar { position:fixed; left:240px; right:0; bottom:0; background:var(--navy); color:#fff; padding:14px 36px; display:none; align-items:center; justify-content:space-between; box-shadow:0 -6px 24px rgba(0,0,0,.18); z-index:10;}
        .lattice-editorial-dashboard .bulkbar.show { display:flex; }
        .lattice-editorial-dashboard .bulkbar .count { font-size:13.5px; }
        .lattice-editorial-dashboard .bulkbar .count b { font-family:var(--font-mono); color:var(--amber); }
        .lattice-editorial-dashboard .bulkbar .actions { display:flex; gap:10px; }
        .lattice-editorial-dashboard .bulkbar button { font-family:var(--font-sans); font-size:13px; border:1px solid rgba(255,255,255,.25); background:rgba(255,255,255,.06); color:#fff; padding:8px 14px; border-radius:6px; cursor:pointer; transition: background-color .15s;}
        .lattice-editorial-dashboard .bulkbar button:hover { background:rgba(255,255,255,.14); }
        .lattice-editorial-dashboard .bulkbar button.primary { background:var(--amber); border-color:var(--amber); color:#2A1A04; font-weight:600; }
        .lattice-editorial-dashboard .bulkbar .clear { background:none; border:none; color:#AFB9CC; text-decoration:underline; cursor:pointer; font-size:12.5px; }

        /* drawer */
        .lattice-editorial-dashboard .scrim { position:fixed; inset:0; background:rgba(20,16,8,.28); opacity:0; pointer-events:none; transition:opacity .18s; z-index:20; }
        .lattice-editorial-dashboard .scrim.show { opacity:1; pointer-events:auto; }
        .lattice-editorial-dashboard .drawer { position:fixed; top:0; right:-420px; width:420px; height:100%; background:var(--paper-raised); box-shadow:-12px 0 32px rgba(0,0,0,.14); transition:right .22s ease; z-index:21; overflow-y:auto; text-align: left; }
        .lattice-editorial-dashboard .drawer.show { right:0; }
        .lattice-editorial-dashboard .drawer-head { padding:24px 24px 18px; border-bottom:1px solid var(--rule); }
        .lattice-editorial-dashboard .ms-sig { display:flex; flex-direction:column; gap:8px; }
        .lattice-editorial-dashboard .ms-sig .id-row { display:flex; align-items:center; justify-content:space-between; }
        .lattice-editorial-dashboard .ms-sig .id { font-family:var(--font-mono); font-size:12px; color:var(--ink-muted); letter-spacing:.02em; }
        .lattice-editorial-dashboard .ms-sig .close { cursor:pointer; color:var(--ink-faint); font-size:18px; border:none; background:none; padding: 0;}
        .lattice-editorial-dashboard .ms-sig h2 { font-family:var(--font-display); font-style:italic; font-size:18px; font-weight:500; line-height:1.35; margin:0; }
        .lattice-editorial-dashboard .drawer-body { padding:20px 24px; display:flex; flex-direction:column; gap:20px; }
        .lattice-editorial-dashboard .field { display:flex; flex-direction:column; gap:4px; }
        .lattice-editorial-dashboard .field .k { font-size:11px; text-transform:uppercase; letter-spacing:.07em; color:var(--ink-faint); }
        .lattice-editorial-dashboard .field .v { font-size:13.5px; }
        .lattice-editorial-dashboard .timeline { display:flex; flex-direction:column; gap:10px; }
        .lattice-editorial-dashboard .tl-item { display:flex; gap:10px; font-size:12.5px; }
        .lattice-editorial-dashboard .tl-item .tdot { width:7px; height:7px; border-radius:50%; background:var(--rule-strong); margin-top:5px; flex:none; }
        .lattice-editorial-dashboard .tl-item.done .tdot { background:var(--green); }
        .lattice-editorial-dashboard .tl-item .tx b { display:block; font-weight:500; }
        .lattice-editorial-dashboard .tl-item .tx span { color:var(--ink-muted); }

        .lattice-editorial-dashboard footer.note { padding:30px 36px; font-size:12px; color:var(--ink-faint); }
      `}</style>

      <div className="shell">
        <aside className="sidebar">
          <div className="brand">
            <span className="brand-mark"></span>
            <span className="brand-name">Lattice</span>
          </div>

          <div className="role-switch">
            <div className="role-label">Workspace</div>
            <div className="role-pill active cursor-pointer" onClick={() => navigate('/editor/dashboard')}><span>Editor — Meridian</span><span className="dot"></span></div>
            <div className="role-pill cursor-pointer" onClick={() => navigate('/author/dashboard')}><span>Author — 2 drafts</span><span className="dot"></span></div>
            <div className="role-pill cursor-pointer" onClick={() => navigate('/reviewer/dashboard')}><span>Reviewer — 1 invite</span><span className="dot"></span></div>
          </div>

          <nav className="primary">
            <div className="nav-item active cursor-pointer" onClick={() => navigate('/editor/queue')}>Submission queue</div>
            <div className="nav-item cursor-pointer" onClick={() => navigate('/editor/assign')}>Assignments</div>
            <div className="nav-item cursor-pointer" onClick={() => navigate('/editor/analytics')}>Decisions</div>
            <div className="nav-item cursor-pointer" onClick={() => { setToastMessage("Review form templates feature is under construction."); setTimeout(() => setToastMessage(null), 3000); }}>Review form templates</div>
            <div className="nav-item cursor-pointer" onClick={() => { setToastMessage("Decision letters feature is under construction."); setTimeout(() => setToastMessage(null), 3000); }}>Decision letters</div>
            <div className="nav-item cursor-pointer" onClick={() => navigate('/editor/settings')}>Journal settings</div>
          </nav>

          <div className="sidebar-foot">
            <div className="avatar">NM</div>
            <div className="who"><b>Naledi Mokoena</b><span>Handling Editor</span></div>
          </div>
        </aside>

        <main>
          <div className="topbar">
            <div>
              <h1>Submission queue</h1>
              <div className="journal">Meridian — Journal of Computational Linguistics</div>
            </div>
            <div className="search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="Search by title, author, or MRD ID" />
            </div>
          </div>

          <div className="content">
            <div className="stat-row">
              <div className="stat"><div className="n">142</div><div className="l">Open submissions</div></div>
              <div className="stat flag-amber"><div className="n">31</div><div className="l">Revision requested</div></div>
              <div className="stat"><div className="n">58</div><div className="l">Awaiting reviewer reply</div></div>
              <div className="stat flag-red"><div className="n">9</div><div className="l">Overdue review</div></div>
            </div>

            <div className="toolbar">
              <div className="chips">
                {['All', 'New', 'Under review', 'Revision requested', 'Accepted', 'Rejected'].map(c => (
                  <div key={c} className={`chip ${activeFilter === c ? 'active' : ''}`} onClick={() => setActiveFilter(c)}>{c}</div>
                ))}
              </div>
              <div className="sort">Sorted by days in stage ↓</div>
            </div>

            <table id="msTable">
              <thead>
                <tr>
                  <th className="checkbox">
                    <input
                      type="checkbox"
                      checked={selectedRows.size === mss.length && mss.length > 0}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th>Manuscript</th>
                  <th>Corresponding author</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Reviewers</th>
                  <th>Days in stage</th>
                </tr>
              </thead>
              <tbody>
                {mss.map((ms) => (
                  <tr
                    key={ms.id}
                    className={selectedRows.has(ms.id) ? 'selected' : ''}
                    onClick={() => openDrawer(ms)}
                  >
                    <td className="checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRows.has(ms.id)}
                        onChange={(e) => handleSelectRow(e, ms.id)}
                        className="rowcheck"
                      />
                    </td>
                    <td>
                      <span className="ms-id">{ms.id}</span>
                      <div className="ms-title">{ms.title}</div>
                    </td>
                    <td>{ms.author}</td>
                    <td>{ms.date}</td>
                    <td><span className={`pill ${statusMap[ms.status]}`}>{ms.label}</span></td>
                    <td>
                      <div className="stack">
                        {ms.revs.map((r, i) => <div key={i} className="av">{r}</div>)}
                      </div>
                    </td>
                    <td className={`days ${ms.warn ? 'warn' : ''}`}>{ms.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <footer className="note">Reference 1 of 3 — Editor workspace. Row click opens the manuscript drawer; checkbox selection triggers bulk actions below.</footer>
        </main>
      </div>

      <div className={`bulkbar ${selectedRows.size > 0 ? 'show' : ''}`} id="bulkbar">
        <div className="count"><b>{selectedRows.size}</b> manuscripts selected</div>
        <div className="actions">
          <button onClick={() => handleBulkAction('assign')}>Assign reviewers</button>
          <button onClick={() => handleBulkAction('Export')}>Export</button>
          <button className="primary" onClick={() => handleBulkAction('Decision')}>Send decision</button>
        </div>
        <button className="clear" onClick={() => setSelectedRows(new Set())}>Clear selection</button>
      </div>

      {toastMessage && <Toast message={toastMessage} type="success" visible={true} onClose={() => setToastMessage(null)} />}

      <div className={`scrim ${drawerOpen ? 'show' : ''}`} onClick={closeDrawer}></div>
      <div className={`drawer ${drawerOpen ? 'show' : ''}`}>
        {activeMs && (
          <>
            <div className="drawer-head">
              <div className="ms-sig">
                <div className="id-row">
                  <span className="id">{activeMs.id}</span>
                  <button className="close" onClick={closeDrawer}>×</button>
                </div>
                <h2>{activeMs.title}</h2>
                <span className={`pill ${statusMap[activeMs.status]}`}>{activeMs.label}</span>
              </div>
            </div>
            <div className="drawer-body">
              <div className="field"><div className="k">Corresponding author</div><div className="v">{activeMs.author}</div></div>
              <div className="field"><div className="k">Assigned reviewers</div><div className="v">{activeMs.revs.join(', ')}</div></div>
              <div className="field">
                <div className="k">Editorial timeline</div>
                <div className="timeline">
                  <div className="tl-item done"><div className="tdot"></div><div className="tx"><b>Submitted</b><span>{activeMs.date}</span></div></div>
                  <div className="tl-item done"><div className="tdot"></div><div className="tx"><b>Reviewers assigned</b><span>15 Apr 2026 — {activeMs.revs.join(', ')}</span></div></div>
                  {activeMs.status === 'revision' && (
                    <>
                      <div className="tl-item done"><div className="tdot"></div><div className="tx"><b>Reviews completed</b><span>06 May 2026</span></div></div>
                      <div className="tl-item done"><div className="tdot"></div><div className="tx"><b>Revision requested</b><span>09 May 2026 — major revision, 6 weeks</span></div></div>
                      <div className="tl-item"><div className="tdot"></div><div className="tx"><b>Resubmission due</b><span>20 Jun 2026</span></div></div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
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
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${selected.includes(r.id) ? 'border-indigo-500 bg-indigo-50' : 'border-transparent bg-slate-50 hover:bg-white hover:border-slate-200'
                    }`}
                  onClick={() => toggleReviewer(r.id)}
                >
                  <input type="checkbox" checked={selected.includes(r.id)} onChange={() => { }} className="custom-checkbox" />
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
