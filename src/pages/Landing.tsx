import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ScheduleDemoModal } from '../components/shared/WorkableModals';

import {
  Globe, ArrowRight, Check, Star, ChevronDown,
  FileText, BarChart3, Menu, X, BookOpen, Layers
} from 'lucide-react';
import { Button, Card, Badge, StatCounter, Accordion, Avatar, Modal } from '../components/ui/UIComponents';
import { useProfileData } from '../utils/useProfileData';
import { features, testimonials, faqItems, stats } from '../data/mockData';

// ============ NAVBAR ============
const LandingNav: React.FC = () => {
  const { dp } = useProfileData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = [
    { label: 'Features', href: '#features' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[var(--paper-raised)]/90 backdrop-blur-md shadow-sm border-b border-[var(--rule)]' : 'bg-[var(--paper)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-[4px] bg-[var(--amber)] flex items-center justify-center">
            <Layers size={18} className="text-white" />
          </div>
          <span className="font-display font-semibold italic text-xl text-[var(--navy)]">Lattice</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-[13.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">{l.label}</a>
          ))}
          <div className="w-[1px] h-4 bg-[var(--rule-strong)]"></div>
          <Link to="/author/dashboard" className="text-[13.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">Author</Link>
          <Link to="/editor/dashboard" className="text-[13.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">Editor</Link>
          <Link to="/reviewer/dashboard" className="text-[13.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">Reviewer</Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/author/dashboard" className="flex items-center gap-2 px-2 py-1.5 hover:bg-[var(--paper-raised)] border border-transparent hover:border-[var(--rule)] rounded-[6px] transition-colors">
            <Avatar name="Nurain Designs" size="sm" src={dp || "/images/profile-photo.jpg"} />
            <span className="hidden lg:inline text-[13px] font-medium text-[var(--ink)]">Nurain Designs</span>
          </Link>
          <Link to="/author/dashboard">
            <Button size="sm">Go to Portal <ArrowRight size={14} /></Button>
          </Link>
        </div>

        <button className="md:hidden p-2 text-[var(--ink)]" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--paper-raised)] border-t border-[var(--rule)] px-6 py-4 space-y-4"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block text-[var(--ink-muted)] font-medium py-2">{l.label}</a>
            ))}
            <div className="border-t border-[var(--rule)] pt-4 space-y-4">
               <Link to="/author/dashboard" onClick={() => setMobileOpen(false)} className="block text-[var(--ink-muted)] font-medium">Author Portal</Link>
               <Link to="/editor/dashboard" onClick={() => setMobileOpen(false)} className="block text-[var(--ink-muted)] font-medium">Editor Portal</Link>
               <Link to="/reviewer/dashboard" onClick={() => setMobileOpen(false)} className="block text-[var(--ink-muted)] font-medium">Reviewer Portal</Link>
               <Link to="/author/dashboard" onClick={() => setMobileOpen(false)} className="block w-full"><Button className="w-full">Get Started</Button></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ============ HERO ============
const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section className="relative flex items-center pt-32 pb-24 border-b border-[var(--rule)] bg-[var(--paper)]">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-5xl lg:text-[64px] font-semibold leading-[1.1] text-[var(--navy)] mb-6">
              Academic Peer Review<br />Management Platform
            </h1>

            <p className="text-[16px] text-[var(--ink-muted)] leading-relaxed mb-10 max-w-xl">
              End-to-end submission, review assignment and editorial decision system for academic journals. A disciplined replacement for legacy editorial software.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/author/dashboard">
                <Button size="lg">
                  Submit Manuscript <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/editor/dashboard">
                <Button size="lg" variant="outline">
                  Editor Portal
                </Button>
              </Link>
              <Link to="/reviewer/dashboard">
                <Button size="lg" variant="ghost">
                  Reviewer Portal
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 border-t border-[var(--rule)] pt-6 max-w-md">
              <div className="flex -space-x-3">
                {['Sarah Chen', 'James Wilson', 'Emily Zhang'].map((n, i) => (
                  <div key={n} className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-mono font-bold border-2 border-[var(--paper)] ${i===0?'bg-[var(--navy)]':i===1?'bg-[var(--amber)]':'bg-[var(--green)]'}`}>
                    {n.split(' ').map(w => w[0]).join('')}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[var(--amber)] mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-[12px] text-[var(--ink-faint)] font-mono uppercase tracking-wide">Trusted by 500+ journals</p>
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y }} className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="relative p-0 overflow-hidden border border-[var(--rule-strong)] shadow-xl" hover={false}>
                <div className="bg-[var(--navy)] p-6 border-b border-[var(--navy-soft)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[6px] bg-[var(--paper)] flex items-center justify-center">
                      <FileText size={20} className="text-[var(--navy)]" />
                    </div>
                    <div>
                      <div className="text-white font-display text-[18px] font-semibold">Manuscript Dashboard</div>
                      <div className="text-[var(--paper)] opacity-80 text-[13px]">12 active submissions</div>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4 bg-[var(--paper-raised)]">
                  {['Under Review', 'Revision Required', 'Accepted'].map((s, i) => (
                    <Link key={s} to="/author/dashboard" className="flex items-center justify-between py-3 border-b border-[var(--rule)] last:border-0 hover:bg-[var(--paper)] rounded-[4px] px-2 -mx-2 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-[var(--navy)]' : i === 1 ? 'bg-[var(--amber)]' : 'bg-[var(--green)]'}`} />
                        <span className="text-[14px] text-[var(--ink)]">{s}</span>
                      </div>
                      <span className="text-[18px] font-mono text-[var(--navy)]">
                        <StatCounter value={[5, 3, 4][i]} />
                      </span>
                    </Link>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============ STATS SECTION ============
const StatsSection: React.FC = () => (
  <section className="py-16 border-b border-[var(--rule)] bg-[var(--paper-raised)]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Total Submissions', value: stats.totalSubmissions, icon: '📄' },
          { label: 'Active Reviewers', value: stats.activeReviewers, icon: '👥' },
          { label: 'Papers Accepted', value: stats.accepted, icon: '✓' },
          { label: 'Avg. Days to Decision', value: stats.avgReviewDays, suffix: ' days', icon: '⏱️' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center p-4"
          >
            <div className="text-3xl mb-3 opacity-80">{s.icon}</div>
            <div className="text-3xl font-mono font-medium text-[var(--navy)] mb-2">
              <StatCounter value={s.value} suffix={s.suffix || ''} />
            </div>
            <div className="text-[12px] font-mono uppercase tracking-wide text-[var(--ink-faint)]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ============ FEATURES ============
const FeaturesSection: React.FC = () => (
  <section id="features" className="py-24 bg-[var(--paper)]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[var(--navy)] mb-4">
          Everything you need to publish faster
        </h2>
        <p className="text-[15px] text-[var(--ink-muted)]">Purpose-built for every role in the academic publishing workflow, avoiding generic interface paradigms.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={f.link || '#'} className="block h-full group">
              <Card className="h-full hover:border-[var(--navy)] transition-colors">
                <div className="w-12 h-12 rounded-[6px] bg-[var(--paper)] border border-[var(--rule)] flex items-center justify-center text-2xl mb-6 group-hover:bg-[var(--navy)] group-hover:text-white transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-display text-[18px] font-semibold text-[var(--navy)] mb-3">{f.title}</h3>
                <p className="text-[14px] text-[var(--ink-muted)] leading-relaxed">{f.description}</p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ============ WORKFLOW ============
const workflowSteps = [
  { step: '01', name: 'Submission', desc: 'Author uploads manuscript via multi-step wizard' },
  { step: '02', name: 'Editorial Check', desc: 'Editor reviews for scope and quality' },
  { step: '03', name: 'Reviewer Assignment', desc: 'Expert reviewers invited' },
  { step: '04', name: 'Peer Review', desc: 'Independent expert evaluation' },
  { step: '05', name: 'Revision', desc: 'Author addresses feedback' },
  { step: '06', name: 'Decision', desc: 'Accept, reject, or request revision' },
];

const WorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="workflow" className="py-24 border-y border-[var(--rule)] bg-[var(--paper-raised)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[var(--navy)] mb-4">
            A transparent editorial pipeline
          </h2>
          <p className="text-[15px] text-[var(--ink-muted)]">Every manuscript follows a clear, trackable path from submission to publication.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
          {workflowSteps.map((s, i) => (
            <motion.div
              key={s.step}
              className="text-center cursor-pointer"
              onClick={() => setActiveStep(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center font-mono font-bold text-[16px] mx-auto mb-4 transition-all duration-300 ${
                i === activeStep
                  ? 'bg-[var(--navy)] border-[var(--navy)] text-white shadow-lg shadow-[var(--navy)]/20'
                  : i < activeStep
                  ? 'bg-[var(--green-bg)] border-[var(--green)] text-[var(--green-ink)]'
                  : 'bg-[var(--paper)] border-[var(--rule-strong)] text-[var(--ink-muted)]'
              }`}>
                <StatCounter value={Number(s.step)} />
              </div>
              <h3 className={`font-medium text-[14px] mb-2 transition-colors duration-300 ${i === activeStep ? 'text-[var(--navy)]' : 'text-[var(--ink-muted)]'}`}>{s.name}</h3>
              <p className="text-[12px] text-[var(--ink-faint)] leading-tight">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============ PORTAL PREVIEWS ============
const PortalPreviews: React.FC = () => {
  const portals = [
    { title: 'Author Portal', desc: 'Submit manuscripts, track progress, respond to revisions — all in one place.', bg: 'bg-[var(--navy)]', link: '/author/dashboard', features: ['Multi-step submission wizard', 'Real-time status tracking', 'Co-author management', 'Revision response tools'] },
    { title: 'Editor Portal', desc: 'Manage submissions, assign reviewers, and make decisions efficiently.', bg: 'bg-[var(--navy-soft)]', link: '/editor/dashboard', features: ['Kanban submission queue', 'Bulk actions', 'AI reviewer matching', 'Analytics dashboard'] },
    { title: 'Reviewer Portal', desc: 'Complete reviews quickly with our mobile-first, auto-saving interface.', bg: 'bg-[var(--amber)]', link: '/reviewer/dashboard', features: ['Mobile-optimized forms', 'Auto-save drafts', 'Rating sliders', 'Conflict of interest checks'] },
  ];

  return (
    <section className="py-24 bg-[var(--paper)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[var(--navy)] mb-4">
            Built for every role
          </h2>
          <p className="text-[15px] text-[var(--ink-muted)]">Three purpose-built portals that work together seamlessly via role switching.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {portals.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="h-full p-0 overflow-hidden" hover>
                <div className={`${p.bg} p-8 border-b border-[var(--rule)]`}>
                  <h3 className="font-display text-2xl font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-white/80 text-[14px]">{p.desc}</p>
                </div>
                <div className="p-6 bg-[var(--paper-raised)]">
                  <ul className="space-y-4 mb-8">
                    {p.features.map(f => (
                      <li key={f} className="flex items-start gap-3 text-[13.5px] text-[var(--ink)]">
                        <Check size={16} className="text-[var(--green)] mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={p.link}>
                    <Button variant="outline" className="w-full">Explore {p.title.split(' ')[0]} <ArrowRight size={14} /></Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============ TESTIMONIALS ============
const TestimonialsSection: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<any>(null);
  return (
  <section id="testimonials" className="py-24 border-y border-[var(--rule)] bg-[var(--paper-raised)]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[var(--navy)] mb-4">
          Trusted by leading institutions
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <Card key={t.name} className="h-full cursor-pointer flex flex-col" onClick={() => setSelectedStory(t)}>
            <div className="flex items-center gap-1 text-[var(--amber)] mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="font-display text-[16px] text-[var(--ink)] leading-relaxed mb-8 italic flex-1">"{t.quote}"</p>
            <div className="flex items-center gap-4 pt-6 border-t border-[var(--rule)] mt-auto">
              <div className="w-10 h-10 rounded-[4px] bg-[var(--navy-soft)] flex items-center justify-center text-white font-mono font-bold text-xs">{t.avatar}</div>
              <div>
                <div className="font-medium text-[14px] text-[var(--navy)]">{t.name}</div>
                <div className="text-[12px] text-[var(--ink-faint)]">{t.role}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!selectedStory} onClose={() => setSelectedStory(null)} title="Customer Success Story">
        <div className="space-y-6">
          <div className="flex items-center gap-4 border-b border-[var(--rule)] pb-6">
            <div className="w-16 h-16 rounded-[4px] bg-[var(--navy-soft)] flex items-center justify-center text-white font-mono font-bold text-xl">{selectedStory?.avatar}</div>
            <div>
              <div className="text-xl font-display font-semibold text-[var(--navy)]">{selectedStory?.name}</div>
              <div className="text-[var(--ink-muted)] text-[14px]">{selectedStory?.role}</div>
            </div>
          </div>
          <div className="bg-[var(--paper)] p-6 rounded-[8px] border border-[var(--rule)]">
            <h4 className="font-semibold text-[var(--navy)] mb-2">The Challenge</h4>
            <p className="text-[14px] text-[var(--ink-muted)] mb-6">Before switching to Lattice, their team struggled with fragmented communication, slow reviewer response times, and clunky legacy software that delayed decisions.</p>
            <h4 className="font-semibold text-[var(--navy)] mb-2">The Solution</h4>
            <p className="text-[14px] text-[var(--ink-muted)] mb-6">By adopting our modern peer review infrastructure, they automated their workflow and unified their processes into a single, cohesive design system.</p>
            <h4 className="font-semibold text-[var(--navy)] mb-2">The Result</h4>
            <p className="font-display italic text-[15px] text-[var(--ink)]">"{selectedStory?.quote}"</p>
          </div>
          <div className="flex justify-end pt-4">
            <Button onClick={() => setSelectedStory(null)}>Close</Button>
          </div>
        </div>
      </Modal>
    </div>
  </section>
  );
};

// ============ FAQ ============
const FAQSection: React.FC = () => (
  <section id="faq" className="py-24 bg-[var(--paper)]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[var(--navy)] mb-4">
          Frequently asked questions
        </h2>
      </div>
      <Accordion items={faqItems.map(f => ({ id: f.q, title: f.q, content: f.a }))} />
    </div>
  </section>
);

// ============ CTA ============
const CTASection: React.FC<{ onScheduleDemo?: () => void }> = ({ onScheduleDemo }) => (
  <section className="py-24 bg-[var(--paper)] pb-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-[var(--navy)] rounded-[12px] p-16 lg:p-20 text-center relative overflow-hidden border border-[var(--navy-soft)]">
        <div className="relative z-10">
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-white mb-6">Ready to modernize your journal?</h2>
          <p className="text-[16px] text-white/80 mb-10 max-w-xl mx-auto">Join leading academic institutions on Lattice to accelerate their editorial workflow.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/author/dashboard"><Button size="lg" variant="secondary">Start Free Trial <ArrowRight size={16} /></Button></Link>
            <button onClick={onScheduleDemo} className="px-6 py-3 rounded-[6px] bg-transparent border border-white/30 text-white font-medium hover:bg-white/10 transition-colors">Schedule Demo</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ============ FOOTER ============
const Footer: React.FC = () => (
  <footer className="bg-[var(--paper-raised)] border-t border-[var(--rule)] py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-[4px] bg-[var(--amber)] flex items-center justify-center">
              <Layers size={18} className="text-white" />
            </div>
            <span className="font-display font-semibold italic text-xl text-[var(--navy)]">Lattice</span>
          </Link>
          <p className="text-[13.5px] text-[var(--ink-muted)] leading-relaxed">Modern peer review management for academic journals. Built for researchers, by researchers at Nurain.Designs.</p>
        </div>
        {[
          { title: 'Portals', links: [{ label: 'Author Portal', href: '/author/dashboard' }, { label: 'Editor Portal', href: '/editor/dashboard' }, { label: 'Reviewer Portal', href: '/reviewer/dashboard' }, { label: 'Submit Paper', href: '/author/submit' }] },
          { title: 'Resources', links: [{ label: 'Documentation', href: '/docs' }, { label: 'API Reference', href: '/api' }, { label: 'Migration Guide', href: '/migration' }, { label: 'Support', href: '/support' }] },
          { title: 'Company', links: [{ label: 'About Nurain.Designs', href: '/about' }, { label: 'Blog', href: '/blog' }, { label: 'Careers', href: '/careers' }, { label: 'Contact', href: '/contact' }] },
        ].map(col => (
          <div key={col.title}>
            <h4 className="font-semibold text-[var(--navy)] mb-5 text-[14px]">{col.title}</h4>
            <ul className="space-y-3 text-[13.5px]">
              {col.links.map(l => <li key={l.label}><Link to={l.href} className="text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--rule)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-[var(--ink-faint)]">
        <p>
          © 2026 Lattice · <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--navy)] transition-colors underline decoration-[var(--rule-strong)] underline-offset-2">Nurain.Designs</a>. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link to="#" className="flex items-center gap-2 hover:text-[var(--navy)] transition-colors">
            <Globe size={14} /> <span className="hidden sm:inline">English (US)</span>
          </Link>
          <Link to="#" className="hover:text-[var(--navy)] transition-colors">Privacy</Link>
          <Link to="#" className="hover:text-[var(--navy)] transition-colors">Terms</Link>
          <Link to="#" className="hover:text-[var(--navy)] transition-colors">System Status</Link>
        </div>
      </div>
    </div>
  </footer>
);

// ============ MAIN LANDING ============
export default function Landing() {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <>
      <ScheduleDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      <div className="min-h-screen bg-[var(--paper)]">
        <LandingNav />
        <Hero />
        <StatsSection />
        <FeaturesSection />
        <WorkflowSection />
        <PortalPreviews />
        <TestimonialsSection />
        <FAQSection />
        <CTASection onScheduleDemo={() => setDemoOpen(true)} />
        <Footer />
      </div>
    </>
  );
}
