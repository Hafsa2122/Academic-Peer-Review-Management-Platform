import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ScheduleDemoModal } from '../components/shared/WorkableModals';

import {
  Zap, Shield, Globe, ArrowRight, Check, Star, ChevronDown,
  FileText, BarChart3, Menu, X, BookOpen
} from 'lucide-react';
import { Button, Card, Badge, StatCounter, Accordion, Avatar, Modal } from '../components/ui/UIComponents';
import { useProfileData } from '../utils/useProfileData';
import { FloatingBlobs, FloatingParticles, GridPattern } from '../components/shared/AnimatedBackground';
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Zap size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl text-slate-900">PeerReview</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">{l.label}</a>
          ))}
          <Link to="/author/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Author</Link>
          <Link to="/editor/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Editor</Link>
          <Link to="/reviewer/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Reviewer</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/author/dashboard" className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors rounded-xl hover:bg-slate-50">
            <Avatar name="Nurain Designs" size="sm" src={dp || "/images/profile-photo.jpg"} />
            <span className="hidden lg:inline font-semibold">Nurain Designs</span>
          </Link>
          <Link to="/author/dashboard">
            <Button size="sm">Go to Portal <ArrowRight size={16} /></Button>
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block text-slate-600 font-medium py-2">{l.label}</a>
            ))}
            <Link to="/author/dashboard" onClick={() => setMobileOpen(false)} className="block w-full"><Button className="w-full">Get Started</Button></Link>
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
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <FloatingBlobs />
      <FloatingParticles count={25} />
      <GridPattern />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >


            <h1 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight text-slate-900 mb-6">
              Academic Peer Review
              <br />
              <span className="gradient-text">Management Platform</span>
            </h1>

            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed mb-10 max-w-xl">
              End-to-end submission, review assignment and editorial decision system for academic journals. A modern replacement for ScholarOne and Editorial Manager.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/author/dashboard">
                <Button size="lg" glow>
                  Start as Author <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/editor/dashboard">
                <Button size="lg" variant="outline">
                  Enter Editor Portal
                </Button>
              </Link>
              <Link to="/reviewer/dashboard">
                <Button size="lg" variant="ghost">
                  Reviewer Dashboard
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {['Sarah Chen', 'James Wilson', 'Emily Zhang', 'Raj Patel'].map(n => (
                  <div key={n} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                    {n.split(' ').map(w => w[0]).join('')}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-500">Trusted by 500+ journals worldwide</p>
              </div>
            </div>
          </motion.div>

          {/* Floating illustration */}
          <motion.div style={{ y }} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Main dashboard card */}
              <div className="floating-slow">
                <Card className="relative overflow-hidden p-0" hover={false}>
                  <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <FileText size={20} className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-bold">Manuscript Dashboard</div>
                        <div className="text-white/70 text-sm">12 active submissions</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    {['Under Review', 'Revision Required', 'Accepted'].map((s, i) => (
                      <motion.div
                        key={s}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.15 }}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-indigo-500' : i === 1 ? 'bg-amber-500' : 'bg-green-500'}`} />
                          <span className="text-sm font-medium text-slate-700">{s}</span>
                        </div>
                        <span className="text-2xl font-bold text-slate-900">{[5, 3, 4][i]}</span>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Floating reviewer card */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="hidden md:block absolute md:-left-12 lg:-left-24 top-20 z-30"
              >
                <Card className="p-4 shadow-xl" hover={false}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-white font-bold">KM</div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">Prof. Moore</div>
                      <div className="text-xs text-slate-500">Review completed</div>
                    </div>
                    <div className="ml-auto text-green-500"><Check size={20} /></div>
                  </div>
                </Card>
              </motion.div>

              {/* Floating stat card */}
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="hidden md:block absolute md:-right-12 lg:-right-24 bottom-16 z-30"
              >
                <Card className="p-4 shadow-xl" hover={false}>
                  <div className="text-xs text-slate-500 font-medium mb-1">Avg. Review Time</div>
                  <div className="text-3xl font-black gradient-text">28 <span className="text-lg">days</span></div>
                  <div className="text-xs text-green-600 font-semibold">↓ 40% faster</div>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============ STATS SECTION ============
const StatsSection: React.FC = () => (
  <section className="relative py-20 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Submissions', value: stats.totalSubmissions, icon: '📄' },
          { label: 'Active Reviewers', value: stats.activeReviewers, icon: '👥' },
          { label: 'Papers Accepted', value: stats.accepted, icon: '✓' },
          { label: 'Avg. Days to Decision', value: stats.avgReviewDays, suffix: ' days', icon: '⚡' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Card glass hover>
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="text-3xl lg:text-4xl font-black text-slate-900 mb-1">
                <StatCounter value={s.value} suffix={s.suffix || ''} />
              </div>
              <div className="text-sm text-slate-500 font-medium">{s.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ============ FEATURES ============
const FeaturesSection: React.FC = () => (
  <section id="features" className="relative py-24">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <Badge variant="indigo" className="mb-4">Features</Badge>
        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
          Everything you need to <span className="gradient-text">publish faster</span>
        </h2>
        <p className="text-lg text-slate-600">Purpose-built for every role in the academic publishing workflow.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={f.link || '#'} className="block h-full group">
              <Card className="h-full border border-slate-100/50 hover:border-indigo-200 transition-colors" gradient hover>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{f.description}</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Try it out <ArrowRight size={16} />
                </div>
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
  { step: '01', name: 'Submission', desc: 'Author uploads manuscript via multi-step wizard', color: 'from-indigo-500 to-violet-500' },
  { step: '02', name: 'Editorial Check', desc: 'Editor reviews for scope and quality', color: 'from-cyan-500 to-teal-500' },
  { step: '03', name: 'Reviewer Assignment', desc: 'AI-matched reviewers invited', color: 'from-violet-500 to-pink-500' },
  { step: '04', name: 'Peer Review', desc: 'Independent expert evaluation', color: 'from-amber-500 to-orange-500' },
  { step: '05', name: 'Revision', desc: 'Author addresses feedback', color: 'from-rose-500 to-red-500' },
  { step: '06', name: 'Decision', desc: 'Accept, reject, or request revision', color: 'from-green-500 to-emerald-500' },
];

const WorkflowSection: React.FC = () => (
  <section id="workflow" className="relative py-24 bg-gradient-to-b from-white to-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <Badge variant="cyan" className="mb-4">Workflow</Badge>
        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
          A transparent <span className="gradient-text">editorial pipeline</span>
        </h2>
        <p className="text-lg text-slate-600">Every manuscript follows a clear, trackable path from submission to publication.</p>
      </motion.div>

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-[88px] left-0 right-0 h-1 connector-glow rounded-full" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 relative">
          {workflowSteps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative text-center"
            >
              <div className={`w-20 h-20 rounded-[24px] bg-gradient-to-br ${s.color} flex items-center justify-center text-white font-black text-2xl mx-auto mb-4 shadow-xl relative z-10`}>
                {s.step}
                {i < workflowSteps.length - 1 && <ChevronDown className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 text-slate-300" size={20} />}
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{s.name}</h3>
              <p className="text-sm text-slate-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ============ PORTAL PREVIEWS ============
const PortalPreviews: React.FC = () => {
  const portals = [
    { title: 'Author Portal', desc: 'Submit manuscripts, track progress, respond to revisions — all in one place.', color: 'from-indigo-500 to-violet-600', link: '/author/dashboard', features: ['Multi-step submission wizard', 'Real-time status tracking', 'Co-author management', 'Revision response tools'] },
    { title: 'Editor Portal', desc: 'Manage submissions, assign reviewers, and make decisions efficiently.', color: 'from-cyan-500 to-teal-600', link: '/editor/dashboard', features: ['Kanban submission queue', 'Bulk actions', 'AI reviewer matching', 'Analytics dashboard'] },
    { title: 'Reviewer Portal', desc: 'Complete reviews quickly with our mobile-first, auto-saving interface.', color: 'from-pink-500 to-rose-600', link: '/reviewer/dashboard', features: ['Mobile-optimized forms', 'Auto-save drafts', 'Rating sliders', 'Conflict of interest checks'] },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <Badge variant="violet" className="mb-4">Portals</Badge>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Built for <span className="gradient-text">every role</span>
          </h2>
          <p className="text-lg text-slate-600">Three purpose-built portals that work together seamlessly.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {portals.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full p-0 overflow-hidden" hover>
                <div className={`bg-gradient-to-br ${p.color} p-8`}>
                  <h3 className="text-2xl font-black text-white mb-2">{p.title}</h3>
                  <p className="text-white/80">{p.desc}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <Check size={12} className="text-green-600" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={p.link}>
                    <Button variant="outline" className="w-full">Explore Portal <ArrowRight size={16} /></Button>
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
  <section id="testimonials" className="py-24 bg-gradient-to-b from-slate-50 to-white">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <Badge variant="green" className="mb-4">Loved by researchers</Badge>
        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
          Trusted by leading <span className="gradient-text">academic institutions</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <Card className="h-full cursor-pointer group flex flex-col" hover onClick={() => setSelectedStory(t)}>
              <div className="flex items-center gap-1 text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold">{t.avatar}</div>
                <div className="flex-1">
                  <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-600">
                  <ArrowRight size={18} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Modal open={!!selectedStory} onClose={() => setSelectedStory(null)} title="Customer Success Story">
        <div className="space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-xl">{selectedStory?.avatar}</div>
            <div>
              <div className="text-xl font-bold text-slate-900">{selectedStory?.name}</div>
              <div className="text-slate-500">{selectedStory?.role}</div>
            </div>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 mb-2">The Challenge</h4>
            <p className="text-slate-600 mb-4">Before switching to our platform, their team struggled with fragmented communication, slow reviewer response times, and clunky legacy software that delayed critical publication decisions by weeks.</p>
            <h4 className="font-bold text-slate-900 mb-2">The Solution</h4>
            <p className="text-slate-600 mb-4">By adopting our modern peer review infrastructure, they automated their workflow and utilized AI-driven reviewer matching to find the perfect experts instantly.</p>
            <h4 className="font-bold text-slate-900 mb-2">The Result</h4>
            <p className="text-slate-700 font-medium italic">"{selectedStory?.quote}"</p>
          </div>
          <div className="flex justify-end pt-2">
            <Button onClick={() => setSelectedStory(null)}>Close Case Study</Button>
          </div>
        </div>
      </Modal>
    </div>
  </section>
  );
};

// ============ FAQ ============
const FAQSection: React.FC = () => (
  <section id="faq" className="py-24">
    <div className="max-w-3xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <Badge variant="amber" className="mb-4">FAQ</Badge>
        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
          Frequently asked <span className="gradient-text">questions</span>
        </h2>
      </motion.div>

      <Accordion items={faqItems.map(f => ({ id: f.q, title: f.q, content: f.a }))} />
    </div>
  </section>
);

// ============ CTA ============
const CTASection: React.FC<{ onScheduleDemo?: () => void }> = ({ onScheduleDemo }) => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative rounded-[32px] overflow-hidden"
      >
        <div className="animated-gradient p-16 lg:p-24 text-center relative">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">Ready to modernize your journal?</h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">Join hundreds of journals already using this platform to accelerate their editorial workflow.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/author/dashboard"><Button size="lg" variant="secondary" glow>Start Free Trial <ArrowRight size={18} /></Button></Link>
              <button onClick={onScheduleDemo} className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur text-white font-semibold hover:bg-white/20 transition-all">Schedule Demo</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// ============ FOOTER ============
const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl text-white">PeerReview</span>
          </div>
          <p className="text-sm leading-relaxed">Modern peer review management for academic journals. Built for researchers, by researchers at Nurain.Designs.</p>
        </div>
        {[
          { title: 'Portals', links: [{ label: 'Author Portal', href: '/author/dashboard' }, { label: 'Editor Portal', href: '/editor/dashboard' }, { label: 'Reviewer Portal', href: '/reviewer/dashboard' }, { label: 'Submit Paper', href: '/author/submit' }] },
          { title: 'Resources', links: [{ label: 'Documentation', href: '/docs' }, { label: 'API Reference', href: '/api' }, { label: 'Migration Guide', href: '/migration' }, { label: 'Support', href: '/support' }] },
          { title: 'Company', links: [{ label: 'About Nurain.Designs', href: '/about' }, { label: 'Blog', href: '/blog' }, { label: 'Careers', href: '/careers' }, { label: 'Contact', href: '/contact' }] },
        ].map(col => (
          <div key={col.title}>
            <h4 className="text-white font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2 text-sm">
              {col.links.map(l => <li key={l.label}><Link to={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>
          © 2026 PeerReview · <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-2">Nurain.Designs</a>. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link to="#" className="flex items-center gap-2 hover:text-white transition-colors" title="Change Region">
            <Globe size={16} /> <span className="hidden sm:inline">English (US)</span>
          </Link>
          <Link to="#" className="flex items-center gap-2 hover:text-white transition-colors" title="Privacy Policy">
            <Shield size={16} /> <span className="hidden sm:inline">Privacy</span>
          </Link>
          <Link to="#" className="flex items-center gap-2 hover:text-white transition-colors" title="Terms of Service">
            <BookOpen size={16} /> <span className="hidden sm:inline">Terms</span>
          </Link>
          <Link to="#" className="flex items-center gap-2 hover:text-white transition-colors" title="System Status">
            <BarChart3 size={16} /> <span className="hidden sm:inline">System Status</span>
          </Link>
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
      <div className="min-h-screen bg-white">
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
