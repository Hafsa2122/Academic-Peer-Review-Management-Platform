import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NotificationModal, SearchModal, EditProfileModal } from '../shared/WorkableModals';
import { Toast } from '../ui/UIComponents';
import {
  LayoutDashboard, FileText, Users, Settings, Search, Bell,
  ChevronDown, LogOut, Menu, X, CheckSquare, BarChart3, Inbox,
  FileUp, Clock, UserCircle, HelpCircle, Zap, BookOpen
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
    { label: 'Dashboard', path: '/author/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Submit Manuscript', path: '/author/submit', icon: <FileUp size={20} /> },
    { label: 'Submission History', path: '/author/history', icon: <Clock size={20} />, badge: 4 },
    { label: 'Revision Requests', path: '/author/revisions', icon: <FileText size={20} />, badge: 2 },
    { label: 'Decision Letters', path: '/author/decisions', icon: <Inbox size={20} /> },
    { label: 'Profile', path: '/author/profile', icon: <UserCircle size={20} /> },
  ],
  editor: [
    { label: 'Dashboard', path: '/editor/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Submission Queue', path: '/editor/queue', icon: <Inbox size={20} />, badge: 12 },
    { label: 'Assign Reviewers', path: '/editor/assign', icon: <Users size={20} /> },
    { label: 'Editorial Decisions', path: '/editor/decisions', icon: <CheckSquare size={20} />, badge: 5 },
    { label: 'Analytics', path: '/editor/analytics', icon: <BarChart3 size={20} /> },
    { label: 'Settings', path: '/editor/settings', icon: <Settings size={20} /> },
  ],
  reviewer: [
    { label: 'Dashboard', path: '/reviewer/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Assigned Reviews', path: '/reviewer/assigned', icon: <FileText size={20} />, badge: 3 },
    { label: 'Review History', path: '/reviewer/history', icon: <Clock size={20} /> },
    { label: 'Profile', path: '/reviewer/profile', icon: <UserCircle size={20} /> },
  ],
};

const roleColors = {
  author: { gradient: 'from-indigo-500 to-violet-500', label: 'Author Portal' },
  editor: { gradient: 'from-cyan-500 to-teal-500', label: 'Editor Portal' },
  reviewer: { gradient: 'from-pink-500 to-rose-500', label: 'Reviewer Portal' },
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
  const color = roleColors[role];



  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="fixed left-0 top-0 h-full bg-white border-r border-slate-100 z-50 hidden lg:flex flex-col shadow-sm"
      >
        <div className="p-5 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${color.gradient} flex items-center justify-center shadow-lg`}>
            <Zap size={20} className="text-white" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden">
                <div className="font-bold text-lg text-slate-900">PeerReview</div>
                <div className="text-xs text-slate-500">{color.label}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
                    active
                      ? `bg-gradient-to-r ${color.gradient} text-white shadow-lg`
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="font-medium text-sm overflow-hidden whitespace-nowrap flex-1"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && sidebarOpen && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${active ? 'bg-white/20' : 'bg-red-100 text-red-600'}`}>
                      {item.badge}
                    </span>
                  )}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors"
          >
            <ChevronDown className={`transform transition-transform ${!sidebarOpen ? '-rotate-90' : 'rotate-90'}`} size={18} />
            {sidebarOpen && <span className="text-sm font-medium">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', bounce: 0 }}
            className="fixed left-0 top-0 h-full w-[280px] bg-white border-r border-slate-100 z-50 lg:hidden flex flex-col shadow-2xl"
          >
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${color.gradient} flex items-center justify-center`}>
                  <Zap size={20} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg text-slate-900">PeerReview</div>
                  <div className="text-xs text-slate-500">{color.label}</div>
                </div>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={20} /></button>
            </div>
            <nav className="flex-1 px-3 space-y-1">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}>
                    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                      active ? `bg-gradient-to-r ${color.gradient} text-white shadow-lg` : 'text-slate-600 hover:bg-slate-50'
                    }`}>
                      {item.icon}
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 hover:bg-slate-100 rounded-xl">
                <Menu size={20} />
              </button>
              <div className="hidden md:block w-80">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    placeholder="Search manuscripts, reviewers..."
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-0 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setNotifOpen(true)} className="relative p-2.5 hover:bg-slate-50 rounded-xl cursor-pointer">
                <Bell size={20} className="text-slate-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
              </motion.button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setSearchOpen(true)} className="relative p-2.5 hover:bg-slate-50 rounded-xl cursor-pointer">
                <Search size={20} className="text-slate-600" />
              </motion.button>
              <Link to="/" className="flex items-center gap-1 px-3 py-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                <BookOpen size={16} />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Dropdown
                trigger={
                  <div className="flex items-center gap-2 pl-2 hover:bg-slate-50 rounded-xl p-1.5 cursor-pointer">
                    <Avatar name="Nurain Designs" size="sm" src={dp || "/images/profile-photo.jpg"} />
                    <div className="hidden sm:block text-left">
                      <div className="text-sm font-semibold text-slate-900">Nurain Designs</div>
                      <div className="text-xs text-slate-500">{color.label}</div>
                    </div>
                    <ChevronDown size={16} className="text-slate-400" />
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
        <main className="p-6">{children}</main>
      </div>

      {/* Modals */}
      <NotificationModal open={notifOpen} onClose={() => setNotifOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <EditProfileModal open={profileEditOpen} onClose={() => setProfileEditOpen(false)} role={role} />
      {toastMsg && <Toast message={toastMsg} type="success" visible={!!toastMsg} onClose={() => setToastMsg(null)} />}
    </div>
  );
};
