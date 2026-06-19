export const manuscripts = [
  {
    id: 'MS-2024-001',
    title: 'Machine Learning Approaches to Protein Folding Dynamics',
    author: 'Dr. Sarah Chen',
    coAuthors: ['Prof. Michael Roberts', 'Dr. Lisa Park'],
    journal: 'Journal of Computational Biology',
    status: 'under_review',
    submittedDate: '2024-11-15',
    dueDate: '2024-12-20',
    reviewers: 3,
    reviewsCompleted: 2,
    abstract: 'We present a novel deep learning framework...',
    version: 2,
  },
  {
    id: 'MS-2024-002',
    title: 'Climate Model Predictions for Arctic Ice Coverage',
    author: 'Prof. James Wilson',
    coAuthors: ['Dr. Anna Kowalski'],
    journal: 'Environmental Research Letters',
    status: 'revision_requested',
    submittedDate: '2024-10-22',
    dueDate: '2024-12-15',
    reviewers: 3,
    reviewsCompleted: 3,
    abstract: 'This study evaluates CMIP6 models...',
    version: 1,
  },
  {
    id: 'MS-2024-003',
    title: 'Quantum Computing Applications in Drug Discovery',
    author: 'Dr. Emily Zhang',
    coAuthors: [],
    journal: 'Nature Quantum Information',
    status: 'submitted',
    submittedDate: '2024-12-01',
    dueDate: '2025-01-15',
    reviewers: 0,
    reviewsCompleted: 0,
    abstract: 'We demonstrate quantum advantage...',
    version: 1,
  },
  {
    id: 'MS-2024-004',
    title: 'Neural Correlates of Consciousness in Meditation',
    author: 'Dr. Raj Patel',
    coAuthors: ['Dr. Maya Singh', 'Prof. David Kim'],
    journal: 'Frontiers in Neuroscience',
    status: 'accepted',
    submittedDate: '2024-09-10',
    dueDate: '2024-12-01',
    reviewers: 2,
    reviewsCompleted: 2,
    abstract: 'fMRI studies reveal...',
    version: 3,
  },
  {
    id: 'MS-2024-005',
    title: 'Sustainable Battery Technologies Using Graphene',
    author: 'Dr. Maria Santos',
    coAuthors: ['Dr. Tom Baker'],
    journal: 'Advanced Energy Materials',
    status: 'rejected',
    submittedDate: '2024-08-05',
    dueDate: '2024-10-01',
    reviewers: 2,
    reviewsCompleted: 2,
    abstract: 'A new approach to...',
    version: 1,
  },
  {
    id: 'MS-2024-006',
    title: 'CRISPR Gene Editing for Rare Genetic Disorders',
    author: 'Dr. Alex Johnson',
    coAuthors: ['Prof. Helen White', 'Dr. Ken Lee'],
    journal: 'Cell Reports',
    status: 'editorial_check',
    submittedDate: '2024-12-05',
    dueDate: '2024-12-12',
    reviewers: 0,
    reviewsCompleted: 0,
    abstract: 'Clinical trials show...',
    version: 1,
  },
];

export const reviewers = [
  { id: 1, name: 'Prof. Katherine Moore', affiliation: 'MIT', expertise: ['Machine Learning', 'Computational Biology'], hIndex: 45, reviewsCompleted: 12, avgResponseTime: '3 days', status: 'available', avatar: 'KM' },
  { id: 2, name: 'Dr. Robert Liu', affiliation: 'Stanford', expertise: ['Quantum Computing', 'Physics'], hIndex: 38, reviewsCompleted: 8, avgResponseTime: '5 days', status: 'busy', avatar: 'RL' },
  { id: 3, name: 'Prof. Sarah Williams', affiliation: 'Harvard', expertise: ['Neuroscience', 'Psychology'], hIndex: 52, reviewsCompleted: 15, avgResponseTime: '2 days', status: 'available', avatar: 'SW' },
  { id: 4, name: 'Dr. Michael Chen', affiliation: 'UC Berkeley', expertise: ['Climate Science', 'Atmospheric Physics'], hIndex: 31, reviewsCompleted: 10, avgResponseTime: '4 days', status: 'available', avatar: 'MC' },
  { id: 5, name: 'Prof. Diana Ross', affiliation: 'Oxford', expertise: ['Genetics', 'Molecular Biology'], hIndex: 48, reviewsCompleted: 20, avgResponseTime: '1 day', status: 'unavailable', avatar: 'DR' },
  { id: 6, name: 'Dr. James Taylor', affiliation: 'Caltech', expertise: ['Materials Science', 'Chemistry'], hIndex: 29, reviewsCompleted: 6, avgResponseTime: '6 days', status: 'available', avatar: 'JT' },
];

export const reviewAssignments = [
  { id: 1, manuscriptId: 'MS-2024-001', reviewer: 'Prof. Katherine Moore', status: 'accepted', dueDate: '2024-12-20', rating: 4, recommendation: 'minor_revision', comments: 23 },
  { id: 2, manuscriptId: 'MS-2024-001', reviewer: 'Dr. Robert Liu', status: 'completed', dueDate: '2024-12-18', rating: 5, recommendation: 'accept', comments: 31 },
  { id: 3, manuscriptId: 'MS-2024-002', reviewer: 'Prof. Sarah Williams', status: 'completed', dueDate: '2024-11-30', rating: 3, recommendation: 'major_revision', comments: 45 },
];

export const activityFeed = [
  { id: 1, type: 'submission', message: 'New manuscript submitted', manuscript: 'MS-2024-003', time: '2 hours ago', icon: '📄' },
  { id: 2, type: 'review', message: 'Review completed by Prof. Moore', manuscript: 'MS-2024-001', time: '4 hours ago', icon: '✓' },
  { id: 3, type: 'decision', message: 'Revision requested', manuscript: 'MS-2024-002', time: '1 day ago', icon: '🔄' },
  { id: 4, type: 'assignment', message: 'Dr. Liu assigned as reviewer', manuscript: 'MS-2024-001', time: '1 day ago', icon: '👤' },
  { id: 5, type: 'accept', message: 'Manuscript accepted for publication', manuscript: 'MS-2024-004', time: '2 days ago', icon: '🎉' },
  { id: 6, type: 'revision', message: 'Author submitted revision', manuscript: 'MS-2024-004', time: '3 days ago', icon: '📝' },
];

export const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  submitted: { label: 'Submitted', color: '#06B6D4', bg: 'bg-cyan-100 text-cyan-700' },
  editorial_check: { label: 'Editorial Check', color: '#F59E0B', bg: 'bg-amber-100 text-amber-700' },
  under_review: { label: 'Under Review', color: '#4F46E5', bg: 'bg-indigo-100 text-indigo-700' },
  revision_requested: { label: 'Revision Requested', color: '#F59E0B', bg: 'bg-amber-100 text-amber-700' },
  accepted: { label: 'Accepted', color: '#22C55E', bg: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', color: '#EF4444', bg: 'bg-red-100 text-red-700' },
};

export const workflowSteps = [
  { id: 1, name: 'Submission', description: 'Author submits manuscript', icon: '📤', status: 'completed' },
  { id: 2, name: 'Editorial Check', description: 'Editor reviews for scope', icon: '🔍', status: 'completed' },
  { id: 3, name: 'Reviewer Assignment', description: 'Reviewers invited', icon: '👥', status: 'active' },
  { id: 4, name: 'Peer Review', description: 'Independent reviews', icon: '📝', status: 'pending' },
  { id: 5, name: 'Revision', description: 'Author revises', icon: '🔄', status: 'pending' },
  { id: 6, name: 'Final Decision', description: 'Editor decides', icon: '⚖️', status: 'pending' },
  { id: 7, name: 'Publication', description: 'Paper published', icon: '📰', status: 'pending' },
];

export const stats = {
  totalSubmissions: 1247,
  underReview: 89,
  accepted: 423,
  rejected: 312,
  avgReviewDays: 28,
  activeReviewers: 156,
  submissionsThisMonth: 47,
  decisionsThisMonth: 32,
};

export const chartData = [
  { month: 'Jan', submissions: 45, decisions: 38, accepted: 22 },
  { month: 'Feb', submissions: 52, decisions: 42, accepted: 28 },
  { month: 'Mar', submissions: 48, decisions: 45, accepted: 30 },
  { month: 'Apr', submissions: 61, decisions: 50, accepted: 35 },
  { month: 'May', submissions: 55, decisions: 48, accepted: 32 },
  { month: 'Jun', submissions: 67, decisions: 55, accepted: 38 },
  { month: 'Jul', submissions: 58, decisions: 52, accepted: 36 },
  { month: 'Aug', submissions: 72, decisions: 60, accepted: 42 },
  { month: 'Sep', submissions: 63, decisions: 58, accepted: 40 },
  { month: 'Oct', submissions: 70, decisions: 62, accepted: 44 },
  { month: 'Nov', submissions: 75, decisions: 65, accepted: 48 },
  { month: 'Dec', submissions: 47, decisions: 32, accepted: 24 },
];

export const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Associate Professor, MIT',
    quote: 'Lattice has transformed how our lab manages submissions. The workflow is intuitive and the reviewer assignment system is remarkably accurate.',
    avatar: 'SC',
  },
  {
    name: 'Prof. Michael Roberts',
    role: 'Editor-in-Chief, Nature Quantum Info',
    quote: 'After 15 years using legacy systems, Lattice feels like a breath of fresh air. Our editorial decisions are 40% faster.',
    avatar: 'MR',
  },
  {
    name: 'Dr. Lisa Park',
    role: 'Research Fellow, Stanford',
    quote: 'The reviewer portal is the first system that actually respects my time. Auto-save and mobile-friendly — finally.',
    avatar: 'LP',
  },
];

export const features = [
  { icon: '🚀', title: 'Lightning Fast Submission', description: 'Multi-step wizard with drag-and-drop upload, auto-save, and smart field detection.', link: '/author/submit' },
  { icon: '🎯', title: 'Smart Reviewer Matching', description: 'AI-powered reviewer suggestions based on expertise, availability, and conflict of interest.', link: '/editor/assign' },
  { icon: '📊', title: 'Real-time Analytics', description: 'Comprehensive dashboards showing submission trends, reviewer performance, and journal metrics.', link: '/editor/analytics' },
  { icon: '🔄', title: 'Automated Workflows', description: 'Configurable editorial pipelines with automatic notifications and deadline tracking.', link: '/editor/dashboard' },
  { icon: '🔗', title: 'ORCID & DOI Integration', description: 'Seamless integration with ORCID, CrossRef DOI minting, and PubMed indexing.', link: '/author/profile' },
  { icon: '📱', title: 'Mobile First Design', description: 'Complete mobile experience for reviewers on the go — including offline capability.', link: '/reviewer/dashboard' },
];

export const faqItems = [
  { q: 'How does Lattice compare to ScholarOne or Editorial Manager?', a: 'Lattice is a modern rebuild designed from the ground up for 2024. It offers a dramatically better UX, real-time collaboration, AI-assisted reviewer matching, and a mobile-first approach that legacy systems cannot match.' },
  { q: 'Can I migrate from my existing peer review system?', a: 'Yes. We provide full migration support including manuscript metadata, reviewer databases, decision histories, and editorial workflows. Most migrations complete within 2-4 weeks.' },
  { q: 'Is my data secure and compliant?', a: 'Absolutely. Lattice is SOC 2 Type II certified, GDPR compliant, and supports institutional SSO (SAML, OAuth). All data is encrypted at rest and in transit.' },
  { q: 'What pricing model do you use?', a: 'We offer flexible per-journal pricing based on annual submission volume. Contact our sales team for a customized quote. We offer significant discounts for society journals and open-access publications.' },
  { q: 'Can the review form be customized?', a: 'Yes. Each journal can configure their own review criteria, rating scales, checklists, and required sections. Forms support structured criteria, free text, file attachments, and confidential comments to editors.' },
];
