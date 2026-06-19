import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, Button, Badge, Modal, Accordion, Toast } from '../components/ui/UIComponents';
import { FloatingBlobs, GridPattern } from '../components/shared/AnimatedBackground';
import { Zap, ArrowRight, BookOpen, Code, Database, HelpCircle, FileText, Users, Building, Mail, ExternalLink, ChevronRight, MessageSquare } from 'lucide-react';

// Shared Page Header
function PageHeader({ title, subtitle, icon }: { title: string; subtitle: string; icon: React.ReactNode }) {
  return (
    <div className="relative pt-32 pb-16 overflow-hidden">
      <FloatingBlobs />
      <GridPattern />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/25 mb-6">
            {icon}
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4">{title}</h1>
          <p className="text-lg text-slate-600">{subtitle}</p>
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
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Zap size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl text-slate-900">PeerReview</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 px-4 py-2">← Back to Home</Link>
          <Link to="/author/dashboard"><Button size="sm">Open Dashboard</Button></Link>
        </div>
      </div>
    </motion.nav>
  );
}

// ============ DOCUMENTATION ============
export function Documentation() {
  const sections = [
    { title: 'Getting Started', desc: 'Set up your account, configure your journal, and submit your first manuscript.', icon: <Zap size={24} />, items: ['Quick Start Guide', 'Account Setup', 'Journal Configuration', 'First Submission'] },
    { title: 'Author Guide', desc: 'Learn how to submit manuscripts, track progress, and respond to revisions.', icon: <FileText size={24} />, items: ['Submission Wizard', 'File Requirements', 'Cover Letters', 'Revision Process'] },
    { title: 'Editor Guide', desc: 'Manage your editorial queue, assign reviewers, and make decisions.', icon: <Users size={24} />, items: ['Submission Queue', 'Reviewer Assignment', 'Decision Letters', 'Bulk Actions'] },
    { title: 'Reviewer Guide', desc: 'Complete reviews efficiently with our form builder and auto-save.', icon: <BookOpen size={24} />, items: ['Review Invitations', 'Completing Reviews', 'Rating Criteria', 'Confidential Comments'] },
  ];
  return (
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Documentation" subtitle="Everything you need to get the most out of PeerReview." icon={<BookOpen size={32} />} />
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-600">{s.icon}</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{s.title}</h3>
                    <p className="text-sm text-slate-500">{s.desc}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {s.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 cursor-pointer">
                      <ChevronRight size={14} /> {item}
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
    { method: 'GET', path: '/api/v1/manuscripts', desc: 'List all manuscripts', color: 'bg-green-100 text-green-700' },
    { method: 'POST', path: '/api/v1/manuscripts', desc: 'Create a new submission', color: 'bg-blue-100 text-blue-700' },
    { method: 'GET', path: '/api/v1/manuscripts/:id', desc: 'Get manuscript details', color: 'bg-green-100 text-green-700' },
    { method: 'POST', path: '/api/v1/reviews', desc: 'Submit a review', color: 'bg-blue-100 text-blue-700' },
    { method: 'GET', path: '/api/v1/reviewers', desc: 'Search reviewers', color: 'bg-green-100 text-green-700' },
    { method: 'POST', path: '/api/v1/decisions', desc: 'Record editorial decision', color: 'bg-blue-100 text-blue-700' },
  ];
  return (
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="API Reference" subtitle="Integrate PeerReview with your existing systems using our REST API." icon={<Code size={32} />} />
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="indigo">v1.0</Badge>
            <code className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">https://api.peerreview.io/v1</code>
          </div>
          <p className="text-slate-600">Base URL for all API requests. Requires Bearer token authentication.</p>
        </Card>
        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-6">Endpoints</h3>
          <div className="space-y-3">
            {endpoints.map((e, i) => (
              <motion.div key={e.path} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold font-mono ${e.color}`}>{e.method}</span>
                <code className="font-mono text-sm text-slate-900 flex-1">{e.path}</code>
                <span className="text-sm text-slate-500">{e.desc}</span>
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
    { num: '05', title: 'Go Live', desc: 'Launch your journal on PeerReview with dedicated support from our team.' },
  ];
  return (
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Migration Guide" subtitle="Switch from ScholarOne or Editorial Manager in just 2-4 weeks." icon={<Database size={32} />} />
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <div className="relative">
          <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-indigo-500 to-cyan-500" />
          {steps.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="relative flex gap-6 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-lg shadow-lg flex-shrink-0 z-10">
                {s.num}
              </div>
              <Card hover className="flex-1">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{s.title}</h3>
                <p className="text-slate-600">{s.desc}</p>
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
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Support" subtitle="We're here to help. Get in touch with our team." icon={<HelpCircle size={32} />} />
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card hover className="text-center h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white mx-auto mb-4 shadow-lg"><Mail size={28} /></div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Email Support</h3>
              <p className="text-sm text-slate-500 mb-4">Response within 24 hours</p>
              <a href="mailto:support@peerreview.io"><Button variant="outline" size="sm">support@peerreview.io</Button></a>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card hover className="text-center h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white mx-auto mb-4 shadow-lg"><MessageSquare size={28} /></div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Live Chat</h3>
              <p className="text-sm text-slate-500 mb-4">Available 9am-6pm EST</p>
              <Button variant="outline" size="sm" onClick={() => setToastMsg('Connecting to a live agent...')}>Start Chat</Button>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card hover className="text-center h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white mx-auto mb-4 shadow-lg"><BookOpen size={28} /></div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Knowledge Base</h3>
              <p className="text-sm text-slate-500 mb-4">24/7 self-service articles</p>
              <Link to="/documentation"><Button variant="outline" size="sm">Browse Articles</Button></Link>
            </Card>
          </motion.div>
        </div>

        <Card>
          <h3 className="font-bold text-slate-900 text-xl mb-6">Frequently Asked</h3>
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
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="About Nurain.Designs" subtitle="Building the future of academic publishing infrastructure." icon={<Building size={32} />} />
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <Card className="mb-6">
          <h2 className="text-2xl font-black text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Academic peer review involves three user types with deeply conflicting needs: authors (who want fast, transparent progress),
            editors (who want powerful filtering and bulk actions across hundreds of manuscripts), and reviewers (who want minimal friction,
            often completing reviews on mobile between conference sessions). Legacy systems optimized for none of them.
          </p>
          <p className="text-slate-600 leading-relaxed">
            At Nurain.Designs, we're rebuilding academic publishing infrastructure from the ground up — with a role-switching architecture,
            spreadsheet-inspired bulk action model, and auto-saving review forms that address the most common frustrations cited in user research.
          </p>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {[
            { num: '3', label: 'Full-Stack Developers' },
            { num: '1', label: 'UI Designer' },
            { num: '1', label: 'Academic Publishing Consultant' },
          ].map(s => (
            <Card key={s.label} className="text-center">
              <div className="text-4xl font-black gradient-text mb-1">{s.num}</div>
              <div className="text-sm text-slate-500">{s.label}</div>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="font-bold text-slate-900 text-lg mb-4">Project Specification</h3>
          <div className="space-y-3">
            {[
              ['Industry', 'Academic Publishing / Research Infrastructure'],
              ['Platform', 'Web (React + Django REST + PostgreSQL)'],
              ['Design Style', 'Academic Clarity, Workflow-Focused, Minimal Chrome'],
              ['Duration', '16 weeks'],
              ['Color Palette', 'Scholarly navy, manuscript white, revision amber, accept green, reject red'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 py-2 border-b border-slate-50 last:border-0">
                <span className="w-32 text-sm font-semibold text-slate-500">{k}</span>
                <span className="text-sm text-slate-900">{v}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="text-center mt-12">
          <Link to="/"><Button glow><ArrowRight size={16} className="rotate-180" /> Back to Platform</Button></Link>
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
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Blog" subtitle="Insights on academic publishing, peer review, and research infrastructure." icon={<BookOpen size={32} />} />
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className="space-y-6">
          {posts.map((p, i) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="cursor-pointer" onClick={() => setSelectedPost(p)}>
                <Badge variant="indigo" className="mb-3">{p.tag}</Badge>
                <h3 className="font-bold text-slate-900 text-xl mb-2 hover:text-indigo-600 transition-colors">{p.title}</h3>
                <p className="text-slate-600 mb-3">{p.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{p.date}</span>
                  <span className="text-sm text-indigo-600 font-semibold flex items-center gap-1">Read more <ExternalLink size={14} /></span>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
      
      <Modal open={!!selectedPost} onClose={() => setSelectedPost(null)} title={selectedPost?.title}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <Badge variant="indigo">{selectedPost?.tag}</Badge>
            <span className="text-sm text-slate-500">{selectedPost?.date}</span>
          </div>
          <p className="text-slate-700 leading-relaxed text-lg">{selectedPost?.content}</p>
          <div className="pt-6 mt-6 border-t border-slate-100 flex justify-end">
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
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Careers" subtitle="Join us in building the future of academic publishing." icon={<Users size={32} />} />
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <Card className="mb-8 text-center">
          <p className="text-slate-600 text-lg leading-relaxed">
            We're a small, remote-first team building tools used by thousands of researchers worldwide.
            If you care about open science and great software, we'd love to hear from you.
          </p>
        </Card>
        <div className="space-y-3">
          {jobs.map((j, i) => (
            <motion.div key={j.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card hover className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">{j.title}</h3>
                  <p className="text-sm text-slate-500">{j.location} · {j.type}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedJob(j)}>Apply <ArrowRight size={14} /></Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal open={!!selectedJob} onClose={() => setSelectedJob(null)} title={`Apply for ${selectedJob?.title}`}>
        <div className="space-y-4">
          <p className="text-sm text-slate-500 mb-4">{selectedJob?.location} · {selectedJob?.type}</p>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Full Name</label>
            <input className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Email</label>
            <input type="email" className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="jane@example.com" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">LinkedIn / Portfolio URL</label>
            <input className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="https://..." />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Cover Letter</label>
            <textarea rows={4} className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none" placeholder="Why are you a great fit?" />
          </div>
          <Button className="w-full" glow onClick={() => setSelectedJob(null)}>Submit Application</Button>
        </div>
      </Modal>
    </div>
  );
}

// ============ CONTACT ============
export function Contact() {
  return (
    <div className="min-h-screen bg-slate-50">
      <StaticNav />
      <PageHeader title="Contact" subtitle="Get in touch with the Nurain.Designs team." icon={<Mail size={32} />} />
      <div className="max-w-2xl mx-auto px-6 pb-20">
        <Card>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Your Name</label>
              <input className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="John Doe" />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="you@university.edu" />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Subject</label>
              <select className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20">
                <option>General Inquiry</option>
                <option>Sales / Demo Request</option>
                <option>Technical Support</option>
                <option>Partnership Proposal</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none" placeholder="How can we help?" />
            </div>
            <Button className="w-full" glow>Send Message <Mail size={16} /></Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
