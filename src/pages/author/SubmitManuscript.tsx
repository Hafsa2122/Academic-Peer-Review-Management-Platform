import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Button, Badge, Textarea } from '../../components/ui/UIComponents';
import { CheckCircle, XCircle, FileText, UploadCloud } from 'lucide-react';

const stepLabels = [
  'Manuscript details',
  'Authors & affiliations',
  'Files & figures',
  'Cover letter',
  'Review & submit',
];

export default function SubmitManuscript() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [savedTime, setSavedTime] = useState('just now');
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      <DashboardLayout role="author">
        <div className="max-w-2xl mx-auto mt-16 text-center space-y-6">
          <div className="w-20 h-20 bg-[var(--green-bg)] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-[var(--green)]" />
          </div>
          <h1 className="font-display text-4xl font-semibold text-[var(--navy)]">Submission Successful!</h1>
          <p className="text-[16px] text-[var(--ink-muted)]">
            Your manuscript has been submitted. Manuscript ID: <strong className="text-[var(--navy)] font-mono">MRD-2026-00171</strong>
          </p>
          <div className="flex justify-center gap-4 pt-6">
            <Button onClick={() => navigate('/author/dashboard')}>Go to Dashboard</Button>
            <Button variant="outline" onClick={() => navigate('/author/history')}>View Submission</Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="author">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-end border-b border-[var(--rule)] pb-6">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--navy)]">Submit a manuscript</h1>
            <p className="text-[14px] text-[var(--ink-muted)] mt-1">Your progress is saved automatically — you can leave and pick this up later.</p>
          </div>
          <div className="text-right">
            <Badge variant="slate" className="mb-2">DRAFT</Badge>
            <div className="text-[12px] text-[var(--ink-muted)] flex items-center gap-2 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]"></span>
              Saved {savedTime}
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 w-full h-[1px] bg-[var(--rule)] -z-10"></div>
          {stepLabels.map((label, i) => {
            const stepNum = i + 1;
            const isDone = stepNum < current;
            const isActive = stepNum === current;
            return (
              <div 
                key={stepNum} 
                className="flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => setCurrent(stepNum)}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-mono border-2 transition-colors ${
                  isDone 
                    ? 'bg-[var(--navy)] border-[var(--navy)] text-white' 
                    : isActive 
                      ? 'bg-[var(--amber)] border-[var(--amber)] text-white' 
                      : 'bg-[var(--paper)] border-[var(--rule-strong)] text-[var(--ink-faint)]'
                }`}>
                  {isDone ? '✓' : stepNum}
                </div>
                <div className={`text-[12px] font-medium ${isActive ? 'text-[var(--navy)]' : 'text-[var(--ink-faint)]'}`}>
                  {label}
                </div>
              </div>
            );
          })}
        </div>

        <Card className="p-8">
          {/* Step 1 */}
          {current === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Manuscript details</h2>
                <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">Tell us the basics. You'll be able to revise this up until submission.</p>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Title</label>
                  <input type="text" defaultValue="Sparse Attention Mechanisms for Low-Resource Morphological Parsing" className="w-full px-3 py-2 text-[14px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]" />
                </div>
                
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[13px] font-medium mb-1.5">Article type</label>
                    <select defaultValue="Research article" className="w-full px-3 py-2 text-[14px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]">
                      <option>Research article</option>
                      <option>Review article</option>
                      <option>Short communication</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1.5">Subject area</label>
                    <select defaultValue="Computational morphology" className="w-full px-3 py-2 text-[14px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]">
                      <option>Computational morphology</option>
                      <option>Speech &amp; spoken language</option>
                      <option>Machine translation</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Abstract <span className="text-[var(--ink-faint)] font-normal">— max 350 words</span></label>
                  <Textarea defaultValue="We present a sparse attention mechanism tailored to morphologically rich, low-resource languages, reducing parameter count by 38% while improving parsing F1 on four Bantu language test sets..." rows={5} className="w-full bg-[var(--paper-raised)]" />
                  <div className="text-[12px] font-mono text-[var(--ink-faint)] text-right mt-1">187 / 350 words</div>
                </div>
                
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Keywords</label>
                  <div className="flex flex-wrap gap-2 p-2 border border-[var(--rule-strong)] rounded-[6px] bg-[var(--paper-raised)] focus-within:border-[var(--navy)]">
                    {keywords.map((kw, i) => (
                      <div key={i} className="flex items-center gap-1.5 bg-[var(--navy)] text-white text-[12px] px-2.5 py-1 rounded-[4px]">
                        {kw}
                        <button onClick={() => setKeywords(keywords.filter((_, idx) => idx !== i))} className="opacity-70 hover:opacity-100"><XCircle size={12} /></button>
                      </div>
                    ))}
                    <input 
                      type="text" 
                      placeholder="Add a keyword and press Enter" 
                      value={kwInput}
                      onChange={e => setKwInput(e.target.value)}
                      onKeyDown={addKeyword}
                      className="flex-1 bg-transparent border-none outline-none text-[13px] min-w-[200px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {current === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Authors &amp; affiliations</h2>
                <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">List every contributing author in byline order. The corresponding author handles all editorial correspondence.</p>
              </div>

              <div className="space-y-4">
                {authors.map((a, i) => (
                  <div key={i} className="border border-[var(--rule)] rounded-[8px] p-5 relative bg-[var(--paper-raised)]">
                    {!a.corresponding && (
                      <button className="absolute top-4 right-4 text-[var(--ink-faint)] hover:text-[var(--red)] transition-colors" onClick={() => setAuthors(authors.filter((_, idx) => idx !== i))}><XCircle size={18} /></button>
                    )}
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-[15px]">{a.name}</span>
                      {a.corresponding && <Badge variant="amber">Corresponding author</Badge>}
                    </div>
                    <div className="text-[13px] text-[var(--ink-muted)] space-y-1">
                      <p>{a.affiliation}</p>
                      <p className="font-mono text-[var(--navy)]">{a.orcid} <span className="font-sans text-[var(--ink-muted)]">· {a.email}</span></p>
                    </div>
                  </div>
                ))}
                
                <button 
                  className="w-full py-4 border-2 border-dashed border-[var(--rule-strong)] rounded-[8px] text-[14px] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--navy)] transition-colors"
                  onClick={() => {
                    setAuthors([...authors, {
                      name: 'New Author', affiliation: 'Institution', orcid: '0000-0000-0000-0000', email: 'author@example.com', corresponding: false,
                    }]);
                  }}
                >
                  + Add co-author
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {current === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Files &amp; figures</h2>
                <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">Upload your manuscript, figures, and any supplementary material. DOCX and PDF accepted for the main file.</p>
              </div>

              <div 
                className="border-2 border-dashed border-[var(--rule-strong)] rounded-[8px] py-10 flex flex-col items-center justify-center text-center hover:bg-[var(--paper-raised)] transition-colors cursor-pointer"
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
                      setFiles(prev => [...prev, ...newFiles]);
                      e.target.value = '';
                    }
                  }}
                />
                <UploadCloud size={32} className="text-[var(--navy)] mb-3 opacity-50" />
                <p className="text-[14px] text-[var(--ink-muted)]">Drag files here, or <strong className="text-[var(--navy)] underline">browse</strong> to upload</p>
              </div>

              <div className="space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 border border-[var(--rule)] rounded-[6px] bg-[var(--paper-raised)]">
                    <span className="font-mono text-[11px] bg-[#EFEAE0] px-2 py-0.5 rounded-[4px] text-[var(--ink-muted)]">{f.type}</span>
                    <span className="flex-1 text-[14px]">{f.name}</span>
                    <span className="font-mono text-[12px] text-[var(--ink-faint)]">{f.size}</span>
                    <button className="text-[var(--ink-faint)] hover:text-[var(--red)] transition-colors" onClick={() => setFiles(files.filter((_, idx) => idx !== i))}><XCircle size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4 */}
          {current === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Cover letter</h2>
                <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">Explain the contribution and significance of your work to the handling editor.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Letter to the editor</label>
                  <Textarea defaultValue="Dear Editor, we submit our manuscript for consideration at Meridian. This work extends prior sparse-attention approaches to morphologically rich settings where labeled data is scarce..." rows={6} className="w-full bg-[var(--paper-raised)]" />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Suggested reviewers <span className="text-[var(--ink-faint)] font-normal">— optional</span></label>
                  <input type="text" placeholder="Name, affiliation, email" className="w-full px-3 py-2 text-[14px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]" />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1.5">Reviewers to exclude <span className="text-[var(--ink-faint)] font-normal">— optional, with reason</span></label>
                  <input type="text" placeholder="Name and reason for exclusion" className="w-full px-3 py-2 text-[14px] bg-[var(--paper-raised)] border border-[var(--rule-strong)] rounded-[6px] focus:outline-none focus:border-[var(--navy)]" />
                </div>
              </div>
            </div>
          )}

          {/* Step 5 */}
          {current === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Review &amp; submit</h2>
                <p className="text-[13.5px] text-[var(--ink-muted)] mt-1">Check everything below carefully — manuscript details can't be edited once under review.</p>
              </div>

              <div className="space-y-4">
                <div className="pb-4 border-b border-[var(--rule)]">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-1">Title</div>
                  <div className="text-[14px]">Sparse Attention Mechanisms for Low-Resource Morphological Parsing</div>
                </div>
                <div className="pb-4 border-b border-[var(--rule)]">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-1">Authors</div>
                  <div className="text-[14px]">{authors.map(a => `${a.name}${a.corresponding ? ' (corresponding)' : ''}, ${a.affiliation.split(',')[0]}`).join(' · ')}</div>
                </div>
                <div className="pb-4 border-b border-[var(--rule)]">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-1">Files</div>
                  <div className="text-[14px]">{files.length} files — {files.map(f => f.name).join(', ')}</div>
                </div>
                <div className="pb-4 border-b border-[var(--rule)]">
                  <div className="text-[11px] font-mono text-[var(--ink-faint)] uppercase tracking-wide mb-1">Article type</div>
                  <div className="text-[14px]">Research article — Computational morphology</div>
                </div>
                
                <div className="pt-2 flex items-start gap-3">
                  <input type="checkbox" id="confirm" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-1 w-4 h-4 accent-[var(--navy)]" />
                  <label htmlFor="confirm" className="text-[13.5px] text-[var(--ink-muted)] cursor-pointer">I confirm this manuscript is not under consideration elsewhere and all authors have approved this submission.</label>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-[var(--rule)]">
            <Button variant="outline" onClick={goBack} style={{ visibility: current === 1 ? 'hidden' : 'visible' }}>&larr; Back</Button>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => {
                setIsSaving(true);
                setTimeout(() => {
                  setSavedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                  setIsSaving(false);
                }, 1200);
              }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save draft'}
              </Button>
              <Button 
                onClick={goNext} 
                disabled={current === 5 && !confirmed}
                className={current === 5 ? "!bg-[var(--green)] hover:!bg-[#24593C] !border-[var(--green)] !text-white" : ""}
              >
                {current === 5 ? 'Submit manuscript' : 'Continue'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
