import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Badge, Button, Breadcrumbs, Toast, Textarea, StatCounter } from '../../components/ui/UIComponents';
import { SubmissionsChart, StatusDistributionChart, ReviewerPerformanceChart } from '../../components/dashboard/Charts';
import { manuscripts, reviewers } from '../../data/mockData';
import { Search, UserPlus, Users, CheckSquare, Settings as SettingsIcon, Bell, Shield, Send, Trash2, Plus, GripVertical, FileText, Eye, Pencil } from 'lucide-react';
import { useEffect } from 'react';

// ============ SUBMISSION QUEUE ============
export function SubmissionQueue() {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeMs, setActiveMs] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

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

  const filteredMss = mss.filter(m => {
    const matchesFilter = activeFilter === 'All' || m.label === activeFilter;
    const matchesSearch = !searchQuery || 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.author.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(new Set(filteredMss.map(m => m.id)));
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
            <div className="nav-item cursor-pointer" onClick={() => navigate('/editor/forms')}>Review form templates</div>
            <div className="nav-item cursor-pointer" onClick={() => navigate('/editor/letters')}>Decision letters</div>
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
              <input 
                type="text" 
                placeholder="Search by title, author, or MRD ID" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="content">
            <div className="stat-row">
              <div className="stat"><div className="n"><StatCounter value={142} /></div><div className="l">Open submissions</div></div>
              <div className="stat flag-amber"><div className="n"><StatCounter value={31} /></div><div className="l">Revision requested</div></div>
              <div className="stat"><div className="n"><StatCounter value={58} /></div><div className="l">Awaiting reviewer reply</div></div>
              <div className="stat flag-red"><div className="n"><StatCounter value={9} /></div><div className="l">Overdue review</div></div>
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
                      checked={selectedRows.size === filteredMss.length && filteredMss.length > 0}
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
                {filteredMss.map((ms) => (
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
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Assign Reviewers' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Assign Reviewers</h1>
          <p className="text-[14px] text-[var(--ink-muted)] mt-1">Match manuscripts with qualified reviewers.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Manuscript selection */}
          <Card className="lg:col-span-1">
            <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-4 pb-3 border-b border-[var(--rule)]">Select Manuscript</h3>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]" size={16} />
              <input
                value={manuscriptFilter}
                onChange={e => setManuscriptFilter(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2.5 bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] text-[13px] text-[var(--ink)] focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)]"
              />
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {pendingReviewManuscripts.map(m => (
                <button
                  key={m.id}
                  className="w-full text-left p-3 rounded-[6px] border border-[var(--rule)] bg-[var(--paper-raised)] hover:border-[var(--navy)] hover:bg-[var(--paper)] transition-colors"
                >
                  <div className="text-[13.5px] font-medium text-[var(--navy)] line-clamp-2">{m.title}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="indigo" className="!text-[10px]">{m.id}</Badge>
                    <span className="text-[12px] text-[var(--ink-muted)]">{m.author}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Reviewer matching */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[var(--rule)]">
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg">Suggested Reviewers</h3>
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
                  className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-[6px] border transition-all cursor-pointer ${
                    selected.includes(r.id) 
                      ? 'border-[var(--navy)] bg-[var(--paper)] shadow-sm' 
                      : 'border-[var(--rule-strong)] bg-[var(--paper-raised)] hover:border-[var(--navy)]'
                  }`}
                  onClick={() => toggleReviewer(r.id)}
                >
                  <input type="checkbox" checked={selected.includes(r.id)} onChange={() => { }} className="custom-checkbox w-4 h-4 accent-[var(--navy)]" />
                  <div className="w-10 h-10 rounded-[6px] bg-[var(--navy)] border border-[var(--navy-soft)] flex items-center justify-center text-white font-mono font-bold text-[14px]">{r.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[var(--navy)] text-[14px]">{r.name}</div>
                    <div className="text-[12.5px] text-[var(--ink-muted)]">{r.affiliation}</div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {r.expertise.map(e => <span key={e} className="text-[11px] font-mono px-2 py-0.5 bg-[var(--paper)] border border-[var(--rule)] rounded-[4px] text-[var(--ink-muted)]">{e}</span>)}
                    </div>
                  </div>
                  <div className="sm:text-right flex items-center justify-between sm:block mt-2 sm:mt-0">
                    <div className="font-mono text-[13px] font-bold text-[var(--navy)] mb-1">h-index: {r.hIndex}</div>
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
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Analytics' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Journal Analytics</h1>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Impact Factor', value: 8.4, decimals: 1, suffix: '', sub: '+0.6 from last year' },
            { label: 'Acceptance Rate', value: 34, suffix: '%', sub: '124 accepted of 365' },
            { label: 'Avg Days to Decision', value: 28, suffix: '', sub: '↓ 12 days' },
            { label: 'Citation Count', value: 12847, suffix: '', sub: '+2,341 this year' },
          ].map(s => (
            <Card key={s.label} className="p-5 border border-[var(--rule-strong)]">
              <div className="text-[12px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-2">{s.label}</div>
              <div className="text-3xl font-mono font-semibold text-[var(--navy)] mb-2">
                <StatCounter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </div>
              <div className="text-[12.5px] text-[var(--ink-muted)] border-t border-[var(--rule)] pt-2">{s.sub}</div>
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
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleConfigure = (title: string) => {
    setToastMsg(`Configuration for '${title}' is not available in this demo.`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <DashboardLayout role="editor">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Settings' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Journal Settings</h1>
        </div>

        <div className="space-y-4">
          {[
            { icon: <SettingsIcon size={20} />, title: 'General', desc: 'Journal name, description, and contact information', fields: ['Journal Name', 'ISSN', 'Publisher', 'Contact Email'] },
            { icon: <Users size={20} />, title: 'Editorial Board', desc: 'Manage editors, associate editors, and board members', fields: ['Editor-in-Chief', 'Associate Editors', 'Editorial Board'] },
            { icon: <CheckSquare size={20} />, title: 'Review Form', desc: 'Configure review criteria and rating scales', fields: ['Review Criteria', 'Rating Scale', 'Checklist Items'] },
            { icon: <Bell size={20} />, title: 'Notifications', desc: 'Email notification preferences and templates', fields: ['Author Notifications', 'Reviewer Reminders', 'Editor Alerts'] },
            { icon: <Shield size={20} />, title: 'Security & Access', desc: 'Manage permissions, SSO, and API access', fields: ['SSO Configuration', 'API Keys', 'IP Whitelist'] },
          ].map(section => (
            <Card key={section.title} className="hover:border-[var(--navy)] transition-colors border-[var(--rule-strong)]">
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] flex-shrink-0">
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{section.title}</h3>
                  <p className="text-[13.5px] text-[var(--ink-muted)] mb-4">{section.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {section.fields.map(f => <Badge key={f} variant="slate" className="!bg-[var(--paper)] !border-[var(--rule)] !text-[var(--ink-faint)]">{f}</Badge>)}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-4 sm:mt-0" onClick={() => handleConfigure(section.title)}>Configure</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <Toast message={toastMsg || ''} visible={!!toastMsg} onClose={() => setToastMsg(null)} type="info" />
    </DashboardLayout>
  );
}

// ============ DECISION LETTER GENERATOR ============
export function DecisionLetterGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState('major_revision');
  const [selectedManuscript, setSelectedManuscript] = useState('MS-2024-002');
  const [letterContent, setLetterContent] = useState('');
  
  const m = manuscripts.find(x => x.id === selectedManuscript) || manuscripts[0];

  const templates: Record<string, { label: string, content: string }> = {
    accept: {
      label: 'Accept Submission',
      content: `Dear ${m.author},\n\nWe are pleased to inform you that your manuscript, "${m.title}", has been accepted for publication in ${m.journal}.\n\nThank you for submitting your excellent work to our journal.\n\nSincerely,\nEditorial Board\n${m.journal}`
    },
    minor_revision: {
      label: 'Minor Revision',
      content: `Dear ${m.author},\n\nYour manuscript, "${m.title}", has been reviewed. The reviewers have recommended publication, but also suggest some minor revisions.\n\nPlease address the reviewers' comments and resubmit within 30 days.\n\nSincerely,\nEditorial Board\n${m.journal}`
    },
    major_revision: {
      label: 'Major Revision',
      content: `Dear ${m.author},\n\nYour manuscript, "${m.title}", has been reviewed. The reviewers have raised substantial concerns that require major revisions.\n\nWe invite you to revise and resubmit your manuscript, addressing all reviewer comments point-by-point.\n\nSincerely,\nEditorial Board\n${m.journal}`
    },
    reject: {
      label: 'Reject',
      content: `Dear ${m.author},\n\nThank you for submitting your manuscript, "${m.title}", to ${m.journal}. After careful review, we regret to inform you that we cannot accept it for publication.\n\nWe appreciate the opportunity to review your work and wish you success in submitting it elsewhere.\n\nSincerely,\nEditorial Board\n${m.journal}`
    }
  };

  useEffect(() => {
    setLetterContent(templates[selectedTemplate].content);
  }, [selectedTemplate, selectedManuscript]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleSend = () => {
    setToastMsg("Decision letter sent successfully.");
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <DashboardLayout role="editor">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="border-b border-[var(--rule)] pb-6 mb-6">
          <Breadcrumbs items={[{ label: 'Editor' }, { label: 'Decision Letters' }]} />
          <h1 className="font-display text-3xl font-semibold text-[var(--navy)] mt-2">Decision Letter Generator</h1>
          <p className="text-[14px] text-[var(--ink-muted)] mt-1">Select a manuscript and a template to draft your decision letter.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Controls Sidebar */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-medium text-[var(--navy)] text-[14px] mb-4">Letter Configuration</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[12px] font-mono text-[var(--ink-muted)] uppercase mb-1 block">Manuscript</label>
                  <select 
                    value={selectedManuscript}
                    onChange={e => setSelectedManuscript(e.target.value)}
                    className="w-full px-3 py-2 text-[13px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]"
                  >
                    {manuscripts.map(ms => (
                      <option key={ms.id} value={ms.id}>{ms.id} - {ms.title.substring(0, 30)}...</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-mono text-[var(--ink-muted)] uppercase mb-1 block">Decision Template</label>
                  <select 
                    value={selectedTemplate}
                    onChange={e => setSelectedTemplate(e.target.value)}
                    className="w-full px-3 py-2 text-[13px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]"
                  >
                    {Object.entries(templates).map(([key, temp]) => (
                      <option key={key} value={key}>{temp.label}</option>
                    ))}
                  </select>
                </div>
                <div className="pt-4 border-t border-[var(--rule)]">
                  <div className="text-[13px] text-[var(--ink-muted)] mb-2">Variables available:</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-mono bg-[var(--paper-raised)] border border-[var(--rule)] px-1.5 py-0.5 rounded-[4px]">{'{author}'}</span>
                    <span className="text-[11px] font-mono bg-[var(--paper-raised)] border border-[var(--rule)] px-1.5 py-0.5 rounded-[4px]">{'{title}'}</span>
                    <span className="text-[11px] font-mono bg-[var(--paper-raised)] border border-[var(--rule)] px-1.5 py-0.5 rounded-[4px]">{'{journal}'}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Letter Editor */}
          <div className="md:col-span-2">
            <Card className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-[var(--rule)]">
                <h3 className="font-medium text-[var(--navy)] text-[14px]">Draft Letter</h3>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setLetterContent(templates[selectedTemplate].content)}>Reset Template</Button>
                  <Button onClick={handleSend}><Send size={14} /> Send Decision</Button>
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <Textarea 
                  value={letterContent}
                  onChange={e => setLetterContent(e.target.value)}
                  className="flex-1 font-mono text-[13px] leading-relaxed resize-none bg-[var(--paper)]"
                  rows={20}
                />
              </div>
            </Card>
          </div>
        </div>
        <Toast message={toastMsg || ''} visible={!!toastMsg} onClose={() => setToastMsg(null)} type="success" />
      </div>
    </DashboardLayout>
  );
}

export function ReviewFormBuilder() {
  const [fields, setFields] = useState<{ id: string; type: string; label: string; required: boolean; options?: string[] }[]>([
    { id: 'f1', type: 'scale', label: 'Methodology & Rigor', required: true, options: ['1 (Poor)', '2', '3', '4', '5 (Excellent)'] },
    { id: 'f2', type: 'scale', label: 'Originality & Contribution', required: true, options: ['1 (Poor)', '2', '3', '4', '5 (Excellent)'] },
    { id: 'f3', type: 'textarea', label: 'General Comments for Authors', required: true },
    { id: 'f4', type: 'textarea', label: 'Confidential Comments to Editor', required: false },
    { id: 'f5', type: 'checkbox', label: 'Are the conclusions adequately supported by the data?', required: true },
  ]);

  const [activeTab, setActiveTab] = useState<'build' | 'preview'>('build');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const addField = (type: string) => {
    const newField = {
      id: `f${Date.now()}`,
      type,
      label: type === 'scale' ? 'New Rating Scale' : type === 'textarea' ? 'New Text Field' : 'New Checkbox',
      required: false,
      options: type === 'scale' ? ['1 (Poor)', '2', '3', '4', '5 (Excellent)'] : undefined
    };
    setFields([...fields, newField]);
  };

  const removeField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  const updateFieldLabel = (id: string, label: string) => {
    setFields(fields.map(f => f.id === id ? { ...f, label } : f));
  };

  const handleSave = () => {
    setToastMsg("Review form template saved successfully!");
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <DashboardLayout role="editor">
      <div className="max-w-4xl mx-auto space-y-6">
        <Breadcrumbs items={[{ label: 'Dashboard' }, { label: 'Review Form Templates' }]} />
        
        <div className="flex justify-between items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--navy)]">Review Form Builder</h1>
            <p className="text-[14px] text-[var(--ink-muted)] mt-1">Design the structured evaluation form that reviewers will fill out.</p>
          </div>
          <div className="flex gap-2">
            <Button variant={activeTab === 'build' ? 'primary' : 'outline'} onClick={() => setActiveTab('build')}>
              <Pencil size={14} /> Build Form
            </Button>
            <Button variant={activeTab === 'preview' ? 'primary' : 'outline'} onClick={() => setActiveTab('preview')}>
              <Eye size={14} /> Preview
            </Button>
            <Button className="!bg-[var(--green)] hover:!bg-[#24593C] !border-[var(--green)] !text-white ml-2" onClick={handleSave}>
              Save Form
            </Button>
          </div>
        </div>

        {activeTab === 'build' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Elements Palette */}
            <div className="md:col-span-1">
              <Card className="p-5 sticky top-24">
                <h3 className="font-medium text-[var(--navy)] text-[14px] mb-4 pb-2 border-b border-[var(--rule)]">Form Elements</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 border border-[var(--rule)] rounded-[6px] bg-[var(--paper-raised)] cursor-pointer hover:border-[var(--navy)] transition-colors" onClick={() => addField('scale')}>
                    <div className="w-8 h-8 rounded bg-[var(--navy)] text-white flex items-center justify-center"><CheckSquare size={14} /></div>
                    <div className="text-[13px] font-medium">Rating Scale (1-5)</div>
                    <Plus size={14} className="ml-auto text-[var(--ink-faint)]" />
                  </div>
                  <div className="flex items-center gap-3 p-3 border border-[var(--rule)] rounded-[6px] bg-[var(--paper-raised)] cursor-pointer hover:border-[var(--navy)] transition-colors" onClick={() => addField('textarea')}>
                    <div className="w-8 h-8 rounded bg-[var(--amber)] text-white flex items-center justify-center"><FileText size={14} /></div>
                    <div className="text-[13px] font-medium">Long Text Area</div>
                    <Plus size={14} className="ml-auto text-[var(--ink-faint)]" />
                  </div>
                  <div className="flex items-center gap-3 p-3 border border-[var(--rule)] rounded-[6px] bg-[var(--paper-raised)] cursor-pointer hover:border-[var(--navy)] transition-colors" onClick={() => addField('checkbox')}>
                    <div className="w-8 h-8 rounded bg-[#5B6B86] text-white flex items-center justify-center"><CheckSquare size={14} /></div>
                    <div className="text-[13px] font-medium">Boolean Checkbox</div>
                    <Plus size={14} className="ml-auto text-[var(--ink-faint)]" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Canvas */}
            <div className="md:col-span-2">
              <div className="space-y-4">
                {fields.map((field) => (
                  <Card key={field.id} className="p-4 flex items-start gap-3 border-l-4 border-l-[var(--navy)]">
                    <div className="cursor-grab pt-2 opacity-40 hover:opacity-100">
                      <GripVertical size={16} />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <input 
                          type="text" 
                          value={field.label}
                          onChange={(e) => updateFieldLabel(field.id, e.target.value)}
                          className="font-medium text-[14px] bg-transparent border-b border-transparent hover:border-[var(--rule-strong)] focus:border-[var(--navy)] focus:outline-none px-1 py-0.5 w-full max-w-[80%]"
                        />
                        <button onClick={() => removeField(field.id)} className="text-[var(--ink-faint)] hover:text-[var(--red)] transition-colors p-1">
                          <Trash2 size={14} />
                        </button>
                      </div>
                      
                      <div className="bg-[var(--paper)] rounded p-3 border border-[var(--rule)]">
                        {field.type === 'scale' && (
                          <div className="flex justify-between gap-2">
                            {field.options?.map((opt, idx) => (
                              <div key={idx} className="flex-1 text-center py-1.5 bg-[var(--paper-raised)] border border-[var(--rule)] rounded text-[12px] text-[var(--ink-muted)]">
                                {opt}
                              </div>
                            ))}
                          </div>
                        )}
                        {field.type === 'textarea' && (
                          <div className="w-full h-16 bg-[var(--paper-raised)] border border-[var(--rule)] rounded"></div>
                        )}
                        {field.type === 'checkbox' && (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border border-[var(--rule-strong)] rounded bg-[var(--paper-raised)]"></div>
                            <span className="text-[12px] text-[var(--ink-muted)]">Yes / No option</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          id={`req-${field.id}`}
                          checked={field.required}
                          onChange={(e) => setFields(fields.map(f => f.id === field.id ? { ...f, required: e.target.checked } : f))}
                          className="accent-[var(--navy)]"
                        />
                        <label htmlFor={`req-${field.id}`} className="text-[12px] text-[var(--ink-muted)] cursor-pointer">Required field</label>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--paper-raised)] border border-[var(--rule)] rounded-[10px] p-8 max-w-3xl mx-auto shadow-sm">
            <div className="border-b border-[var(--rule)] pb-4 mb-6">
              <Badge variant="amber" className="mb-3">Preview Mode</Badge>
              <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Review Form: Standard Research Article</h2>
              <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">Please provide your assessment of the manuscript below.</p>
            </div>
            
            <div className="space-y-8">
              {fields.map(field => (
                <div key={field.id} className="space-y-3">
                  <label className="block text-[14px] font-medium text-[var(--ink)]">
                    {field.label} {field.required && <span className="text-[var(--red)]">*</span>}
                  </label>
                  
                  {field.type === 'scale' && (
                    <div className="flex gap-4 items-center bg-[var(--paper)] p-4 rounded border border-[var(--rule)]">
                      {field.options?.map((opt, idx) => (
                        <label key={idx} className="flex flex-col items-center gap-2 cursor-pointer flex-1">
                          <input type="radio" name={field.id} value={idx+1} className="w-4 h-4 accent-[var(--navy)]" />
                          <span className="text-[12px] text-[var(--ink-muted)] text-center">{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}
                  
                  {field.type === 'textarea' && (
                    <Textarea placeholder="Type your comments here..." rows={4} className="w-full" />
                  )}
                  
                  {field.type === 'checkbox' && (
                    <div className="flex items-center gap-3">
                      <input type="checkbox" id={`prev-${field.id}`} className="w-4 h-4 accent-[var(--navy)]" />
                      <label htmlFor={`prev-${field.id}`} className="text-[13.5px] text-[var(--ink-muted)] cursor-pointer">Yes, I confirm this statement.</label>
                    </div>
                  )}
                </div>
              ))}
              
              <div className="pt-6 border-t border-[var(--rule)] flex justify-end gap-3">
                <Button variant="outline" onClick={() => { setToastMsg("Preview mode: Draft saved!"); setTimeout(() => setToastMsg(null), 3000); }}>Save Draft</Button>
                <Button className="!bg-[var(--green)] hover:!bg-[#24593C] !border-[var(--green)] !text-white" onClick={() => { setToastMsg("Preview mode: Review submitted successfully!"); setTimeout(() => setToastMsg(null), 3000); }}>Submit Review</Button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Toast message={toastMsg || ''} visible={!!toastMsg} onClose={() => setToastMsg(null)} type="success" />
    </DashboardLayout>
  );
}
