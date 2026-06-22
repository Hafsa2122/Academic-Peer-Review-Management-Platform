import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const stepLabels = [
  'Manuscript details',
  'Authors & affiliations',
  'Files & figures',
  'Cover letter',
  'Review & submit',
];

export default function SubmitManuscript() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(2);
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [savedTime, setSavedTime] = useState('just now');
  const [isSaving, setIsSaving] = useState(false);

  // Simulated autosave
  useEffect(() => {
    const t = setInterval(() => {
      const now = new Date();
      setSavedTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 30000);
    return () => clearInterval(t);
  }, []);

  // Keywords state
  const [keywords, setKeywords] = useState(['morphological parsing', 'sparse attention', 'low-resource NLP']);
  const [kwInput, setKwInput] = useState('');

  const addKeyword = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && kwInput.trim()) {
      e.preventDefault();
      setKeywords([...keywords, kwInput.trim()]);
      setKwInput('');
    }
  };

  // Authors state
  const [authors, setAuthors] = useState([
    { name: 'Dr. Naledi Mokoena', affiliation: 'University of Cape Town, Department of Computer Science', orcid: '0000-0002-1843-9921', email: 'n.mokoena@uct.ac.za', corresponding: true },
    { name: 'Tom Vermeer', affiliation: 'TU Delft, Faculty of Electrical Engineering, Mathematics & Computer Science', orcid: '0000-0001-7762-3340', email: 't.vermeer@tudelft.nl', corresponding: false },
  ]);

  // Files state
  const [files, setFiles] = useState([
    { type: 'DOCX', name: 'Sparse_Attention_Manuscript.docx', size: '2.4 MB' },
    { type: 'PNG', name: 'Figure_1_architecture.png', size: '880 KB' },
    { type: 'PNG', name: 'Figure_2_results.png', size: '640 KB' },
    { type: 'PDF', name: 'Supplementary_tables.pdf', size: '1.1 MB' },
  ]);

  const goNext = () => {
    if (current < 5) setCurrent(current + 1);
    else if (confirmed) {
      setSubmitted(true);
    }
  };
  const goBack = () => { if (current > 1) setCurrent(current - 1); };

  if (submitted) {
    return (
      <div className="lattice-wizard">
        <style>{wizardCSS}</style>
        <div className="topbar">
          <div className="brand"><span className="brand-mark"></span><span className="brand-name">Lattice</span><span className="ctx">/ Meridian — Journal of Computational Linguistics</span></div>
        </div>
        <div className="wrap" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#fff', fontSize: 32 }}>✓</div>
          <h1 className="page-title" style={{ marginBottom: 8 }}>Submission Successful!</h1>
          <p className="page-sub" style={{ marginBottom: 32 }}>Your manuscript has been submitted. Manuscript ID: <strong style={{ color: 'var(--navy)', fontFamily: 'var(--font-mono)' }}>MRD-2026-00171</strong></p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="btn primary" onClick={() => navigate('/author/dashboard')}>Go to Dashboard</button>
            <button className="btn" onClick={() => navigate('/author/history')}>View Submission</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lattice-wizard">
      <style>{wizardCSS}</style>

      {/* Topbar */}
      <div className="topbar">
        <div className="brand">
          <span className="brand-mark"></span>
          <span className="brand-name" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Lattice</span>
          <span className="ctx">/ Meridian — Journal of Computational Linguistics</span>
        </div>
        <div className="ms-sig">
          <span className="id">DRAFT</span>
          <span className="saved">Saved <span>{savedTime}</span></span>
        </div>
      </div>

      <div className="wrap">
        <h1 className="page-title">Submit a manuscript</h1>
        <p className="page-sub">Your progress is saved automatically — you can leave and pick this up later from your author dashboard.</p>

        {/* Step rail */}
        <div className="steps">
          {stepLabels.map((label, i) => {
            const stepNum = i + 1;
            const isDone = stepNum < current;
            const isActive = stepNum === current;
            return (
              <div
                key={stepNum}
                className={`step ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}
                onClick={() => setCurrent(stepNum)}
                style={{ cursor: 'pointer' }}
              >
                <div className="num">{isDone ? '✓' : stepNum}</div>
                <div className="label">{label}</div>
              </div>
            );
          })}
        </div>

        <div className="card">
          {/* Step 1 */}
          {current === 1 && (
            <div>
              <h2>Manuscript details</h2>
              <p className="hint">Tell us the basics. You'll be able to revise this up until submission.</p>
              <div className="field">
                <label>Title</label>
                <input type="text" defaultValue="Sparse Attention Mechanisms for Low-Resource Morphological Parsing" />
              </div>
              <div className="row2">
                <div className="field">
                  <label>Article type</label>
                  <select defaultValue="Research article">
                    <option>Research article</option>
                    <option>Review article</option>
                    <option>Short communication</option>
                  </select>
                </div>
                <div className="field">
                  <label>Subject area</label>
                  <select defaultValue="Computational morphology">
                    <option>Computational morphology</option>
                    <option>Speech &amp; spoken language</option>
                    <option>Machine translation</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Abstract <span className="opt">— max 350 words</span></label>
                <textarea defaultValue="We present a sparse attention mechanism tailored to morphologically rich, low-resource languages, reducing parameter count by 38% while improving parsing F1 on four Bantu language test sets..." />
                <div className="charcount">187 / 350 words</div>
              </div>
              <div className="field">
                <label>Keywords</label>
                <div className="tags">
                  {keywords.map((kw, i) => (
                    <div className="tag" key={i}>
                      {kw}
                      <span onClick={() => setKeywords(keywords.filter((_, idx) => idx !== i))}>×</span>
                    </div>
                  ))}
                  <input
                    type="text"
                    placeholder="Add a keyword and press Enter"
                    value={kwInput}
                    onChange={e => setKwInput(e.target.value)}
                    onKeyDown={addKeyword}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {current === 2 && (
            <div>
              <h2>Authors &amp; affiliations</h2>
              <p className="hint">List every contributing author in byline order. The corresponding author handles all editorial correspondence.</p>
              {authors.map((a, i) => (
                <div className="author-card" key={i}>
                  {!a.corresponding && (
                    <button className="remove" onClick={() => setAuthors(authors.filter((_, idx) => idx !== i))}>Remove</button>
                  )}
                  <div className="top">
                    <span className="name">{a.name}</span>
                    {a.corresponding && <span className="corr">Corresponding author</span>}
                  </div>
                  <div className="meta">
                    {a.affiliation}<br />
                    <span className="orcid">{a.orcid}</span> · {a.email}
                  </div>
                </div>
              ))}
              <button className="add-author" onClick={() => {
                setAuthors([...authors, {
                  name: 'New Author',
                  affiliation: 'Institution',
                  orcid: '0000-0000-0000-0000',
                  email: 'author@example.com',
                  corresponding: false,
                }]);
              }}>+ Add co-author</button>
            </div>
          )}

          {/* Step 3 */}
          {current === 3 && (
            <div>
              <h2>Files &amp; figures</h2>
              <p className="hint">Upload your manuscript, figures, and any supplementary material. DOCX and PDF accepted for the main file.</p>
              <div className="dropzone">Drag files here, or <b>browse</b> to upload</div>
              <div className="filelist">
                {files.map((f, i) => (
                  <div className="filerow" key={i}>
                    <span className="ftype">{f.type}</span>
                    <span className="fname">{f.name}</span>
                    <span className="fsize">{f.size}</span>
                    <button className="remove" onClick={() => setFiles(files.filter((_, idx) => idx !== i))}>×</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4 */}
          {current === 4 && (
            <div>
              <h2>Cover letter</h2>
              <p className="hint">Explain the contribution and significance of your work to the handling editor.</p>
              <div className="field">
                <label>Letter to the editor</label>
                <textarea style={{ minHeight: 140 }} defaultValue="Dear Editor, we submit our manuscript for consideration at Meridian. This work extends prior sparse-attention approaches to morphologically rich settings where labeled data is scarce..." />
              </div>
              <div className="field">
                <label>Suggested reviewers <span className="opt">— optional</span></label>
                <input type="text" placeholder="Name, affiliation, email" />
              </div>
              <div className="field">
                <label>Reviewers to exclude <span className="opt">— optional, with reason</span></label>
                <input type="text" placeholder="Name and reason for exclusion" />
              </div>
            </div>
          )}

          {/* Step 5 */}
          {current === 5 && (
            <div>
              <h2>Review &amp; submit</h2>
              <p className="hint">Check everything below carefully — manuscript details can't be edited once under review.</p>
              <div className="summary-block">
                <div className="k">Title</div>
                <div className="v">Sparse Attention Mechanisms for Low-Resource Morphological Parsing</div>
              </div>
              <div className="summary-block">
                <div className="k">Authors</div>
                <div className="v">{authors.map(a => `${a.name}${a.corresponding ? ' (corresponding)' : ''}, ${a.affiliation.split(',')[0]}`).join(' · ')}</div>
              </div>
              <div className="summary-block">
                <div className="k">Files</div>
                <div className="v">{files.length} files — {files.map(f => f.name).join(', ')}</div>
              </div>
              <div className="summary-block">
                <div className="k">Article type</div>
                <div className="v">Research article — Computational morphology</div>
              </div>
              <div className="checkline">
                <input type="checkbox" id="confirm" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
                <label htmlFor="confirm">I confirm this manuscript is not under consideration elsewhere and all authors have approved this submission.</label>
              </div>
            </div>
          )}

          {/* Footer actions */}
          <div className="footer-actions">
            <button className="btn ghost" onClick={goBack} style={{ visibility: current === 1 ? 'hidden' : 'visible' }}>← Back</button>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn" disabled={isSaving} style={isSaving ? { opacity: 0.6 } : {}} onClick={() => {
                setIsSaving(true);
                setTimeout(() => {
                  const now = new Date();
                  setSavedTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                  setIsSaving(false);
                }, 1200);
              }}>{isSaving ? 'Saving...' : 'Save draft'}</button>
              <button
                className={`btn ${current === 5 ? 'submit' : 'primary'}`}
                onClick={goNext}
                disabled={current === 5 && !confirmed}
                style={current === 5 && !confirmed ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
              >
                {current === 5 ? 'Submit manuscript' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="note">Reference 2 of 3 — Author workspace. Step rail and Continue / Back are wired up; step 5 swaps Continue for a submit action.</footer>
    </div>
  );
}

// ============ CSS ============
const wizardCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,500;0,600;1,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

  .lattice-wizard {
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
    
    background:var(--paper); color:var(--ink); font-family:var(--font-sans); font-size:14px;
    -webkit-font-smoothing:antialiased; min-height:100vh; text-align:left;
  }
  .lattice-wizard * { box-sizing:border-box; }

  .lattice-wizard .topbar { display:flex; align-items:center; justify-content:space-between; padding:18px 36px; border-bottom:1px solid var(--rule); background:var(--paper-raised); }
  .lattice-wizard .brand { display:flex; align-items:baseline; gap:8px; }
  .lattice-wizard .brand-mark { width:9px; height:9px; background:var(--amber); transform:rotate(45deg); }
  .lattice-wizard .brand-name { font-family:var(--font-display); font-style:italic; font-size:18px; color:var(--navy); }
  .lattice-wizard .ctx { font-size:12px; color:var(--ink-muted); }

  .lattice-wizard .ms-sig { display:flex; align-items:center; gap:12px; }
  .lattice-wizard .ms-sig .id { font-family:var(--font-mono); font-size:11.5px; color:var(--ink-faint); border:1px solid var(--rule-strong); padding:3px 8px; border-radius:4px; }
  .lattice-wizard .ms-sig .saved { font-size:12px; color:var(--ink-muted); display:flex; align-items:center; gap:6px; }
  .lattice-wizard .ms-sig .saved::before { content:""; width:6px; height:6px; border-radius:50%; background:var(--green); }

  .lattice-wizard .wrap { max-width:100%; margin:0 auto; padding:44px 48px 100px; }
  .lattice-wizard h1.page-title { font-family:var(--font-display); font-weight:600; font-size:26px; margin:0 0 4px; }
  .lattice-wizard p.page-sub { color:var(--ink-muted); font-size:13.5px; margin:0 0 36px; }

  /* step rail */
  .lattice-wizard .steps { display:flex; align-items:flex-start; margin-bottom:40px; }
  .lattice-wizard .step { flex:1; position:relative; text-align:left; }
  .lattice-wizard .step .num { width:26px; height:26px; border-radius:50%; border:1.5px solid var(--rule-strong); display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:12px; color:var(--ink-faint); background:var(--paper-raised); margin-bottom:8px; }
  .lattice-wizard .step .label { font-size:12px; color:var(--ink-faint); }
  .lattice-wizard .step::after { content:""; position:absolute; top:13px; left:50%; width:100%; height:1px; background:var(--rule-strong); z-index:0; }
  .lattice-wizard .step:last-child::after { display:none; }
  .lattice-wizard .step .num, .lattice-wizard .step .label { position:relative; z-index:1; }
  .lattice-wizard .step.done .num { background:var(--navy); border-color:var(--navy); color:#fff; }
  .lattice-wizard .step.done::after { background:var(--navy); }
  .lattice-wizard .step.done .label { color:var(--navy); }
  .lattice-wizard .step.active .num { background:var(--amber); border-color:var(--amber); color:#fff; }
  .lattice-wizard .step.active .label { color:var(--ink); font-weight:500; }

  .lattice-wizard .card { background:var(--paper-raised); border:1px solid var(--rule); border-radius:10px; padding:32px; }
  .lattice-wizard .card h2 { font-family:var(--font-display); font-weight:600; font-size:18px; margin:0 0 4px; }
  .lattice-wizard .card .hint { font-size:12.5px; color:var(--ink-muted); margin:0 0 24px; }

  .lattice-wizard .field { margin-bottom:20px; }
  .lattice-wizard .field label { display:block; font-size:12.5px; font-weight:500; margin-bottom:6px; }
  .lattice-wizard .field .opt { font-weight:400; color:var(--ink-faint); }
  .lattice-wizard input[type=text], .lattice-wizard input[type=email], .lattice-wizard textarea, .lattice-wizard select { width:100%; font-family:var(--font-sans); font-size:13.5px; padding:10px 12px; border:1px solid var(--rule-strong); border-radius:6px; background:var(--paper); color:var(--ink); outline:none; }
  .lattice-wizard input:focus, .lattice-wizard textarea:focus, .lattice-wizard select:focus { border-color:var(--navy); box-shadow:0 0 0 3px rgba(22,36,63,.08); }
  .lattice-wizard textarea { resize:vertical; min-height:90px; font-family:var(--font-sans); line-height:1.5; }
  .lattice-wizard .charcount { font-size:11px; color:var(--ink-faint); text-align:right; margin-top:4px; font-family:var(--font-mono); }

  .lattice-wizard .row2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }

  .lattice-wizard .tags { display:flex; flex-wrap:wrap; gap:6px; padding:8px; border:1px solid var(--rule-strong); border-radius:6px; background:var(--paper); }
  .lattice-wizard .tag { font-size:12px; background:var(--navy); color:#fff; padding:4px 9px; border-radius:14px; display:flex; align-items:center; gap:6px; }
  .lattice-wizard .tag span { cursor:pointer; opacity:.7; }
  .lattice-wizard .tag span:hover { opacity:1; }
  .lattice-wizard .tags input { border:none !important; background:none !important; flex:1; min-width:120px; padding:4px; box-shadow:none !important; }

  .lattice-wizard .author-card { border:1px solid var(--rule); border-radius:8px; padding:16px 18px; margin-bottom:12px; position:relative; }
  .lattice-wizard .author-card .top { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
  .lattice-wizard .author-card .name { font-weight:600; font-size:13.5px; }
  .lattice-wizard .author-card .corr { font-size:11px; background:var(--amber-bg); color:var(--amber-ink); padding:3px 8px; border-radius:12px; font-weight:500; }
  .lattice-wizard .author-card .meta { font-size:12.5px; color:var(--ink-muted); line-height:1.6; }
  .lattice-wizard .author-card .meta .orcid { font-family:var(--font-mono); color:var(--navy-soft); }
  .lattice-wizard .author-card .remove { position:absolute; top:14px; right:14px; border:none; background:none; color:var(--ink-faint); cursor:pointer; font-size:13px; }
  .lattice-wizard .author-card .remove:hover { color:var(--red); }
  .lattice-wizard .add-author { width:100%; padding:12px; border:1.5px dashed var(--rule-strong); border-radius:8px; background:none; color:var(--ink-muted); font-family:var(--font-sans); font-size:13px; cursor:pointer; }
  .lattice-wizard .add-author:hover { border-color:var(--navy); color:var(--navy); }

  .lattice-wizard .dropzone { border:1.5px dashed var(--rule-strong); border-radius:8px; padding:30px; text-align:center; color:var(--ink-muted); font-size:13px; margin-bottom:16px; }
  .lattice-wizard .dropzone b { color:var(--navy); text-decoration:underline; cursor:pointer; }
  .lattice-wizard .filelist { display:flex; flex-direction:column; gap:8px; }
  .lattice-wizard .filerow { display:flex; align-items:center; gap:12px; border:1px solid var(--rule); border-radius:6px; padding:10px 14px; }
  .lattice-wizard .filerow .ftype { font-family:var(--font-mono); font-size:10px; background:#EFEAE0; color:var(--ink-muted); padding:2px 6px; border-radius:4px; }
  .lattice-wizard .filerow .fname { flex:1; font-size:13px; }
  .lattice-wizard .filerow .fsize { font-size:11.5px; color:var(--ink-faint); font-family:var(--font-mono); }
  .lattice-wizard .filerow .remove { border:none; background:none; color:var(--ink-faint); cursor:pointer; }
  .lattice-wizard .filerow .remove:hover { color:var(--red); }

  .lattice-wizard .summary-block { border-bottom:1px solid var(--rule); padding-bottom:16px; margin-bottom:16px; }
  .lattice-wizard .summary-block:last-of-type { border-bottom:none; }
  .lattice-wizard .summary-block .k { font-size:11px; text-transform:uppercase; letter-spacing:.07em; color:var(--ink-faint); margin-bottom:6px; }
  .lattice-wizard .summary-block .v { font-size:13.5px; line-height:1.6; }

  .lattice-wizard .checkline { display:flex; align-items:flex-start; gap:10px; font-size:13px; color:var(--ink-muted); margin-top:18px; }
  .lattice-wizard .checkline input { margin-top:2px; width:15px; height:15px; accent-color:var(--navy); }

  .lattice-wizard .footer-actions { display:flex; justify-content:space-between; align-items:center; margin-top:24px; }
  .lattice-wizard .btn { font-family:var(--font-sans); font-size:13.5px; padding:11px 20px; border-radius:7px; cursor:pointer; border:1px solid var(--rule-strong); background:var(--paper-raised); color:var(--ink); transition: all .15s; }
  .lattice-wizard .btn:hover { border-color:var(--navy); }
  .lattice-wizard .btn.ghost { border:none; background:none; color:var(--ink-muted); }
  .lattice-wizard .btn.primary { background:var(--navy); border-color:var(--navy); color:#fff; font-weight:500; }
  .lattice-wizard .btn.primary:hover { background:var(--navy-soft); }
  .lattice-wizard .btn.submit { background:var(--green); border-color:var(--green); color:#fff; font-weight:600; }
  .lattice-wizard .btn.submit:hover { background:#24593C; }

  .lattice-wizard footer.note { max-width:100%; margin:0 auto; padding:0 48px 60px; font-size:12px; color:var(--ink-faint); }
`;
