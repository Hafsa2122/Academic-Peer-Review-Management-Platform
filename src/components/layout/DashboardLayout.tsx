import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NotificationModal, SearchModal, EditProfileModal } from '../shared/WorkableModals';
import { Toast } from '../ui/UIComponents';
import {
  LayoutDashboard, FileText, Users, Settings, Search, Bell,
  ChevronDown, LogOut, Menu, X, CheckSquare, BarChart3, Inbox,
  FileUp, Clock, UserCircle, HelpCircle, BookOpen, Layers
} from 'lucide-react';
import { Avatar, Dropdown } from '../ui/UIComponents';
import { useProfileData } from '../../utils/useProfileData';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'author' | 'editor' | 'reviewer';
}

const navConfig: Record<string, NavItem[]> = {
  author: [
    { label: 'Dashboard', path: '/author/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Submit Manuscript', path: '/author/submit', icon: <FileUp size={18} /> },
    { label: 'Submission History', path: '/author/history', icon: <Clock size={18} />, badge: 4 },
    { label: 'Revision Requests', path: '/author/revisions', icon: <FileText size={18} />, badge: 2 },
    { label: 'Decision Letters', path: '/author/decisions', icon: <Inbox size={18} /> },
    { label: 'Profile', path: '/author/profile', icon: <UserCircle size={18} /> },
  ],
  editor: [
    { label: 'Dashboard', path: '/editor/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Submission Queue', path: '/editor/queue', icon: <Inbox size={18} />, badge: 12 },
    { label: 'Assign Reviewers', path: '/editor/assign', icon: <Users size={18} /> },
    { label: 'Decision Letters', path: '/editor/letters', icon: <CheckSquare size={18} />, badge: 5 },
    { label: 'Review Forms', path: '/editor/forms', icon: <FileText size={18} /> },
    { label: 'Analytics', path: '/editor/analytics', icon: <BarChart3 size={18} /> },
    { label: 'Settings', path: '/editor/settings', icon: <Settings size={18} /> },
  ],
  reviewer: [
    { label: 'Dashboard', path: '/reviewer/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Assigned Reviews', path: '/reviewer/assigned', icon: <FileText size={18} />, badge: 3 },
    { label: 'Review History', path: '/reviewer/history', icon: <Clock size={18} /> },
    { label: 'Profile', path: '/reviewer/profile', icon: <UserCircle size={18} /> },
  ],
};

const roleLabels = {
  author: 'Author Portal',
  editor: 'Editor Portal',
  reviewer: 'Reviewer Portal',
};

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role }) => {
  const { dp } = useProfileData();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileEditOpen, setProfileEditOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const navItems = navConfig[role];
  const label = roleLabels[role];

  return (
    <div className="min-h-screen bg-[var(--paper)] flex font-sans text-[var(--ink)]">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#211E19]/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="fixed left-0 top-0 h-full bg-[var(--paper-raised)] border-r border-[var(--rule)] z-50 hidden lg:flex flex-col shadow-sm"
      >
        <div className="p-5 flex items-center gap-3 border-b border-[var(--rule)]">
          <div className="w-8 h-8 rounded-sm bg-[var(--amber)] flex items-center justify-center flex-shrink-0">
            <Layers size={18} className="text-white" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden flex-1">
                <div className="font-display font-semibold italic text-lg text-[var(--navy)] leading-tight">Lattice</div>
                <div className="text-[11px] text-[var(--ink-muted)] uppercase tracking-wide">{label}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <div
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-[6px] cursor-pointer transition-colors ${
                    active
                      ? `bg-[var(--navy)] text-white`
                      : 'text-[var(--ink-muted)] hover:bg-[var(--paper)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.icon}
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="font-medium text-[13.5px] overflow-hidden whitespace-nowrap flex-1"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && sidebarOpen && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-[4px] font-mono ${active ? 'bg-white/20' : 'bg-[var(--amber-bg)] text-[var(--amber-ink)]'}`}>
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--rule)]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 py-2 text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <ChevronDown className={`transform transition-transform ${!sidebarOpen ? '-rotate-90' : 'rotate-90'}`} size={16} />
            {sidebarOpen && <span className="text-[12px] font-mono uppercase tracking-wide">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: 'spring', bounce: 0 }}
            className="fixed left-0 top-0 h-full w-[260px] bg-[var(--paper-raised)] border-r border-[var(--rule)] z-50 lg:hidden flex flex-col shadow-2xl"
          >
            <div className="p-5 flex items-center justify-between border-b border-[var(--rule)]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-[var(--amber)] flex items-center justify-center">
                  <Layers size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-display font-semibold italic text-lg text-[var(--navy)] leading-tight">Lattice</div>
                  <div className="text-[11px] text-[var(--ink-muted)] uppercase tracking-wide">{label}</div>
                </div>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-[var(--paper)] text-[var(--ink-faint)] rounded-md cursor-pointer"><X size={20} /></button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-1">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}>
                    <div className={`flex items-center gap-3 px-3 py-2.5 rounded-[6px] ${
                      active ? `bg-[var(--navy)] text-white` : 'text-[var(--ink-muted)] hover:bg-[var(--paper)] hover:text-[var(--ink)]'
                    }`}>
                      {item.icon}
                      <span className="font-medium text-[13.5px]">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-[260px]' : 'lg:ml-[80px]'}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-[var(--paper-raised)] border-b border-[var(--rule)]">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 hover:bg-[var(--paper)] rounded-md cursor-pointer">
                <Menu size={20} className="text-[var(--ink)]" />
              </button>
              <div className="hidden md:block w-72">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]" size={16} />
                  <input
                    placeholder="Search manuscripts, reviewers..."
                    className="w-full pl-9 pr-4 py-2 bg-[var(--paper)] border border-[var(--rule-strong)] rounded-[6px] text-[13px] focus:outline-none focus:border-[var(--navy)] focus:ring-1 focus:ring-[var(--navy)] text-[var(--ink)] placeholder-[var(--ink-faint)]"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              
              {/* Role Switcher */}
              <Dropdown
                trigger={
                  <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[var(--paper)] border border-[var(--rule-strong)] rounded-[6px] cursor-pointer hover:border-[var(--navy)] transition-colors">
                    <span className="text-[11px] font-mono text-[var(--ink-muted)]">ROLE:</span>
                    <span className="text-[12.5px] font-medium text-[var(--navy)]">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
                    <ChevronDown size={14} className="text-[var(--ink-faint)]" />
                  </div>
                }
                items={[
                  { label: 'Switch to Author', onClick: () => navigate('/author/dashboard') },
                  { label: 'Switch to Editor', onClick: () => navigate('/editor/dashboard') },
                  { label: 'Switch to Reviewer', onClick: () => navigate('/reviewer/dashboard') },
                ]}
              />

              <div className="w-[1px] h-6 bg-[var(--rule)] hidden sm:block"></div>

              <button onClick={() => setNotifOpen(true)} className="relative p-2 hover:bg-[var(--paper)] rounded-md cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--red)] rounded-full border border-white" />
              </button>
              <Link to="/" className="flex items-center gap-1.5 px-2 py-2 text-[13px] text-[var(--ink-muted)] hover:text-[var(--navy)] transition-colors">
                <BookOpen size={16} />
                <span className="hidden sm:inline font-medium">Home</span>
              </Link>
              <Dropdown
                trigger={
                  <div className="flex items-center gap-2 pl-2 hover:bg-[var(--paper)] rounded-md p-1.5 cursor-pointer transition-colors border border-transparent hover:border-[var(--rule-strong)]">
                    <Avatar name="Nurain Designs" size="sm" src={dp || "/images/profile-photo.jpg"} />
                    <div className="hidden sm:block text-left">
                      <div className="text-[13px] font-semibold text-[var(--ink)]">Nurain Designs</div>
                    </div>
                    <ChevronDown size={14} className="text-[var(--ink-faint)]" />
                  </div>
                }
                items={[
                  { label: 'Profile', icon: <UserCircle size={16} />, onClick: () => navigate(`/${role}/profile`) },
                  { 
                    label: 'Settings', 
                    icon: <Settings size={16} />, 
                    onClick: () => {
                      if (role === 'editor') {
                        navigate('/editor/settings');
                      } else {
                        setToastMsg('Settings page is under construction for this role.');
                      }
                    }
                  },
                  { label: 'Help Center', icon: <HelpCircle size={16} />, onClick: () => navigate('/support') },
                  { label: 'Edit Profile', icon: <UserCircle size={16} />, onClick: () => setProfileEditOpen(true) },
                  { label: 'Sign Out', icon: <LogOut size={16} />, onClick: () => navigate('/'), danger: true },
                ]}
              />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-8 max-w-7xl mx-auto">{children}</main>
      </div>

      {/* Modals */}
      <NotificationModal open={notifOpen} onClose={() => setNotifOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <EditProfileModal open={profileEditOpen} onClose={() => setProfileEditOpen(false)} role={role} />
      {toastMsg && <Toast message={toastMsg} type="success" visible={!!toastMsg} onClose={() => setToastMsg(null)} />}
    </div>
  );
};
