import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, Button, Badge, Modal, Accordion, Toast, StatCounter } from '../components/ui/UIComponents';
import { Layers, ArrowRight, BookOpen, Code, Database, HelpCircle, FileText, Users, Building, Mail, ExternalLink, ChevronRight, MessageSquare } from 'lucide-react';

// Shared Page Header
function PageHeader({ title, subtitle, icon }: { title: string; subtitle: string; icon: React.ReactNode }) {
  return (
    <div className="relative pt-32 pb-16 border-b border-[var(--rule)] bg-[var(--paper)]">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-14 h-14 mx-auto rounded-[6px] bg-[var(--navy)] flex items-center justify-center text-white mb-6 border border-[var(--navy-soft)]">
            {icon}
          </div>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-[var(--navy)] mb-4">{title}</h1>
          <p className="text-[16px] text-[var(--ink-muted)]">{subtitle}</p>
        </motion.div>
      </div>
    </div>
  );
}

// Back to home nav
function StaticNav() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--paper-raised)]/90 backdrop-blur-md border-b border-[var(--rule)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-[4px] bg-[var(--amber)] flex items-center justify-center">
            <Layers size={18} className="text-white" />
          </div>
          <span className="font-display font-semibold italic text-xl text-[var(--navy)]">Lattice</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/" className="text-[13.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--navy)] px-4 py-2 transition-colors">← Back to Home</Link>
          <Link to="/author/dashboard"><Button size="sm">Open Dashboard</Button></Link>
        </div>
      </div>
    </motion.nav>
  );
}

// ============ DOCUMENTATION ============
export function Documentation() {
  const sections = [
    { title: 'Getting Started', desc: 'Set up your account, configure your journal, and submit your first manuscript.', icon: <Layers size={24} />, items: ['Quick Start Guide', 'Account Setup', 'Journal Configuration', 'First Submission'] },
    { title: 'Author Guide', desc: 'Learn how to submit manuscripts, track progress, and respond to revisions.', icon: <FileText size={24} />, items: ['Submission Wizard', 'File Requirements', 'Cover Letters', 'Revision Process'] },
    { title: 'Editor Guide', desc: 'Manage your editorial queue, assign reviewers, and make decisions.', icon: <Users size={24} />, items: ['Submission Queue', 'Reviewer Assignment', 'Decision Letters', 'Bulk Actions'] },
    { title: 'Reviewer Guide', desc: 'Complete reviews efficiently with our form builder and auto-save.', icon: <BookOpen size={24} />, items: ['Review Invitations', 'Completing Reviews', 'Rating Criteria', 'Confidential Comments'] },
  ];
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Documentation" subtitle="Everything you need to get the most out of Lattice." icon={<BookOpen size={28} />} />
      <div className="max-w-6xl mx-auto px-6 mt-12">
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="h-full">
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[var(--rule)]">
                  <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)]">{s.icon}</div>
                  <div>
                    <h3 className="font-display font-semibold text-[var(--navy)] text-lg">{s.title}</h3>
                    <p className="text-[13px] text-[var(--ink-faint)]">{s.desc}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {s.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-[13.5px] text-[var(--ink-muted)] hover:text-[var(--navy)] cursor-pointer transition-colors">
                      <ChevronRight size={14} className="opacity-50" /> {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ API REFERENCE ============
export function ApiReference() {
  const endpoints = [
    { method: 'GET', path: '/api/v1/manuscripts', desc: 'List all manuscripts', color: 'bg-[#E7F2EA] text-[#1C4E33] border border-[#C9C2AE]' },
    { method: 'POST', path: '/api/v1/manuscripts', desc: 'Create a new submission', color: 'bg-[#FAF7F1] text-[#2B3D5C] border border-[#C9C2AE]' },
    { method: 'GET', path: '/api/v1/manuscripts/:id', desc: 'Get manuscript details', color: 'bg-[#E7F2EA] text-[#1C4E33] border border-[#C9C2AE]' },
    { method: 'POST', path: '/api/v1/reviews', desc: 'Submit a review', color: 'bg-[#FAF7F1] text-[#2B3D5C] border border-[#C9C2AE]' },
    { method: 'GET', path: '/api/v1/reviewers', desc: 'Search reviewers', color: 'bg-[#E7F2EA] text-[#1C4E33] border border-[#C9C2AE]' },
    { method: 'POST', path: '/api/v1/decisions', desc: 'Record editorial decision', color: 'bg-[#FAF7F1] text-[#2B3D5C] border border-[#C9C2AE]' },
  ];
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="API Reference" subtitle="Integrate Lattice with your existing systems using our REST API." icon={<Code size={28} />} />
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="indigo">v1.0</Badge>
            <code className="text-[13px] text-[var(--navy)] bg-[var(--paper)] border border-[var(--rule)] px-3 py-1 rounded-[4px] font-mono">https://api.lattice.io/v1</code>
          </div>
          <p className="text-[14px] text-[var(--ink-muted)]">Base URL for all API requests. Requires Bearer token authentication.</p>
        </Card>
        <Card>
          <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-6 pb-4 border-b border-[var(--rule)]">Endpoints</h3>
          <div className="space-y-3">
            {endpoints.map((e, i) => (
              <motion.div key={e.path} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-4 p-4 rounded-[6px] border border-transparent hover:border-[var(--rule)] hover:bg-[var(--paper)] transition-colors">
                <span className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold font-mono tracking-wide ${e.color}`}>{e.method}</span>
                <code className="font-mono text-[13px] text-[var(--navy)] flex-1">{e.path}</code>
                <span className="text-[13px] text-[var(--ink-faint)]">{e.desc}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============ MIGRATION GUIDE ============
export function MigrationGuide() {
  const steps = [
    { num: '01', title: 'Export Your Data', desc: 'Export manuscripts, reviewers, and editorial history from ScholarOne, Editorial Manager, or other systems.' },
    { num: '02', title: 'Journal Configuration', desc: 'Set up your journal profile, editorial board, review forms, and decision templates.' },
    { num: '03', title: 'Data Import', desc: 'Use our migration tool to import your data with full fidelity and validation.' },
    { num: '04', title: 'Testing & Training', desc: 'Sandbox environment for editors and reviewers to get comfortable before launch.' },
    { num: '05', title: 'Go Live', desc: 'Launch your journal on Lattice with dedicated support from our team.' },
  ];
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Migration Guide" subtitle="Switch from legacy systems in just 2-4 weeks." icon={<Database size={28} />} />
      <div className="max-w-3xl mx-auto px-6 mt-12">
        <div className="relative">
          <div className="absolute left-6 top-10 bottom-10 w-px bg-[var(--rule-strong)]" />
          {steps.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="relative flex gap-6 mb-8">
              <div className="w-12 h-12 rounded-[6px] bg-[var(--navy)] border border-[var(--navy-soft)] flex items-center justify-center text-white font-mono font-bold text-sm shadow-sm flex-shrink-0 z-10">
                {s.num}
              </div>
              <Card hover className="flex-1">
                <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-2">{s.title}</h3>
                <p className="text-[14px] text-[var(--ink-muted)]">{s.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ SUPPORT ============
export function Support() {
  const [toastMsg, setToastMsg] = useState('');

  const faqs = [
    { id: '1', title: 'How do I reset my password?', content: 'Click the "Forgot Password" link on the login page and enter your registered email address. We will send you a reset link.' },
    { id: '2', title: 'Can I use my ORCID iD to sign in?', content: 'Yes, you can connect your ORCID iD in your Profile Settings to enable single sign-on.' },
    { id: '3', title: 'How do I assign a co-editor to a manuscript?', content: 'Open the manuscript details, navigate to the "Editors" tab, and click "Assign Co-Editor".' },
    { id: '4', title: 'What file formats are supported for submission?', content: 'We currently support PDF, Word (DOCX), and LaTeX zip files for main manuscripts.' },
    { id: '5', title: 'How do I customize the review form for my journal?', content: 'Journal administrators can go to Settings > Review Forms to add, edit, or remove custom questions.' },
  ];

  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Support" subtitle="We're here to help. Get in touch with our team." icon={<HelpCircle size={28} />} />
      <div className="max-w-5xl mx-auto px-6 mt-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card hover className="text-center h-full">
              <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] mx-auto mb-4"><Mail size={20} /></div>
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-2">Email Support</h3>
              <p className="text-[13px] text-[var(--ink-faint)] mb-6">Response within 24 hours</p>
              <a href="mailto:support@lattice.io"><Button variant="outline" size="sm" className="w-full">support@lattice.io</Button></a>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card hover className="text-center h-full">
              <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] mx-auto mb-4"><MessageSquare size={20} /></div>
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-2">Live Chat</h3>
              <p className="text-[13px] text-[var(--ink-faint)] mb-6">Available 9am-6pm EST</p>
              <Button variant="outline" size="sm" className="w-full" onClick={() => setToastMsg('Connecting to a live agent...')}>Start Chat</Button>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card hover className="text-center h-full">
              <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-[var(--navy)] mx-auto mb-4"><BookOpen size={20} /></div>
              <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-2">Knowledge Base</h3>
              <p className="text-[13px] text-[var(--ink-faint)] mb-6">24/7 self-service articles</p>
              <Link to="/documentation"><Button variant="outline" size="sm" className="w-full">Browse Articles</Button></Link>
            </Card>
          </motion.div>
        </div>

        <Card>
          <h3 className="font-display font-semibold text-[var(--navy)] text-xl mb-6 pb-4 border-b border-[var(--rule)]">Frequently Asked</h3>
          <Accordion items={faqs} />
        </Card>
      </div>
      <Toast message={toastMsg} visible={!!toastMsg} onClose={() => setToastMsg('')} type="info" />
    </div>
  );
}

// ============ ABOUT ============
export function About() {
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="About Nurain.Designs" subtitle="Building the future of academic publishing infrastructure." icon={<Building size={28} />} />
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <Card className="mb-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--navy)] mb-4">Our Mission</h2>
          <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed mb-4">
            Academic peer review involves three user types with deeply conflicting needs: authors (who want fast, transparent progress),
            editors (who want powerful filtering and bulk actions across hundreds of manuscripts), and reviewers (who want minimal friction,
            often completing reviews on mobile between conference sessions). Legacy systems optimized for none of them.
          </p>
          <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
            At Nurain.Designs, we're rebuilding academic publishing infrastructure from the ground up — with a role-switching architecture,
            disciplined academic design, and auto-saving review forms that address the most common frustrations cited in user research.
          </p>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { num: '3', label: 'Full-Stack Developers' },
            { num: '1', label: 'UI Designer' },
            { num: '1', label: 'Publishing Consultant' },
          ].map(s => (
            <Card key={s.label} className="text-center py-8">
              <div className="font-mono text-3xl font-medium text-[var(--navy)] mb-2"><StatCounter value={Number(s.num)} /></div>
              <div className="text-[13px] text-[var(--ink-faint)] font-mono uppercase tracking-wide">{s.label}</div>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-4 pb-4 border-b border-[var(--rule)]">Project Specification</h3>
          <div className="space-y-3">
            {[
              ['Industry', 'Academic Publishing / Research Infrastructure'],
              ['Platform', 'Web (React + Django REST + PostgreSQL)'],
              ['Design Style', 'Academic Clarity, Workflow-Focused, Minimal Chrome'],
              ['Brand', 'Lattice'],
              ['Color Palette', 'Scholarly navy, manuscript beige, revision amber, accept green, reject red'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 py-3 border-b border-[var(--rule)] last:border-0">
                <span className="w-40 text-[13.5px] font-medium text-[var(--ink)]">{k}</span>
                <span className="text-[13.5px] text-[var(--ink-muted)]">{v}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="text-center mt-12">
          <Link to="/"><Button><ArrowRight size={16} className="rotate-180" /> Back to Platform</Button></Link>
        </div>
      </div>
    </div>
  );
}

// ============ BLOG ============
export function Blog() {
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const posts = [
    { title: 'Why Peer Review Still Matters in 2026', excerpt: 'Despite its flaws, peer review remains the gold standard. Here is how we can make it better.', date: 'Dec 1, 2026', tag: 'Industry', content: 'In an era of rapid preprints and AI-generated text, peer review acts as the essential filter for scientific truth. While critics point out its slowness and potential for bias, no other system has proven as effective at ensuring rigorous methodology. Our new approach focuses on reducing reviewer friction by implementing auto-save forms, mobile-friendly interfaces, and smart matching algorithms to ensure the right experts see the right papers at the right time.' },
    { title: 'The Hidden Cost of Legacy Peer Review Systems', excerpt: 'How much time and money are journals losing to outdated software?', date: 'Nov 15, 2026', tag: 'Research', content: 'Our recent study across 50 major journals revealed that editors spend an average of 14 hours per week fighting their own submission systems. From clunky UI that requires 20 clicks to assign a reviewer, to lost data during connection drops. These legacy systems are not just annoying; they are actively delaying the publication of critical research. It is time for a modern infrastructure built on current web standards.' },
    { title: 'Designing for Three Conflicting User Needs', excerpt: 'Lessons learned from building a role-switching architecture for scholarly publishing.', date: 'Oct 28, 2026', tag: 'Design', content: 'When we set out to build this platform, we realized we were designing for three completely different user personas. Authors want speed and transparency. Editors want control, filtering, and bulk actions. Reviewers want simplicity and respect for their time. Balancing these required a novel role-switching architecture where the UI adapts entirely based on the context of the user, keeping the same underlying data model but presenting it in radically different ways.' },
  ];
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Blog" subtitle="Insights on academic publishing, peer review, and research infrastructure." icon={<BookOpen size={28} />} />
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <div className="space-y-6">
          {posts.map((p, i) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="cursor-pointer" onClick={() => setSelectedPost(p)}>
                <Badge variant="indigo" className="mb-4">{p.tag}</Badge>
                <h3 className="font-display font-semibold text-[var(--navy)] text-xl mb-3">{p.title}</h3>
                <p className="text-[14.5px] text-[var(--ink-muted)] mb-6">{p.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-[var(--rule)]">
                  <span className="text-[12px] font-mono text-[var(--ink-faint)]">{p.date}</span>
                  <span className="text-[13px] text-[var(--navy)] font-medium flex items-center gap-1">Read more <ExternalLink size={14} /></span>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
      
      <Modal open={!!selectedPost} onClose={() => setSelectedPost(null)} title={selectedPost?.title}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-6 border-b border-[var(--rule)] pb-4">
            <Badge variant="indigo">{selectedPost?.tag}</Badge>
            <span className="text-[13px] font-mono text-[var(--ink-faint)]">{selectedPost?.date}</span>
          </div>
          <p className="text-[15px] text-[var(--ink)] leading-relaxed font-sans">{selectedPost?.content}</p>
          <div className="pt-6 mt-6 border-t border-[var(--rule)] flex justify-end">
            <Button onClick={() => setSelectedPost(null)}>Close Article</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ============ CAREERS ============
export function Careers() {
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const jobs = [
    { title: 'Senior Full-Stack Engineer', location: 'Remote', type: 'Full-time' },
    { title: 'Product Designer', location: 'Remote / London', type: 'Full-time' },
    { title: 'Academic Outreach Lead', location: 'Remote', type: 'Full-time' },
  ];
  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Careers" subtitle="Join us in building the future of academic publishing." icon={<Users size={28} />} />
      <div className="max-w-3xl mx-auto px-6 mt-12">
        <Card className="mb-8 text-center border border-[var(--rule-strong)]">
          <p className="text-[var(--ink-muted)] text-[15px] leading-relaxed">
            We're a small, remote-first team building tools used by thousands of researchers worldwide.
            If you care about open science and disciplined software design, we'd love to hear from you.
          </p>
        </Card>
        <div className="space-y-4">
          {jobs.map((j, i) => (
            <motion.div key={j.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="flex items-center justify-between py-5">
                <div>
                  <h3 className="font-display font-semibold text-[var(--navy)] text-lg mb-1">{j.title}</h3>
                  <p className="text-[13px] font-mono text-[var(--ink-faint)]">{j.location} · {j.type}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedJob(j)}>Apply <ArrowRight size={14} /></Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal open={!!selectedJob} onClose={() => setSelectedJob(null)} title={`Apply for ${selectedJob?.title}`}>
        <div className="space-y-4">
          <p className="text-[13px] font-mono text-[var(--ink-faint)] mb-6 pb-4 border-b border-[var(--rule)]">{selectedJob?.location} · {selectedJob?.type}</p>
          <div>
            <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Full Name</label>
            <input className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px] placeholder:text-[var(--ink-faint)]" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Email</label>
            <input type="email" className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px] placeholder:text-[var(--ink-faint)]" placeholder="jane@example.com" />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">LinkedIn / Portfolio URL</label>
            <input className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px] placeholder:text-[var(--ink-faint)]" placeholder="https://..." />
          </div>
          <div>
            <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Cover Letter</label>
            <textarea rows={4} className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px] placeholder:text-[var(--ink-faint)] resize-y min-h-[100px]" placeholder="Why are you a great fit?" />
          </div>
          <div className="pt-4">
             <Button className="w-full" onClick={() => setSelectedJob(null)}>Submit Application</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ============ CONTACT ============
export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setToastMsg('Please fill in all required fields.');
      setTimeout(() => setToastMsg(''), 3000);
      return;
    }
    setSent(true);
    setToastMsg('Message sent successfully! We\'ll get back to you shortly.');
    setTimeout(() => {
      setToastMsg('');
    }, 4000);
    setName('');
    setEmail('');
    setSubject('General Inquiry');
    setMessage('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[var(--paper-raised)] pb-20">
      <StaticNav />
      <PageHeader title="Contact" subtitle="Get in touch with the Nurain.Designs team." icon={<Mail size={28} />} />
      <div className="max-w-2xl mx-auto px-6 mt-12">
        <Card>
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[var(--green-bg)] border border-[var(--green)] flex items-center justify-center mx-auto mb-6">
                <Mail size={28} className="text-[var(--green-ink)]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--navy)] mb-3">Message Sent!</h3>
              <p className="text-[14px] text-[var(--ink-muted)] max-w-sm mx-auto">Thank you for reaching out. Our team will review your message and respond within 24 hours.</p>
            </motion.div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Your Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px]" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px]" placeholder="you@university.edu" />
              </div>
              <div>
                <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Subject</label>
                <select value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px]">
                  <option>General Inquiry</option>
                  <option>Sales / Demo Request</option>
                  <option>Technical Support</option>
                  <option>Partnership Proposal</option>
                </select>
              </div>
              <div>
                <label className="text-[12.5px] font-medium text-[var(--ink)] block mb-1.5">Message</label>
                <textarea rows={5} value={message} onChange={e => setMessage(e.target.value)} className="w-full px-3 py-2.5 rounded-[6px] border border-[var(--rule-strong)] bg-white focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[13.5px] resize-y min-h-[120px]" placeholder="How can we help?" />
              </div>
              <div className="pt-2">
                 <Button className="w-full" onClick={handleSend}>Send Message <Mail size={16} /></Button>
              </div>
            </div>
          )}
        </Card>
      </div>
      <Toast message={toastMsg} visible={!!toastMsg} onClose={() => setToastMsg('')} type={toastMsg.includes('successfully') ? 'success' : 'info'} />
    </div>
  );
}
