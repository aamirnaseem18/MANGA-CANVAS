'use client';

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';

// Custom Button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-hover shadow-lg shadow-accent/20 hover:shadow-accent/40 border border-transparent glow-btn',
    secondary: 'bg-white text-black hover:bg-gray-200 border border-transparent',
    outline: 'border border-white/20 text-white hover:bg-white/10 hover:border-white/40',
    ghost: 'text-white hover:bg-white/5',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/20',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Custom Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">{label}</label>}
        <input
          ref={ref}
          className={`w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 transition-all duration-200 ${
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';

// Custom Select
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className = '', ...props }) => {
  return (
    <div className="w-full flex flex-col gap-1.5 relative">
      {label && <label className="text-xs uppercase tracking-wider text-white/50 font-semibold">{label}</label>}
      <div className="relative">
        <select
          className={`w-full bg-black/40 border border-white/10 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent rounded-lg px-4 py-3 text-sm text-white appearance-none transition-all duration-200 cursor-pointer ${
            error ? 'border-red-500 focus:border-red-500' : ''
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#121214] text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/40">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
    </div>
  );
};

// Custom Badge
export const Badge: React.FC<{
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger';
  className?: string;
}> = ({ children, variant = 'primary', className = '' }) => {
  const styles = {
    primary: 'bg-accent/10 text-accent border border-accent/20',
    secondary: 'bg-white/10 text-white border border-white/10',
    outline: 'border border-white/20 text-white/70',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/20',
  };

  return (
    <span className={`inline-flex items-center justify-center text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

// Custom Modal / Dialog
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Content */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="glass-panel w-full max-w-lg rounded-2xl overflow-hidden p-6 z-10 relative flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-white/5 rounded-lg text-white/50 hover:text-white transition-all">
            <X size={18} />
          </button>
        </div>
        <div className="text-sm text-white/80 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

// Custom Tabs Component
interface TabsProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onChange: (id: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="flex border-b border-white/10 gap-6 overflow-x-auto scrollbar-none">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`pb-3 text-sm font-medium transition-all relative whitespace-nowrap cursor-pointer ${
              isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
