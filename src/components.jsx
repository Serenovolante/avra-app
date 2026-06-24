import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, MapPin } from 'lucide-react';

// Buttons
export const PrimaryButton = ({ children, onClick, disabled, className = '', compact = false, variant = 'primary' }) => {
  const bgClass = variant === 'light' 
    ? 'bg-[var(--accent-light)] text-[var(--accent)] border border-purple-100/30' 
    : 'bg-[var(--accent)] text-white shadow-[0_8px_20px_-4px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_24px_-4px_rgba(124,58,237,0.45)]';
  
  return (
    <motion.button
      whileTap={disabled ? {} : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`w-full font-semibold tracking-[0.1px] flex items-center justify-center rounded-[12px] transition-all duration-200 ${bgClass} ${disabled ? 'opacity-50 cursor-not-allowed shadow-none' : 'hover:opacity-95'} ${compact ? 'h-[46px] px-5 text-[14.5px]' : 'h-[50px] px-6 text-[15.5px]'} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const SecondaryButton = ({ children, onClick, className = '', icon: Icon }) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className={`w-full bg-white border-[1.5px] border-purple-250 text-purple-650 font-semibold text-[14.5px] px-[22px] py-[11px] flex items-center justify-center rounded-[12px] shadow-[0_2px_8px_rgba(124,58,237,0.03)] hover:bg-purple-50/40 hover:border-purple-300 transition-all duration-200 ${className}`}
  >
    {Icon && <Icon className="mr-2 text-purple-500" size={18} />}
    {children}
  </motion.button>
);

export const GhostButton = ({ children, onClick, className = '' }) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className={`bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-semibold text-[14px] flex items-center justify-center hover:bg-purple-50/50 hover:rounded-[12px] px-3.5 py-2 transition-all duration-200 ${className}`}
  >
    {children}
  </motion.button>
);

// Cards
export const Card = ({ children, className = '', onClick }) => (
  <motion.div
    whileTap={onClick ? { scale: 0.98 } : {}}
    onClick={onClick}
    className={`bg-white border border-slate-100/60 rounded-[12px] shadow-[var(--shadow-card)] overflow-hidden transition-all duration-250 ${onClick ? 'cursor-pointer hover:shadow-[var(--shadow-lift)] hover:border-slate-150/80' : ''} ${className}`}
  >
    {children}
  </motion.div>
);

// Professional Card
export const ProfessionalCard = ({ pro, onBook, onViewProfile }) => (
  <motion.div
    whileHover={{ scale: 1.01, y: -2 }}
    whileTap={{ scale: 0.99 }}
    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    className="transition-all"
  >
    <Card className="m-[16px_20px] bg-white border border-slate-100/40 shadow-[0_20px_40px_-8px_rgba(124,58,237,0.12)] hover:shadow-[0_28px_48px_-10px_rgba(124,58,237,0.16)]">
      {/* Refined Image Section with Inner Border and Soft Glows */}
      <div className="p-3 pb-0">
        <div className="h-[185px] w-full rounded-[12px] overflow-hidden relative border border-slate-100/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
          <img 
            src={pro.image} 
            alt={pro.name} 
            className="w-full h-full object-cover object-top transition-transform duration-[4000ms] ease-out hover:scale-[1.03]" 
            loading="lazy" 
          />
          
          {/* Subtle gradient overlay at the bottom for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          
          {/* Frosted Glass Price Chip */}
          <div className="absolute bottom-[10px] right-[10px] bg-white/70 backdrop-blur-md text-[13.5px] font-semibold text-purple-750 rounded-[12px] px-3 py-1.5 shadow-[0_4px_16px_rgba(15,23,42,0.06),_0_2px_4px_rgba(0,0,0,0.02)] border border-white/30">
            {pro.price}
          </div>
          
          {/* Layered Verified Badge with soft shadow and inner checkmark glow */}
          {pro.verified && (
            <div className="absolute bottom-[10px] left-[10px] bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-[12px] shadow-[0_4px_12px_rgba(16,185,129,0.3),_0_2px_4px_rgba(0,0,0,0.08)] flex items-center gap-1.5 border border-emerald-400/30">
              <div className="w-3.5 h-3.5 rounded-full bg-white/15 flex items-center justify-center border border-white/20">
                <Check size={9} strokeWidth={4} className="text-white drop-shadow-sm" />
              </div>
              Verified
            </div>
          )}
        </div>
      </div>

      {/* Details Section */}
      <div className="p-[16px_20px_20px] text-left">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-[18px] font-semibold text-slate-800 tracking-[-0.02em]">{pro.name}</h3>
          
          {/* Premium Gold-to-Amber Gradient Rating Badge */}
          <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-500 px-2.5 py-0.5 rounded-[12px] text-[12px] font-semibold text-amber-950 shadow-[0_3px_10px_rgba(245,158,11,0.18)] border border-amber-300/30">
            <span className="text-[10.5px] text-amber-950 -mt-[1.5px] drop-shadow-sm">★</span>
            <span className="drop-shadow-sm">{pro.rating.split(' ')[0]}</span>
          </div>
        </div>
        
        {/* Soft Diagonal Gradient Pill for Role */}
        <div className="flex gap-2 items-center mb-3">
          <span className="bg-gradient-to-br from-purple-50 to-purple-100/50 text-purple-700 border border-purple-200/40 text-[11.5px] font-semibold px-2.5 py-0.5 rounded-[12px] shadow-sm">
            {pro.role}
          </span>
        </div>
        
        {/* Location & Experience row with MapPin Circle Chip */}
        <div className="mt-3 text-[13px] text-[var(--text-secondary)] flex items-center gap-2 font-medium">
          <div className="w-[22px] h-[22px] rounded-full bg-purple-50 border border-purple-100/50 flex items-center justify-center text-purple-650 shrink-0 shadow-sm">
            <MapPin size={11.5} strokeWidth={2.5} />
          </div>
          <span>{pro.location}</span>
          <span className="text-slate-200">|</span>
          <span>{pro.experience} experience</span>
        </div>
        
        {/* Gradient fading divider line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/75 to-transparent my-[14px]" />
        
        {/* Refined quote paragraph with large editorial quote mark */}
        <div className="relative pl-3.5 my-3.5 text-left">
          <span className="absolute -left-1.5 -top-5 text-[58px] font-serif text-purple-500/10 select-none pointer-events-none">“</span>
          <p className="text-[13.5px] text-slate-500/95 leading-relaxed font-medium italic relative z-10">
            {pro.bio}
          </p>
        </div>

        {/* Custom tactile action buttons */}
        <div className="flex gap-3 mt-5">
          <div className="flex-1">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onViewProfile}
              className="w-full bg-white border-[1.5px] border-slate-200/85 text-slate-700 font-semibold text-[14.5px] h-[46px] flex items-center justify-center rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:bg-purple-50/20 hover:border-purple-300 transition-all duration-200 cursor-pointer outline-none"
            >
              View Profile
            </motion.button>
          </div>
          <div className="flex-1">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onBook}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 border-t border-white/20 text-white font-semibold text-[14.5px] h-[46px] flex items-center justify-center rounded-[12px] shadow-[0_8px_24px_-4px_rgba(124,58,237,0.42)] hover:shadow-[0_12px_28px_-4px_rgba(124,58,237,0.48)] transition-all duration-200 cursor-pointer outline-none"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </Card>
  </motion.div>
);

// Bottom Sheet
export const BottomSheet = ({ isOpen, onClose, children }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[var(--overlay-dark)] z-40"
          onClick={onClose}
        />
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 right-0 bg-[#FFFFFF] rounded-t-[var(--radius-2xl)] shadow-[var(--shadow-sheet)] z-50 max-h-[90vh] flex flex-col"
        >
          <div className="w-full flex justify-center py-[12px] pb-[20px] shrink-0">
            <div className="w-[36px] h-[4px] bg-[var(--bg-tertiary)] rounded-[2px]" />
          </div>
          <div className="flex-1 overflow-y-auto pb-6 hide-scrollbar">
            {children}
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// Input Fields
export const InputField = ({ placeholder, value, onChange, icon: Icon, type = "text", label, className = '' }) => (
  <div className={`relative ${className}`}>
    {label && value && (
      <span className="absolute left-[16px] top-[4px] text-[11px] text-[var(--text-tertiary)] transition-all">
        {label}
      </span>
    )}
    <div className="relative flex items-center">
      {Icon && <Icon className="absolute left-[16px] text-[var(--text-tertiary)]" size={18} />}
      <input
        type={type}
        placeholder={!value && label ? label : placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[var(--radius-md)] h-[52px] text-[15px] font-normal text-[var(--text-primary)] outline-none transition-all duration-200 placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_rgba(124,58,237,0.12)] ${Icon ? 'pl-[44px]' : 'pl-[16px]'} ${value && label ? 'pt-[14px]' : ''}`}
      />
    </div>
  </div>
);

// Bottom Tab Navigation
export const BottomTabNav = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'bookings', label: 'Bookings', icon: '📅' },
    { id: 'services', label: 'Services', icon: '🎛️' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <div className="bg-[#FFFFFF] border-t border-[var(--border)] h-[72px] pb-[16px] px-[20px] flex justify-between items-center relative z-30 shrink-0">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <div
            key={tab.id}
            className="flex flex-col items-center justify-center flex-1 h-full cursor-pointer relative"
            onClick={() => onTabChange(tab.id)}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute top-0 w-[24px] h-[3px] bg-[var(--accent)]"
                transition={{ duration: 0.22, ease: [0.45, 0, 0.55, 1] }}
              />
            )}
            <div className={`mt-2 text-2xl ${isActive ? '' : 'opacity-50 grayscale'}`}>{tab.icon}</div>
            <span className={`text-micro mt-1 ${isActive ? 'text-[var(--accent)]' : 'text-[var(--text-tertiary)]'}`}>
              {tab.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Chips
export const Chip = ({ children, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`border-[1.5px] rounded-[var(--radius-pill)] px-[14px] py-[8px] text-[13px] font-medium transition-all duration-150 ${selected ? 'bg-[var(--accent-surface)] border-[var(--accent-border)] text-[var(--accent)] font-semibold' : 'bg-[var(--bg-primary)] border-[var(--border)] text-[var(--text-primary)]'}`}
  >
    {children}
  </button>
);

// Status Badge
export const StatusBadge = ({ text }) => (
  <div className="bg-[var(--accent-surface)] border-[0.5px] border-[var(--accent-border)] rounded-[var(--radius-pill)] px-[8px] py-[3px] flex items-center w-fit">
    <Check size={10} className="text-[var(--accent)] mr-1" strokeWidth={3} />
    <span className="text-micro text-[var(--accent)]">{text}</span>
  </div>
);

export const LoadingSkeleton = ({ className = '' }) => (
  <div className={`animate-shimmer ${className}`} />
);

export const TopNavigation = ({ title, subtitle, onBack, rightElement }) => (
  <div className="bg-transparent pt-[36px] pb-2 flex items-center justify-between px-[20px] shrink-0 z-10 relative">
    <div className="flex-1 flex items-center">
      {onBack && (
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 animate-in fade-in duration-200"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
      )}
    </div>
    <div className="flex-[2] text-center flex justify-center">
      {title === 'AVRA' ? (
        <span className="text-[20px] font-semibold tracking-tight bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">AVRA</span>
      ) : (
        <div className="flex flex-col items-center">
          <h2 className="text-[17px] font-semibold text-[var(--text-primary)] leading-tight">{title}</h2>
          {subtitle && <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{subtitle}</p>}
        </div>
      )}
    </div>
    <div className="flex-1 flex justify-end items-center">
      {rightElement}
    </div>
  </div>
);

// Numpad component for OTP
export const Numpad = ({ onKeyPress, onDelete }) => {
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const subtext = {2:'ABC', 3:'DEF', 4:'GHI', 5:'JKL', 6:'MNO', 7:'PQRS', 8:'TUV', 9:'WXYZ'};
  
  return (
    <div className="bg-[var(--bg-secondary)] p-[16px] pb-[40px] rounded-t-[12px] grid grid-cols-3 gap-2 w-full z-50 absolute bottom-0 left-0 right-0">
      {keys.map(k => (
        <motion.button key={k} whileTap={{scale: 0.95}} onClick={() => onKeyPress(k)} className="bg-white h-[54px] rounded-[12px] shadow-sm flex flex-col items-center justify-center">
          <span className="text-[20px] font-normal leading-none">{k}</span>
          {subtext[k] && <span className="text-[9px] font-semibold tracking-widest mt-0.5">{subtext[k]}</span>}
        </motion.button>
      ))}
      <div />
      <motion.button whileTap={{scale: 0.95}} onClick={() => onKeyPress(0)} className="bg-white h-[54px] rounded-[12px] shadow-sm flex items-center justify-center">
        <span className="text-[20px] font-normal leading-none">0</span>
      </motion.button>
      <motion.button whileTap={{scale: 0.95}} onClick={onDelete} className="h-[54px] rounded-[12px] flex items-center justify-center">
        <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.5 1.5L1.5 9L8.5 16.5H22.5V1.5H8.5Z" stroke="#333" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M12 6L18 12M18 6L12 12" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>
    </div>
  );
};
