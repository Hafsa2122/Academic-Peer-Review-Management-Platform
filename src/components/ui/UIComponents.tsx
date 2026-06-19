import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

// ============ BUTTON ============
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  glow = false,
  className,
  children,
  onClick,
  disabled,
  type = 'button',
}) => {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25',
    secondary: 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white hover:from-cyan-400 hover:to-teal-400 shadow-lg shadow-cyan-500/25',
    outline: 'border-2 border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600 bg-white',
    ghost: 'text-slate-600 hover:bg-slate-100',
    danger: 'bg-gradient-to-r from-red-500 to-rose-500 text-white hover:from-red-400 hover:to-rose-400 shadow-lg shadow-red-500/25',
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-xl',
    md: 'px-6 py-3 text-base rounded-2xl',
    lg: 'px-8 py-4 text-lg rounded-2xl',
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples(prev => [...prev, { x, y, id }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
    onClick?.(e);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      disabled={disabled}
      type={type}
      className={cn(
        'relative overflow-hidden font-semibold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2',
        variants[variant],
        sizes[size],
        glow && 'btn-glow',
        className
      )}
    >
      {children}
      {ripples.map(r => (
        <span
          key={r.id}
          className="ripple-effect"
          style={{ left: r.x, top: r.y, width: 20, height: 20, marginLeft: -10, marginTop: -10 }}
        />
      ))}
    </motion.button>
  );
};

// ============ CARD ============
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}
export const Card: React.FC<CardProps> = ({ children, className, hover = true, glass = false, gradient = false, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={hover ? { y: -6, boxShadow: '0 25px 50px -12px rgba(79, 70, 229, 0.2)' } : undefined}
    onClick={onClick}
    className={cn(
      'rounded-[20px] p-6 transition-all duration-300',
      glass ? 'glass' : 'bg-white',
      gradient && 'gradient-border',
      'shadow-sm border border-slate-100',
      className
    )}
  >
    {children}
  </motion.div>
);

// ============ BADGE ============
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'indigo' | 'cyan' | 'violet' | 'green' | 'amber' | 'red' | 'slate';
  className?: string;
}
export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', className }) => {
  const colors = {
    indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    cyan: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    violet: 'bg-violet-100 text-violet-700 border-violet-200',
    green: 'bg-green-100 text-green-700 border-green-200',
    amber: 'bg-amber-100 text-amber-700 border-amber-200',
    red: 'bg-red-100 text-red-700 border-red-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border', colors[variant], className)}>
      {children}
    </span>
  );
};

// ============ AVATAR ============
interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  src?: string | null;
}
export const Avatar: React.FC<AvatarProps> = ({ name, size = 'md', className, src }) => {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base', xl: 'w-20 h-20 text-xl' };
  const colors = ['from-indigo-500 to-violet-500', 'from-cyan-500 to-teal-500', 'from-pink-500 to-rose-500', 'from-amber-500 to-orange-500', 'from-green-500 to-emerald-500'];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className={cn('rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-white shadow-md overflow-hidden', color, sizes[size], className)}>
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        name.split(' ').map(n => n[0]).join('').slice(0, 2)
      )}
    </div>
  );
};

// ============ PROGRESS BAR ============
interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
  animated?: boolean;
}
export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max = 100, label, showValue = false, color, animated = true }) => {
  const [width, setWidth] = useState(0);
  const percentage = Math.min((value / max) * 100, 100);
  useEffect(() => {
    const t = setTimeout(() => setWidth(percentage), 100);
    return () => clearTimeout(t);
  }, [percentage]);
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between mb-2 text-sm">
          {label && <span className="text-slate-600 font-medium">{label}</span>}
          {showValue && <span className="text-slate-900 font-bold">{value}/{max}</span>}
        </div>
      )}
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: animated ? 1 : 0, ease: 'easeOut' }}
          className={cn('h-full rounded-full', color || 'bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500')}
        />
      </div>
    </div>
  );
};

// ============ SKELETON LOADER ============
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('shimmer rounded-lg', className)} />
);

// ============ TABS ============
interface TabsProps {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  activeTab: string;
  onChange: (id: string) => void;
}
export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => (
  <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl">
    {tabs.map(tab => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={cn(
          'relative px-4 py-2.5 text-sm font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer',
          activeTab === tab.id ? 'text-white' : 'text-slate-600 hover:text-slate-900'
        )}
      >
        {activeTab === tab.id && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-lg"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {tab.icon}
          {tab.label}
        </span>
      </button>
    ))}
  </div>
);

// ============ TOOLTIP ============
export const Tooltip: React.FC<{ children: React.ReactNode; content: string }> = ({ children, content }) => (
  <div className="relative group">
    {children}
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
      {content}
      <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
    </div>
  </div>
);

// ============ TOAST / NOTIFICATION ============
interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  visible: boolean;
  onClose: () => void;
}
export const Toast: React.FC<ToastProps> = ({ message, type = 'info', visible, onClose }) => {
  useEffect(() => {
    if (visible) {
      const t = setTimeout(onClose, 4000);
      return () => clearTimeout(t);
    }
  }, [visible, onClose]);
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-indigo-500',
    warning: 'bg-amber-500',
  };
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={cn('fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl text-white font-medium shadow-2xl flex items-center gap-3', colors[type])}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ============ ACCORDION ============
interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}
export const Accordion: React.FC<{ items: AccordionItem[] }> = ({ items }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id || null);
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div key={item.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <button
            onClick={() => setOpen(open === item.id ? null : item.id)}
            className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="font-semibold text-slate-900">{item.title}</span>
            <motion.span animate={{ rotate: open === item.id ? 45 : 0 }} className="text-2xl text-indigo-600 font-light">+</motion.span>
          </button>
          <AnimatePresence>
            {open === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 text-slate-600 leading-relaxed">{item.content}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

// ============ MODAL ============
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}
export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => (
  <AnimatePresence>
    {open && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[90vh] overflow-auto bg-white rounded-[28px] shadow-2xl p-8"
        >
          {title && (
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
              <button onClick={onClose} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 text-xl cursor-pointer">✕</button>
            </div>
          )}
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// ============ STAT COUNTER ============
export const StatCounter: React.FC<{ value: number; suffix?: string; duration?: number }> = ({ value, suffix = '', duration = 2 }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = Date.now();
          const animate = () => {
            const elapsed = (Date.now() - start) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            setDisplay(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);
  return <span ref={ref}>{display.toLocaleString()}{suffix}</span>;
};

// ============ EMPTY STATE ============
export const EmptyState: React.FC<{ icon: string; title: string; description: string; action?: React.ReactNode }> = ({ icon, title, description, action }) => (
  <div className="text-center py-16">
    <div className="text-6xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 mb-6 max-w-md mx-auto">{description}</p>
    {action}
  </div>
);

// ============ BREADCRUMBS ============
export const Breadcrumbs: React.FC<{ items: { label: string; href?: string }[] }> = ({ items }) => (
  <nav className="flex items-center gap-2 text-sm">
    {items.map((item, i) => (
      <React.Fragment key={i}>
        {i > 0 && <span className="text-slate-300">/</span>}
        <span className={i === items.length - 1 ? 'text-slate-900 font-semibold' : 'text-slate-500 hover:text-indigo-600 cursor-pointer'}>{item.label}</span>
      </React.Fragment>
    ))}
  </nav>
);

// ============ DROPDOWN ============
interface DropdownProps {
  trigger: React.ReactNode;
  items: { label: string; icon?: React.ReactNode; onClick?: () => void; danger?: boolean }[];
}
export const Dropdown: React.FC<DropdownProps> = ({ trigger, items }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50"
          >
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => { item.onClick?.(); setOpen(false); }}
                className={cn(
                  'w-full px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-slate-50 transition-colors cursor-pointer',
                  item.danger ? 'text-red-600' : 'text-slate-700'
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ============ INPUT ============
export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string; icon?: React.ReactNode }> = ({ label, icon, className, ...props }) => (
  <div className="space-y-2">
    {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
    <div className="relative">
      {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
      <input
        className={cn(
          'w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all text-slate-900 placeholder:text-slate-400',
          icon && 'pl-12',
          className
        )}
        {...props}
      />
    </div>
  </div>
);

// ============ TEXTAREA ============
export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ label, className, ...props }) => (
  <div className="space-y-2">
    {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
    <textarea
      className={cn(
        'w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all text-slate-900 placeholder:text-slate-400 resize-none',
        className
      )}
      {...props}
    />
  </div>
);
