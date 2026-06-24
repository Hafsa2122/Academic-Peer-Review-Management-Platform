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
  className,
  children,
  onClick,
  disabled,
  type = 'button',
}) => {
  const variants = {
    primary: 'bg-[#16243F] text-white hover:bg-[#2B3D5C] border border-[#16243F]',
    secondary: 'bg-[#B8762A] text-white hover:bg-[#7A4D16] border border-[#B8762A]',
    outline: 'bg-transparent border border-[#C9C2AE] text-[#211E19] hover:border-[#16243F]',
    ghost: 'bg-transparent text-[#6B6457] hover:bg-[#E1DCCE] border border-transparent',
    danger: 'bg-[#9C3B3B] text-white hover:bg-[#6E2424] border border-[#9C3B3B]',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-[13px] rounded-md',
    md: 'px-5 py-2.5 text-[13.5px] rounded-[7px]',
    lg: 'px-6 py-3 text-[14.5px] rounded-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={cn(
        'font-sans inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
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
export const Card: React.FC<CardProps> = ({ children, className, hover = true, onClick }) => (
  <div
    onClick={onClick}
    className={cn(
      'bg-[#FFFFFF] border border-[#E1DCCE] rounded-[10px] p-8 transition-shadow duration-200',
      hover && 'hover:shadow-md cursor-pointer hover:border-[#C9C2AE]',
      className
    )}
  >
    {children}
  </div>
);

// ============ BADGE ============
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'indigo' | 'cyan' | 'violet' | 'green' | 'amber' | 'red' | 'slate';
  className?: string;
}
export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', className }) => {
  const colors = {
    indigo: 'bg-[#E7F2EA] text-[#1C4E33] border-[#C9C2AE]', 
    cyan: 'bg-[#FBF0DE] text-[#7A4D16] border-[#E1DCCE]', 
    violet: 'bg-[#FAF7F1] text-[#2B3D5C] border-[#C9C2AE]', 
    green: 'bg-[#E7F2EA] text-[#1C4E33] border-[#C9C2AE]',
    amber: 'bg-[#FBF0DE] text-[#7A4D16] border-[#E1DCCE]',
    red: 'bg-[#FAEAEA] text-[#6E2424] border-[#E1DCCE]',
    slate: 'bg-[#FAF7F1] text-[#6B6457] border-[#E1DCCE]',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] text-[11px] font-mono tracking-wide uppercase border', colors[variant], className)}>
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
  const colors = ['bg-[#2B3D5C]', 'bg-[#16243F]', 'bg-[#5B6B86]', 'bg-[#7A4D16]', 'bg-[#1C4E33]'];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className={cn('rounded-[6px] flex items-center justify-center font-bold text-white overflow-hidden', color, sizes[size], className)}>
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
        <div className="flex justify-between mb-2 text-[12.5px]">
          {label && <span className="text-[#6B6457] font-medium">{label}</span>}
          {showValue && <span className="text-[#16243F] font-mono">{value}/{max}</span>}
        </div>
      )}
      <div className="h-[6px] bg-[#E1DCCE] rounded-[3px] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: animated ? 0.6 : 0, ease: 'easeOut' }}
          className={cn('h-full rounded-[3px]', color || 'bg-[#16243F]')}
        />
      </div>
    </div>
  );
};

// ============ SKELETON LOADER ============
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('bg-[#E1DCCE] animate-pulse rounded-[4px]', className)} />
);

// ============ TABS ============
interface TabsProps {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  activeTab: string;
  onChange: (id: string) => void;
}
export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => (
  <div className="flex gap-2 border-b border-[#E1DCCE] mb-6">
    {tabs.map(tab => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={cn(
          'px-4 py-3 text-[13.5px] font-medium transition-colors flex items-center gap-2 cursor-pointer border-b-2',
          activeTab === tab.id ? 'border-[#16243F] text-[#16243F]' : 'border-transparent text-[#6B6457] hover:text-[#211E19] hover:border-[#C9C2AE]'
        )}
      >
        {tab.icon}
        {tab.label}
      </button>
    ))}
  </div>
);

// ============ TOOLTIP ============
export const Tooltip: React.FC<{ children: React.ReactNode; content: string }> = ({ children, content }) => (
  <div className="relative group inline-block">
    {children}
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#16243F] text-white text-[11px] font-mono rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
      {content}
      <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-[#16243F] rotate-45 -mt-1" />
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
    success: 'bg-[#2C6E49]',
    error: 'bg-[#9C3B3B]',
    info: 'bg-[#16243F]',
    warning: 'bg-[#B8762A]',
  };
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={cn('fixed bottom-6 right-6 z-50 px-6 py-4 rounded-[6px] text-white font-sans text-[13.5px] shadow-lg flex items-center gap-3', colors[type])}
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
        <div key={item.id} className="bg-[#FFFFFF] rounded-[8px] border border-[#E1DCCE] overflow-hidden">
          <button
            onClick={() => setOpen(open === item.id ? null : item.id)}
            className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-[#FAF7F1]"
          >
            <span className="font-display font-medium text-[16px] text-[#16243F]">{item.title}</span>
            <motion.span animate={{ rotate: open === item.id ? 45 : 0 }} className="text-xl text-[#B8762A] font-light">+</motion.span>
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
                <div className="px-6 pb-5 text-[#6B6457] text-[13.5px] leading-relaxed border-t border-[#E1DCCE] pt-4 mt-2">{item.content}</div>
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
          className="fixed inset-0 bg-[#211E19]/40 backdrop-blur-sm z-50"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 10 }}
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[90vh] overflow-auto bg-[#FFFFFF] rounded-[10px] border border-[#E1DCCE] shadow-xl p-8"
        >
          {title && (
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E1DCCE]">
              <h3 className="font-display text-[22px] font-semibold text-[#16243F]">{title}</h3>
              <button onClick={onClose} className="text-[#6B6457] hover:text-[#9C3B3B] text-xl cursor-pointer">✕</button>
            </div>
          )}
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// ============ STAT COUNTER ============
export const StatCounter: React.FC<{ value: number; suffix?: string; duration?: number; decimals?: number }> = ({ value, suffix = '', duration = 1.5, decimals = 0 }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  const hasDecimals = decimals > 0 || !Number.isInteger(value);
  const numDecimals = hasDecimals ? Math.max(1, decimals) : 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = Date.now();
          const animate = () => {
            const elapsed = (Date.now() - start) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            setDisplay(progress * value);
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
  return <span ref={ref} className="font-mono tracking-tight">{display.toLocaleString(undefined, { minimumFractionDigits: numDecimals, maximumFractionDigits: numDecimals })}{suffix}</span>;
};

// ============ EMPTY STATE ============
export const EmptyState: React.FC<{ icon: string; title: string; description: string; action?: React.ReactNode }> = ({ icon, title, description, action }) => (
  <div className="text-center py-16 border border-dashed border-[#C9C2AE] rounded-[10px] bg-[#FAF7F1]">
    <div className="text-4xl mb-4 opacity-70">{icon}</div>
    <h3 className="font-display text-[18px] font-semibold text-[#16243F] mb-2">{title}</h3>
    <p className="text-[#6B6457] text-[13.5px] mb-6 max-w-md mx-auto">{description}</p>
    {action}
  </div>
);

// ============ BREADCRUMBS ============
export const Breadcrumbs: React.FC<{ items: { label: string; href?: string }[] }> = ({ items }) => (
  <nav className="flex items-center gap-2 text-[12px] font-mono mb-4 text-[#9A937F]">
    {items.map((item, i) => (
      <React.Fragment key={i}>
        {i > 0 && <span>/</span>}
        <span className={i === items.length - 1 ? 'text-[#16243F] font-semibold' : 'hover:text-[#B8762A] cursor-pointer transition-colors'}>{item.label}</span>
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
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-56 bg-[#FFFFFF] rounded-[8px] border border-[#E1DCCE] shadow-lg py-1.5 z-50"
          >
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => { item.onClick?.(); setOpen(false); }}
                className={cn(
                  'w-full px-4 py-2 text-[13px] flex items-center gap-3 hover:bg-[#FAF7F1] transition-colors cursor-pointer text-left',
                  item.danger ? 'text-[#9C3B3B]' : 'text-[#211E19]'
                )}
              >
                {item.icon && <span className="opacity-70">{item.icon}</span>}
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
  <div className="space-y-1.5">
    {label && <label className="text-[12.5px] font-medium text-[#211E19]">{label}</label>}
    <div className="relative">
      {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A937F]">{icon}</div>}
      <input
        className={cn(
          'w-full px-3 py-2 rounded-[6px] border border-[#C9C2AE] bg-[#FFFFFF] focus:outline-none focus:border-[#16243F] focus:ring-1 focus:ring-[#16243F] transition-all text-[#211E19] placeholder:text-[#9A937F] text-[13.5px]',
          icon && 'pl-9',
          className
        )}
        {...props}
      />
    </div>
  </div>
);

// ============ TEXTAREA ============
export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ label, className, ...props }) => (
  <div className="space-y-1.5">
    {label && <label className="text-[12.5px] font-medium text-[#211E19]">{label}</label>}
    <textarea
      className={cn(
        'w-full px-3 py-2 rounded-[6px] border border-[#C9C2AE] bg-[#FFFFFF] focus:outline-none focus:border-[#16243F] focus:ring-1 focus:ring-[#16243F] transition-all text-[#211E19] placeholder:text-[#9A937F] text-[13.5px] resize-y min-h-[80px]',
        className
      )}
      {...props}
    />
  </div>
);
