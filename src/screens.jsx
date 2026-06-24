import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Search, MapPin, Check, MessageCircle, 
  Mic, ArrowUp, Zap, Calendar as CalendarIcon, Phone, FileText, Settings, CreditCard,
  Users, Home, Info, LogOut, Tag, HelpCircle, User, MoreHorizontal, Shield, Database,
  Target, Plus, MoreVertical, Copy, Trash2, RefreshCw, Keyboard, PhoneOff, Send, Clock, Sparkles
} from 'lucide-react';
import { 
  PrimaryButton, SecondaryButton, GhostButton, Card, ProfessionalCard, 
  BottomSheet, InputField, Chip, StatusBadge, TopNavigation, LoadingSkeleton, Numpad
} from './components';

import lockIcon from './assets/lock_icon.png';
import editIcon from './assets/edit_icon.png';
import purpleBg from './assets/purple_bg.jpg';
import downArrow from './assets/down_arrow.png';
import profileIconImg from './assets/profile_icon.png';
import heroImg from './assets/hero.jpg';
import caregiverPlaceholder from './assets/caregiver_placeholder.png';
import caregiverCategoryUser from './assets/caregiver_category_user.jpg';
import instantIconUser from './assets/instant_icon_user.png';
import scheduleIconUser from './assets/schedule_icon_user.png';
import nurseCategoryUser from './assets/nurse_category_user.jpg';
import physioCategoryUser from './assets/physio_category_user.jpg';
import onetimeCategoryUser from './assets/onetime_category_user.jpg';
import vettedBanner from './assets/vetted_banner.jpg';
import mapBackground from './assets/map_background.png';
import customPin from './assets/custom_pin.png';
import kavithaImg from './assets/kavitha.jpg';
import rajeshImg from './assets/rajesh.jpg';

// Shared Animations
const pageTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
};

// 1. Splash Screen
export const SplashScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState('intro');

  useEffect(() => {
    const zoomTimer = setTimeout(() => {
      setPhase('zoom');
    }, 1500);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2400); // 1.5s intro + 0.9s zoom = 2.4s

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[var(--accent)] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={phase === 'zoom' ? { opacity: 0 } : { opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center mt-[-5%] px-4 text-center select-none w-full">
        <motion.h1 
          className="text-[52px] font-black tracking-[6px] uppercase mb-4 text-white whitespace-nowrap leading-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            phase === 'zoom' 
              ? { scale: 90, opacity: 0, filter: 'blur(3px)' } 
              : { opacity: 1, scale: 1 }
          }
          transition={
            phase === 'zoom'
              ? { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
              : { duration: 0.8, ease: "easeOut" }
          }
        >
          AVRA CARE
        </motion.h1>
        <motion.p 
          className="text-[14px] font-medium text-white/90 leading-relaxed max-w-[280px]"
          initial={{ opacity: 0, y: 8 }}
          animate={
            phase === 'zoom'
              ? { opacity: 0, y: -20, filter: 'blur(5px)' }
              : { opacity: 1, y: 0 }
          }
          transition={
            phase === 'zoom'
              ? { duration: 0.4, ease: "easeIn" }
              : { duration: 0.4, delay: 0.6 }
          }
        >
          Where the art of care meets the science of AI
        </motion.p>
      </div>
    </motion.div>
  );
};

// 2. Login Screen
export const LoginScreen = ({ onNext }) => {
  const [phone, setPhone] = useState('');
  return (
    <motion.div 
      className="flex-1 flex flex-col bg-transparent overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 40% Cover Image Header */}
      <div className="h-[40%] w-full relative bg-[var(--bg-tertiary)] overflow-hidden">
        <img 
          src={heroImg} 
          className="w-full h-full object-cover" 
          alt="Home Healthcare"
        />
        {/* Decorative gradient overlay fading to white background */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
      </div>

      {/* Login Form Section */}
      <div className="flex-1 flex flex-col justify-between px-6 pt-4 pb-8 z-20 bg-transparent">
        <div>
          <h2 className="text-[24px] font-bold text-[var(--text-primary)] leading-tight mb-8">
            Book home healthcare
          </h2>

          {/* Phone Input Box */}
          <div className="flex items-center bg-[var(--bg-secondary)] border border-[var(--border)] rounded-[var(--radius-md)] px-4 h-[56px] focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent-light)] transition-all">
            <div className="flex items-center text-[15px] font-semibold text-[var(--text-primary)] border-r border-[var(--border)] pr-3 mr-3 shrink-0">
              <span className="mr-1.5">🇮🇳</span>
              <span>+91</span>
            </div>
            <input 
              type="tel" 
              placeholder="Enter mobile number" 
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="flex-1 bg-transparent text-[16px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)] font-medium"
            />
          </div>
        </div>

        <div>
          <PrimaryButton 
            onClick={onNext} 
            disabled={phone.length < 10}
            className="w-full shadow-lg"
          >
            Proceed
          </PrimaryButton>
          
          <p className="text-[9.5px] text-[var(--text-tertiary)] text-center mt-5 leading-none px-0 whitespace-nowrap">
            By proceeding, you agree to our <span className="text-[var(--text-primary)] font-medium underline cursor-pointer">Terms</span> & <span className="text-[var(--text-primary)] font-medium underline cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// 3. OTP Verification Screen
export const OTPScreen = ({ onBack, onNext }) => {
  const [otp, setOtp] = useState(['', '', '', '']); // 4-digit OTP
  
  const handleKeyPress = (num) => {
    const emptyIndex = otp.findIndex(val => val === '');
    if (emptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[emptyIndex] = String(num);
      setOtp(newOtp);
      if (emptyIndex === 3) {
        setTimeout(onNext, 400);
      }
    }
  };

  const handleDelete = () => {
    const lastFilledIndex = [...otp].reverse().findIndex(val => val !== '');
    if (lastFilledIndex !== -1) {
      const indexToClear = 3 - lastFilledIndex;
      const newOtp = [...otp];
      newOtp[indexToClear] = '';
      setOtp(newOtp);
    }
  };

  return (
    <motion.div className="flex-1 flex flex-col bg-transparent px-6 pt-[36px] relative pb-[280px]" {...pageTransition}>
      <div className="flex items-center mb-10 shrink-0 pt-2">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center">
        <div className="w-[64px] h-[64px] bg-[var(--accent-surface)] rounded-[12px] border border-purple-100/50 flex items-center justify-center mb-6 shadow-sm">
          <img src={lockIcon} className="w-8 h-8 object-contain" alt="Lock" />
        </div>

        <h2 className="text-[20px] font-medium text-[var(--text-primary)] text-center tracking-tight">
          Enter verification code
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2 mb-8">
          <p className="text-body-large text-[var(--text-secondary)]">
            Sent to +91 98765 43210
          </p>
          <button onClick={onBack} className="p-1 active:opacity-50 shrink-0 flex items-center justify-center">
            <img src={editIcon} className="w-3.5 h-3.5 object-contain" alt="Edit" />
          </button>
        </div>

        <div className="flex justify-center gap-4 w-full max-w-[280px]">
          {otp.map((digit, i) => (
            <div 
              key={i}
              className={`w-[56px] h-[56px] flex items-center justify-center text-[22px] font-semibold rounded-[12px] border-[2px] transition-all ${
                digit 
                  ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent)] shadow-sm' 
                  : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
              }`}
            >
              {digit}
            </div>
          ))}
        </div>

        <div className="text-center text-[13px] text-[var(--text-tertiary)] font-medium mt-8">
          Resend code in <span className="text-[var(--text-primary)] font-semibold">00:27</span>
        </div>
      </div>

      <Numpad onKeyPress={handleKeyPress} onDelete={handleDelete} />
    </motion.div>
  );
};

// 4. Basic Setup (Multi-step)
export const SetupScreen = ({ onBack, onNext }) => {
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState('');
  
  // State for step 2 (What's your name)
  const [name, setName] = useState('Rahul');
  const [gender, setGender] = useState('Male');

  const handleKeyInput = (char) => {
    setName(prev => prev + char);
  };

  const handleBackspace = () => {
    setName(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setName('');
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else onNext();
  };

  const isFormValid = name.trim() !== '' && gender !== null;

  if (step === 1) {
    return (
      <motion.div className="flex-1 flex flex-col bg-white relative overflow-hidden" {...pageTransition}>
        {/* Map Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={mapBackground} 
            alt="Map" 
            className="w-full h-full object-cover grayscale contrast-[0.8] opacity-60" 
          />
          {/* Subtle overlay grid/details */}
          <div className="absolute inset-0 bg-slate-50/15 pointer-events-none" />
        </div>

        {/* Floating Top Search Bar and Back Button */}
        <div className="absolute top-[35px] left-5 right-5 z-20 flex items-center gap-3">
          {/* Back Button (Square box matching search bar height) */}
          <button 
            onClick={onBack}
            className="w-[46px] h-[46px] bg-white border border-slate-100 rounded-[12px] flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-slate-50 active:scale-95 transition-all shrink-0"
          >
            <ChevronLeft size={22} className="text-slate-400" strokeWidth={2.5} />
          </button>

          {/* Search Bar (Rounded 12px) */}
          <div className="flex-1 flex items-center bg-white border border-slate-100 rounded-[12px] px-4 h-[46px] shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <Search size={18} className="text-slate-400 mr-2 shrink-0" />
            <input 
              type="text" 
              readOnly 
              placeholder="Search an area or address" 
              className="flex-1 bg-transparent text-[14px] text-slate-700 outline-none placeholder:text-slate-400 font-medium"
            />
          </div>
        </div>

        {/* Pin Centered on Map */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
          {/* Custom Purple Map Pin (offset vertically so the tip aligns with the center) */}
          <div className="mt-[-22px]">
            <img src={customPin} alt="Pin" className="w-[44px] h-[44px] object-contain drop-shadow-[0_4px_8px_rgba(124,58,237,0.24)]" />
          </div>
        </div>

        {/* Bottom Card - Only keeping the Confirm Location button with 12px rounded corners */}
        <div className="absolute bottom-0 inset-x-0 bg-white rounded-t-[12px] shadow-[var(--shadow-sheet)] p-5 pb-7 z-30 flex flex-col border-t border-slate-100/50">
          {/* Confirm Location Button with 12px rounded corners and increased font size */}
          <button 
            onClick={handleNext}
            className="w-full h-[50px] bg-purple-600 text-white rounded-[12px] text-[15.5px] font-semibold tracking-wide active:scale-95 transition-all shadow-[var(--shadow-button)]"
          >
            Confirm Location
          </button>
        </div>
      </motion.div>
    );
  }

  if (step === 2) {
    return (
      <motion.div className="flex-1 flex flex-col bg-white" {...pageTransition}>
        {/* Header with proper safe-area padding and 12px rounded square back button */}
        <div className="flex items-center justify-between px-4 shrink-0 pt-10 pb-2 relative w-full">
          <button 
            onClick={() => setStep(1)} 
            className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 absolute left-4"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <div className="text-[17px] font-medium text-purple-600 mx-auto tracking-tight select-none">
            AVRA Care
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 mt-[-10px]">
          {/* Badge (12px rounded square icon container) */}
          <div className="w-16 h-16 rounded-[12px] bg-purple-50 border border-purple-100/50 flex items-center justify-center text-purple-600 mb-6 shadow-sm">
            <Users size={28} />
          </div>

          {/* Heading */}
          <h2 className="text-[20px] font-medium text-slate-800 tracking-tight text-center leading-tight mb-8">
            What’s your name?
          </h2>

          {/* Input field (12px rounded, purple cursor, purple clear X, not very bold text) */}
          <div className="w-full max-w-[300px] relative mb-6">
            <input 
              type="text" 
              value={name}
              readOnly // Managed by mock keyboard
              placeholder="Enter your name"
              className="w-full h-12 border-2 border-purple-500 rounded-[12px] px-4 pr-10 text-[16px] font-medium text-slate-800 outline-none caret-purple-600 focus:ring-1 focus:ring-purple-100 transition-all text-left"
            />
            {name && (
              <button 
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 hover:bg-purple-100 transition-colors"
              >
                <span className="text-[12px] font-semibold">✕</span>
              </button>
            )}
          </div>

          {/* Gender selector (12px rounded pill selectable buttons in a row, not very bold text) */}
          <div className="flex gap-2.5 w-full max-w-[300px] mb-8 justify-center select-none">
            {['Male', 'Female', 'Other'].map(g => (
              <button
                key={g}
                onClick={() => setGender(g)}
                className={`flex-1 py-2.5 rounded-[12px] text-[14px] font-medium border transition-all ${
                  gender === g 
                    ? 'border-purple-500 bg-purple-50 text-purple-600 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-350'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Continue button: turns purple when name and gender are filled */}
          <button 
            onClick={() => setStep(3)}
            disabled={!isFormValid}
            className={`w-full max-w-[300px] h-12 rounded-[12px] text-[15px] font-semibold transition-all shadow-sm ${
              isFormValid 
                ? 'bg-purple-600 text-white hover:bg-purple-700 active:scale-95 cursor-pointer' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>

        {/* Alpha Keyboard Mockup */}
        <div className="w-full bg-slate-100/80 px-2 pt-2.5 pb-8 shrink-0 border-t border-slate-200/50 mt-auto select-none">
          <div className="flex flex-col gap-2.5 w-full max-w-[360px] mx-auto text-[15px]">
            {/* QWERTY Row 1 */}
            <div className="flex justify-center gap-1.5">
              {['q','w','e','r','t','y','u','i','o','p'].map(k => (
                <button 
                  key={k} 
                  onClick={() => handleKeyInput(k)}
                  className="w-8 h-[42px] uppercase rounded-[12px] bg-white shadow-sm flex items-center justify-center font-medium text-slate-800 active:bg-slate-200"
                >
                  {k}
                </button>
              ))}
            </div>
            {/* Row 2 */}
            <div className="flex justify-center gap-1.5">
              {['a','s','d','f','g','h','j','k','l'].map(k => (
                <button 
                  key={k} 
                  onClick={() => handleKeyInput(k)}
                  className="w-8 h-[42px] uppercase rounded-[12px] bg-white shadow-sm flex items-center justify-center font-medium text-slate-800 active:bg-slate-200"
                >
                  {k}
                </button>
              ))}
            </div>
            {/* Row 3 */}
            <div className="flex justify-center gap-1.5">
              <button className="w-10 h-[42px] rounded-[12px] bg-slate-200 flex items-center justify-center text-slate-800 font-semibold shadow-sm active:bg-slate-300 text-[12px]">Layout</button>
              {['z','x','c','v','b','n','m'].map(k => (
                <button 
                  key={k} 
                  onClick={() => handleKeyInput(k)}
                  className="w-8 h-[42px] uppercase rounded-[12px] bg-white shadow-sm flex items-center justify-center font-medium text-slate-800 active:bg-slate-200"
                >
                  {k}
                </button>
              ))}
              <button 
                onClick={handleBackspace}
                className="w-10 h-[42px] rounded-[12px] bg-slate-200 flex items-center justify-center text-slate-800 font-semibold shadow-sm active:bg-slate-300"
              >
                ⌫
              </button>
            </div>
            {/* Row 4 */}
            <div className="flex justify-center gap-1.5">
              <button className="w-[84px] h-[42px] rounded-[12px] bg-slate-200 text-slate-800 font-semibold text-[13px] shadow-sm">123</button>
              <button 
                onClick={() => handleKeyInput(' ')}
                className="flex-1 h-[42px] rounded-[12px] bg-white shadow-sm flex items-center justify-center font-medium text-slate-800 active:bg-slate-250"
              >
                space
              </button>
              <button 
                onClick={() => setStep(3)}
                className="w-[84px] h-[42px] rounded-[12px] bg-purple-600 text-white font-semibold text-[13px] shadow-sm active:bg-purple-700"
              >
                Go
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="flex-1 flex flex-col bg-transparent pt-10" {...pageTransition}>
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex-1 h-1.5 bg-[var(--bg-secondary)] rounded-[12px] overflow-hidden">
            <motion.div 
              className="h-full bg-[var(--accent)] rounded-[12px]" 
              initial={{ width: '66.6%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-[12px] font-medium text-[var(--text-secondary)] ml-4 shrink-0">3 of 3</span>
        </div>
      </div>

      <div className="flex-1 px-6">
        <motion.div key="step3" {...pageTransition}>
          <h2 className="text-[22px] font-bold text-[var(--text-primary)]">Preferred language</h2>
          <p className="text-body-large text-[var(--text-secondary)] mt-1 mb-8">For you and the professional.</p>
          
          <div className="flex flex-wrap gap-3">
            {['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Bengali'].map(lang => (
              <button 
                key={lang}
                onClick={() => setSelectedOption(lang)}
                className={`px-[20px] py-[12px] rounded-[12px] text-[14px] font-semibold border transition-all ${
                  selectedOption === lang 
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-white shadow-md' 
                    : 'bg-[var(--bg-secondary)] border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="px-6 pb-8 flex gap-3 bg-transparent z-10 shrink-0">
        <GhostButton onClick={() => setStep(2)} className="px-6 text-[15px]">Back</GhostButton>
        <PrimaryButton onClick={handleNext} className="flex-1 shadow-md">Continue</PrimaryButton>
      </div>
    </motion.div>
  );
};

export const HomeScreen = ({ onAIClick, onCategoryClick, onProfileClick, locationLabel, onLocationClick, onInstantClick, onScheduleClick }) => {
  return (
    <div className="flex-1 overflow-y-auto hide-scrollbar bg-transparent pb-[40px]">
      {/* 30% Photo Header Section */}
      <div className="h-[250px] w-full relative overflow-hidden">
        <img 
          src={mapBackground} 
          alt="Healthcare Home Background" 
          className="w-full h-full object-cover" 
        />
        {/* Soft white cloud-like gradient strip fading across the top */}
        <div className="absolute inset-x-0 top-0 h-[110px] bg-gradient-to-b from-white/95 via-white/70 to-transparent pointer-events-none z-10" />

        {/* Clean top navigation overlay (lowered to top-[35px]) */}
        <div className="absolute top-[35px] left-5 right-5 flex items-center justify-between z-20">
          {/* Clean Location Indicator (no MapPin, Andheri ▼ with downArrow, smaller, medium weight text, clean gap, directly on gradient) */}
          <div 
            onClick={onLocationClick}
            className="flex items-center text-slate-800 cursor-pointer"
          >
            <span className="text-[13.5px] font-medium tracking-wide">{locationLabel}</span>
            <img src={downArrow} className="w-[10px] h-[10px] object-contain ml-[6px] opacity-80" alt="Down" />
          </div>
          
          {/* Profile Circle (10% smaller = w-[45px] h-[45px], styled as a clean 12px rounded square) */}
          <div 
            onClick={onProfileClick}
            className="w-[45px] h-[45px] rounded-[12px] overflow-hidden cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.06)] bg-white border border-slate-100 flex items-center justify-center p-[2px] active:scale-95 transition-transform"
          >
            <img src={profileIconImg} alt="Profile" className="w-full h-full object-cover rounded-[10px]" />
          </div>
        </div>
      </div>

      {/* White Panel Container at the front (border radius 16, overlapping purple bg) */}
      <div className="bg-white rounded-t-[12px] -mt-[18px] pt-6 relative z-30 flex-1 flex flex-col gap-6 shadow-[var(--shadow-sheet)]">
        {/* Action Cards (Schedule on left (square), Instant on right (rectangle), overflow visible for caregiver portrait) */}
        <div className="px-5 grid grid-cols-10 gap-4 relative overflow-visible z-40">
          {/* Left Card: Schedule (col-span-4 -> square aspect ratio) */}
          <div 
            onClick={onScheduleClick}
            className="col-span-4 bg-white rounded-[12px] p-4 shadow-[var(--shadow-card)] border border-slate-100/70 cursor-pointer h-[115px] flex flex-col justify-between hover:scale-[1.01] active:scale-[0.98] transition-all relative overflow-hidden"
          >
            {/* Clock icon inside pink circle */}
            <div className="w-[36px] h-[36px] rounded-[12px] bg-[#FFF0F5] flex items-center justify-center shrink-0">
              <img src={scheduleIconUser} alt="Schedule Icon" className="w-[19px] h-[19px] object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                <span className="font-medium text-[15px] text-slate-800 leading-tight">Schedule</span>
                <ChevronRight size={14} className="text-[#B0B8C4] stroke-[2.5] mt-0.5" />
              </div>
              <span className="text-[11px] text-slate-450 font-medium mt-0.5 block">Pick your time</span>
            </div>
          </div>
          
          {/* Right Card: Instant (col-span-6 -> rectangle aspect ratio) */}
          <div 
            onClick={onInstantClick}
            className="col-span-6 bg-white rounded-[12px] p-4 shadow-[var(--shadow-card)] border border-slate-100/70 cursor-pointer h-[115px] flex flex-col justify-between hover:scale-[1.01] active:scale-[0.98] transition-all relative overflow-visible"
          >
            {/* Lightning bolt icon inside pink circle */}
            <div className="w-[36px] h-[36px] rounded-[12px] bg-[#FFF0F5] flex items-center justify-center shrink-0">
              <img src={instantIconUser} alt="Instant Icon" className="w-[19px] h-[19px] object-contain" />
            </div>
            
            {/* Text layout (keep z-index high) */}
            <div className="z-20 relative pr-10">
              <div className="flex items-center gap-0.5">
                <span className="font-medium text-[15px] text-slate-800 leading-tight">Instant</span>
                <ChevronRight size={14} className="text-[#B0B8C4] stroke-[2.5] mt-0.5" />
              </div>
              <span className="text-[11px] text-slate-455 font-medium mt-0.5 block">Get now</span>
            </div>

            {/* Overlapping caregiver portrait */}
            <img 
              src={caregiverPlaceholder} 
              alt="Caregiver" 
              className="absolute right-[-32px] bottom-0 h-[132px] object-contain pointer-events-none z-10" 
            />
          </div>
        </div>

        {/* Categories Grid Section (ONLY 4 categories: caregiver, nurse, physiotherapist, onetime) */}
        <div className="px-5 pb-8">
          <h3 className="text-[17px] font-semibold text-slate-850 mb-3.5">Categories</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {[
              { id: 'caregiver', title: 'Caregiver', img: caregiverCategoryUser },
              { id: 'nurse', title: 'Nurse', img: nurseCategoryUser },
              { id: 'physio', title: 'Physiotherapist', img: physioCategoryUser },
              { id: 'onetime', title: 'One Time Help', img: onetimeCategoryUser }
            ].map(service => (
              <div 
                key={service.id}
                onClick={() => onCategoryClick(service.id)}
                className="flex flex-col cursor-pointer active:scale-[0.98] transition-transform"
              >
                {/* Square aspect ratio card wrap containing just the image with shadow */}
                <div className="w-full aspect-square rounded-[12px] overflow-hidden bg-white border border-slate-100/70 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition-all">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
                </div>
                {/* Category title separated below the card (medium font weight) */}
                <span className="text-[15px] font-medium text-slate-700 mt-2 text-center leading-tight">
                  {service.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Experts Vetted for Quality Banner (Fit to screen, edge-to-edge for premium integrated design) */}
        <div className="w-full mt-12 pb-8">
          <img src={vettedBanner} alt="Experts Vetted for Quality" className="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  );
};
export const CategoryOptionsScreen = ({ category, onBack, onSelectOption }) => {
  const getCategoryTitle = () => {
    switch (category) {
      case 'caregiver': return 'Caregiver';
      case 'nurse': return 'Nurse';
      case 'physio': return 'Physiotherapist';
      default: return 'Care Service';
    }
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col pt-[36px]" {...pageTransition}>
      <div className="px-6 mb-6 flex items-center shrink-0 pt-2">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 mr-3"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <h2 className="text-[18px] font-semibold text-[var(--text-primary)] tracking-tight">
          {getCategoryTitle()} Booking
        </h2>
      </div>

      <div className="flex-1 px-6 flex flex-col gap-5 pt-4">
        {/* Option 1: Instant */}
        <div 
          onClick={() => onSelectOption('instant')}
          className="bg-white border border-slate-100/60 rounded-[12px] p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer transition-all flex items-center gap-4"
        >
          <div className="w-[52px] h-[52px] bg-[var(--accent-surface)] border border-purple-100/50 rounded-[12px] flex items-center justify-center shrink-0">
            <img src={instantIconUser} alt="Instant Icon" className="w-[28px] h-[28px] object-contain" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Instant Match</h3>
            <p className="text-[12px] text-[var(--text-secondary)] mt-1 font-medium leading-relaxed">
              Match and book a professional immediately. Best for urgent care needs.
            </p>
          </div>
          <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
        </div>

        {/* Option 2: Schedule */}
        <div 
          onClick={() => onSelectOption('schedule')}
          className="bg-white border border-slate-100/60 rounded-[12px] p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer transition-all flex items-center gap-4"
        >
          <div className="w-[52px] h-[52px] bg-[var(--accent-surface)] border border-purple-100/50 rounded-[12px] flex items-center justify-center shrink-0">
            <img src={scheduleIconUser} alt="Schedule Icon" className="w-[28px] h-[28px] object-contain" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Schedule Visit</h3>
            <p className="text-[12px] text-[var(--text-secondary)] mt-1 font-medium leading-relaxed">
              Schedule visits for a specific date and time slot. Best for planned care.
            </p>
          </div>
          <ChevronRight size={18} className="text-[var(--text-tertiary)]" />
        </div>
      </div>
    </motion.div>
  );
};

// 5. Select Category Screen (for Instant/Schedule first flow)
export const SelectCategoryScreen = ({ bookingType, onBack, onSelectCategory }) => {
  const categories = [
    { id: 'caregiver', title: 'Caregiver', img: caregiverCategoryUser },
    { id: 'nurse', title: 'Nurse', img: nurseCategoryUser },
    { id: 'physio', title: 'Physiotherapist', img: physioCategoryUser },
    { id: 'onetime', title: 'One Time Help', img: onetimeCategoryUser }
  ];

  const getTitle = () => {
    return bookingType === 'instant' ? 'Instant Care' : 'Scheduled Care';
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col pt-[36px]" {...pageTransition}>
      {/* Header with proper safe-area padding and 12px back button */}
      <div className="px-6 mb-6 flex items-center shrink-0 pt-6">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 mr-3"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <h2 className="text-[20px] font-medium text-slate-800">
          {getTitle()}
        </h2>
      </div>

      <div className="flex-1 px-5 overflow-y-auto hide-scrollbar pb-8">
        <p className="text-[14.5px] text-slate-505 mb-6 text-left leading-relaxed">
          Select a care category to proceed with your {bookingType === 'instant' ? 'immediate' : 'scheduled'} care booking.
        </p>

        {/* 2-column Grid identical to home screen */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-5">
          {categories.map(service => (
            <div 
              key={service.id}
              onClick={() => onSelectCategory(service.id)}
              className="flex flex-col cursor-pointer active:scale-[0.98] transition-transform"
            >
              {/* Square aspect ratio card wrap containing just the image with shadow */}
              <div className="w-full aspect-square rounded-[12px] overflow-hidden bg-white border border-slate-100/70 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition-all">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
              </div>
              {/* Category title separated below the card (medium font weight) */}
              <span className="text-[15px] font-medium text-slate-700 mt-2 text-center leading-tight">
                {service.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// 6. AI Mode Selection
export const AIModeSelection = ({ onBack, onSelectMode }) => (
  <motion.div className="flex-1 bg-transparent flex flex-col pt-[36px]" {...pageTransition}>
    <div className="px-[20px] mb-[24px] pt-2 text-left">
      <button 
        onClick={onBack} 
        className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 mb-6"
      >
        <ChevronLeft size={20} strokeWidth={2.5} />
      </button>
      <h2 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight leading-tight">How would you like to describe what you need?</h2>
    </div>
    
    <div className="px-[20px] flex flex-col gap-[16px]">
      <Card 
        onClick={() => onSelectMode('chat')} 
        className="p-[20px] flex items-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition-all border border-slate-100/60 bg-white"
      >
        <div className="w-[52px] h-[52px] bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-[12px] flex items-center justify-center shrink-0 text-white shadow-[0_6px_16px_rgba(124,58,237,0.25)] border border-purple-400/15">
          <MessageCircle size={24} strokeWidth={2} />
        </div>
        <div className="ml-4 flex-1 text-left">
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Chat with AVRA AI</h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5 font-medium leading-relaxed">Type what you need, and let the AI guide you.</p>
        </div>
        <ChevronRight className="text-[var(--text-tertiary)] shrink-0 ml-2" size={18} />
      </Card>
      
      <Card 
        onClick={() => onSelectMode('voice')} 
        className="p-[20px] flex items-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] transition-all border border-slate-100/60 bg-white"
      >
        <div className="w-[52px] h-[52px] bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-[12px] flex items-center justify-center shrink-0 text-white shadow-[0_6px_16px_rgba(124,58,237,0.25)] border border-purple-400/15">
          <Mic size={24} strokeWidth={2} />
        </div>
        <div className="ml-4 flex-1 text-left">
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Talk to AVRA AI</h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5 font-medium leading-relaxed">Speak naturally. AVRA will listen and match you.</p>
        </div>
        <ChevronRight className="text-[var(--text-tertiary)] shrink-0 ml-2" size={18} />
      </Card>
    </div>
  </motion.div>
);

// Exports
// Adding empty stubs for the remaining requested screens to fill later.

export const AIChatScreen = ({ onBack, onComplete }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: "Hi Rahul! I'm your AVRA Assistant. Let's find the best care for you today.",
      type: 'text',
      timestamp: '3:50 PM',
      richData: {
        chips: ["Book a caregiver", "Wound dressing", "Injection visit"]
      }
    },
    {
      id: '2',
      sender: 'user',
      text: "I need to book a caregiver.",
      type: 'text',
      timestamp: '3:51 PM'
    },
    {
      id: '3',
      sender: 'ai',
      text: "Excellent. Would you like an instant caregiver match right now, or would you prefer to schedule it for a later date?",
      type: 'text',
      timestamp: '3:51 PM',
      richData: {
        buttons: [
          { label: "⚡ Match Instantly", action: "instant" },
          { label: "📅 Schedule Care", action: "schedule" }
        ]
      }
    },
    {
      id: '4',
      sender: 'ai',
      text: "Based on your preferences, here is our top-rated caregiver in Mumbai South. Here is her booking preview:",
      type: 'text',
      timestamp: '3:52 PM',
      richData: {
        card: {
          title: "General Caregiving",
          subtitle: "Kavitha M. · 7 Years Exp",
          price: "₹1,200/day",
          role: "Specializes in post-surgical care and elderly support.",
          rating: "4.9"
        }
      }
    },
    {
      id: '5',
      sender: 'ai',
      text: "We also have a full team of vetted health professionals in your neighborhood:",
      type: 'text',
      timestamp: '3:53 PM',
      richData: {
        image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&auto=format&fit=crop&q=60",
        caption: "Vetted healthcare professionals nearby"
      }
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const [activeMenuMessageId, setActiveMenuMessageId] = useState(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const chatContainerRef = React.useRef(null);
  const messageEndRef = React.useRef(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    setShowScrollBottom(false);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleScroll = (e) => {
    const target = e.target;
    const isScrolledUp = target.scrollHeight - target.scrollTop - target.clientHeight > 80;
    setShowScrollBottom(isScrolledUp);
  };

  const handleSend = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      type: 'text',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: text.toLowerCase() === 'fail' ? 'failed' : 'sent'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    if (userMsg.status === 'failed') return;

    // Simulate AI typing response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let aiText = "I've received your message. Let me coordinate that for you.";
      let richData = null;

      const lowerText = text.toLowerCase();
      if (lowerText.includes('caregiver') || lowerText.includes('book')) {
        aiText = "Here is our recommended professional for caregiver services. You can confirm the booking below:";
        richData = {
          card: {
            title: "General Caregiving",
            subtitle: "Kavitha M. · 7 Years Exp",
            price: "₹1,200/day",
            role: "Elderly & post-surgical support expert",
            rating: "4.9"
          }
        };
      } else if (lowerText.includes('wound') || lowerText.includes('injection')) {
        aiText = "I have qualified nurses available nearby. Please select your preference:";
        richData = {
          buttons: [
            { label: "⚡ Match Instantly", action: "instant" },
            { label: "📅 Schedule Care", action: "schedule" }
          ]
        };
      } else {
        aiText = `I've noted that you need "${text}". Let me check for available experts in your area. Would you like to speak to our voice assistant or view the recommended experts?`;
        richData = {
          chips: ["Speak to AI", "Recommended Experts", "Start over"]
        };
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        type: 'text',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        richData: richData
      }]);
    }, 1500);
  };

  const handleRetry = (msgId) => {
    const failedMsg = messages.find(m => m.id === msgId);
    if (!failedMsg) return;
    setMessages(prev => prev.filter(m => m.id !== msgId));
    handleSend(failedMsg.text);
  };

  const handleDelete = (msgId) => {
    setMessages(prev => prev.filter(m => m.id !== msgId));
    setActiveMenuMessageId(null);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setActiveMenuMessageId(null);
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      {/* Header */}
      <div className="bg-white pt-[36px] pb-2 flex items-center justify-between px-[16px] border-b border-slate-100/60 shrink-0 z-10 relative">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack} 
            className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <div className="w-[36px] h-[36px] rounded-[12px] bg-purple-100 flex items-center justify-center text-[var(--accent)] font-bold text-[16px] shrink-0">
            A
          </div>
          <div className="flex flex-col text-left">
            <span className="font-semibold text-[15px] text-slate-850 leading-tight">AVRA Assistant</span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-slate-450 font-medium">Online</span>
            </div>
          </div>
        </div>
        <button className="w-8 h-8 rounded-[12px] flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Message Area */}
      <div 
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-[16px] space-y-4 bg-slate-50/40 scroll-smooth relative"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="w-[64px] h-[64px] rounded-[12px] bg-purple-50 flex items-center justify-center text-3xl mb-4">
              ✨
            </div>
            <h3 className="font-bold text-[18px] text-slate-850">Hello, Rahul!</h3>
            <p className="text-[13px] text-slate-500 mt-1 max-w-[220px]">
              I can help you book caregivers, nurses, and physical therapists instantly.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-[280px]">
              {["Need caregiver support", "Book a wound dressing", "How does this work?"].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="bg-white border border-slate-200 text-slate-600 hover:bg-purple-50 hover:border-purple-200 hover:text-[var(--accent)] text-[12px] font-medium px-3 py-2 rounded-[12px] shadow-sm transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isAI = msg.sender === 'ai';
            const showMenu = activeMenuMessageId === msg.id;

            return (
              <div 
                key={msg.id} 
                className={`flex flex-col ${isAI ? 'items-start' : 'items-end'} relative group`}
              >
                {/* Message wrapper */}
                <div className={`flex gap-2 items-start max-w-[85%] ${isAI ? '' : 'flex-row-reverse'}`}>
                  {isAI && (
                    <div className="w-[30px] h-[30px] rounded-[12px] bg-purple-50 text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[13px] border border-purple-100">
                      A
                    </div>
                  )}
                  
                  <div className="flex flex-col gap-1.5">
                    {/* Message Bubble */}
                    <div 
                      onClick={() => handleMessageClick(msg)}
                      className={`p-[12px_16px] text-body-large cursor-pointer transition-shadow relative ${
                        isAI 
                          ? 'bg-white text-slate-800 rounded-[12px] rounded-tl-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-slate-100/60' 
                          : 'bg-[var(--accent)] text-white rounded-[12px] rounded-tr-[2px] shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Rich items */}
                    {isAI && msg.richData && (
                      <div className="mt-1 space-y-3">
                        {/* Suggested reply chips */}
                        {msg.richData.chips && (
                          <div className="flex overflow-x-auto hide-scrollbar gap-1.5 py-1 max-w-[280px]">
                            {msg.richData.chips.map(chip => (
                              <button
                                key={chip}
                                onClick={() => {
                                  if (chip === "Speak to AI" || chip === "Recommended Experts") {
                                    onComplete(); // Navigate directly to matches / voice flow
                                  } else {
                                    handleSend(chip);
                                  }
                                }}
                                className="bg-purple-50 hover:bg-purple-100 text-[var(--accent)] text-[12px] font-semibold px-3 py-1.5 rounded-[12px] whitespace-nowrap shrink-0 transition-colors border border-purple-100"
                              >
                                {chip}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Action Card */}
                        {msg.richData.card && (
                          <div className="bg-white border border-slate-100 rounded-[12px] p-4 shadow-[0_4px_16px_rgba(0,0,0,0.03)] max-w-[285px] text-left">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <span className="bg-purple-50 text-[var(--accent)] text-[10px] font-bold uppercase px-2 py-0.5 rounded-[12px] border border-purple-100">
                                  Recommended Match
                                </span>
                                <h4 className="font-bold text-[15px] text-slate-850 mt-1.5">{msg.richData.card.title}</h4>
                                <p className="text-[11px] text-slate-500">{msg.richData.card.subtitle}</p>
                              </div>
                              <span className="text-[14px] font-bold text-[var(--accent)] shrink-0">{msg.richData.card.price}</span>
                            </div>
                            <div className="mt-2.5 py-2 border-t border-b border-slate-50">
                              <p className="text-[12px] text-slate-600 leading-relaxed italic">
                                "{msg.richData.card.role}"
                              </p>
                            </div>
                            <button
                              onClick={onComplete}
                              className="w-full mt-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-[13px] py-2 px-4 rounded-[12px] shadow-sm transition-all active:scale-[0.98]"
                            >
                              Confirm and Book Now
                            </button>
                          </div>
                        )}

                        {/* Image Bubble */}
                        {msg.richData.image && (
                          <div className="mt-1 max-w-[285px] text-left">
                            <img
                              src={msg.richData.image}
                              alt="Vetted team"
                              className="w-full h-[130px] object-cover rounded-[12px] shadow-sm"
                            />
                            {msg.richData.caption && (
                              <span className="text-[11px] text-slate-450 mt-1 block px-1">
                                📍 {msg.richData.caption}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Inline action buttons */}
                        {msg.richData.buttons && (
                          <div className="flex flex-col gap-2 mt-1 max-w-[285px]">
                            {msg.richData.buttons.map(btn => (
                              <button
                                key={btn.label}
                                onClick={() => {
                                  if (btn.action === "instant") {
                                    handleSend("⚡ Match Instantly");
                                  } else {
                                    handleSend("📅 Schedule Care");
                                  }
                                }}
                                className="w-full bg-white border border-purple-100 hover:bg-purple-50 text-[var(--accent)] font-semibold text-[12px] py-2.5 px-4 rounded-[12px] shadow-sm transition-all text-center"
                              >
                                {btn.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Status indicator and timestamp */}
                <div className={`flex items-center gap-1.5 mt-1 text-[10px] text-slate-400 ${isAI ? 'pl-[38px]' : 'pr-1'}`}>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Long Press / Click Menu Overlay */}
                {showMenu && (
                  <div className={`absolute z-20 bg-white border border-slate-100 shadow-lg rounded-[12px] p-1.5 flex gap-2.5 ${
                    isAI ? 'left-[38px] top-[-38px]' : 'right-1 top-[-38px]'
                  }`}>
                    <button 
                      onClick={() => handleCopy(msg.text)}
                      className="p-1 text-slate-600 hover:text-slate-800 rounded-[12px] flex items-center gap-1 text-[11px] font-medium"
                    >
                      <Copy size={12} />
                      <span>Copy</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(msg.id)}
                      className="p-1 text-red-500 hover:text-red-700 rounded-[12px] flex items-center gap-1 text-[11px] font-medium"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-2 items-start mb-4 max-w-[85%]">
            <div className="w-[30px] h-[30px] rounded-[12px] bg-purple-50 text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[13px] border border-purple-100">
              A
            </div>
            <div className="bg-white text-slate-800 p-[12px_16px] rounded-[12px] rounded-tl-[2px] shadow-sm border border-slate-100/60">
              <div className="flex items-center gap-1 py-1">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-typing-dot-1" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-typing-dot-2" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-typing-dot-3" />
              </div>
            </div>
          </div>
        )}
        <div ref={messageEndRef} />
      </div>

      {/* Floating Scroll to Bottom Button */}
      {showScrollBottom && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-[80px] right-[16px] z-20 bg-white text-[var(--accent)] p-2.5 rounded-[12px] shadow-md border border-slate-100 hover:bg-purple-50 transition-colors active:scale-95 flex items-center justify-center"
        >
          <ChevronRight size={18} className="rotate-90" />
        </button>
      )}

      {/* Attachment Menu */}
      {attachmentMenuOpen && (
        <div className="absolute bottom-[80px] left-[16px] z-20 bg-white border border-slate-100 shadow-xl rounded-[12px] p-3 w-[220px] text-left animate-in fade-in slide-in-from-bottom-2 duration-200">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase px-2 mb-2">Attach File</h4>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Doc", icon: FileText, bg: "bg-blue-50 text-blue-500" },
              { label: "Camera", icon: User, bg: "bg-purple-50 text-[var(--accent)]" },
              { label: "Gallery", icon: Search, bg: "bg-emerald-50 text-emerald-500" }
            ].map(item => (
              <button
                key={item.label}
                onClick={() => setAttachmentMenuOpen(false)}
                className="flex flex-col items-center justify-center p-2 rounded-[12px] hover:bg-slate-50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-[12px] ${item.bg} flex items-center justify-center mb-1 shadow-sm`}>
                  <item.icon size={18} />
                </div>
                <span className="text-[10px] font-medium text-slate-600">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Bar */}
      <div className="bg-white border-t border-slate-100 p-[12px_16px] pb-[34px] shrink-0 z-10 relative">
        <div className="flex items-center gap-2.5">
          {/* Attachment Button */}
          <button
            onClick={() => setAttachmentMenuOpen(!attachmentMenuOpen)}
            className={`w-[44px] h-[44px] rounded-[12px] flex items-center justify-center border transition-all ${
              attachmentMenuOpen 
                ? 'bg-purple-50 border-purple-200 text-[var(--accent)]' 
                : 'bg-slate-50 border-slate-100 text-slate-550 hover:bg-slate-100'
            }`}
          >
            <Plus size={20} className={`transition-transform duration-250 ${attachmentMenuOpen ? 'rotate-45 text-[var(--accent)]' : ''}`} />
          </button>

          {/* Text Input */}
          <input
            type="text"
            placeholder="Message AVRA..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-50 border border-slate-100 rounded-[12px] h-[44px] px-[14px] text-[14px] outline-none text-slate-800 placeholder:text-slate-400 focus:border-purple-200 focus:bg-white transition-all"
          />

          {/* Morphing Mic / Send Button */}
          <motion.button
            key={inputText.trim() ? 'send' : 'mic'}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.15 }}
            onClick={inputText.trim() ? () => handleSend() : onComplete} // goes to voice intake (which uses onComplete in parent app)
            className="w-[44px] h-[44px] bg-[var(--accent)] text-white rounded-[12px] flex items-center justify-center shrink-0 shadow-[var(--shadow-button)] hover:bg-[var(--accent-hover)] active:scale-95 transition-all"
          >
            {inputText.trim() ? <Send size={18} /> : <Mic size={18} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// 6B. AI Voice Intake (Redesigned)
export const AIVoiceScreen = ({ onBack, onComplete, onSwitchToChat }) => {
  const [voiceState, setVoiceState] = useState('listening'); // 'listening', 'thinking', 'speaking', 'idle'
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [hasPermission, setHasPermission] = useState(true);
  const [interrupted, setInterrupted] = useState(false);

  const timeoutsRef = React.useRef([]);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach(t => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const startVoiceCycle = () => {
    clearAllTimeouts();
    setVoiceState('listening');
    setTranscript('Listening for your voice...');
    setInterrupted(false);

    // 1. User starts speaking
    const t1 = setTimeout(() => {
      setTranscript('Rahul: "I need a caregiver for my father tomorrow morning."');
      setVoiceState('thinking');
      
      // 2. AI Thinks
      const t2 = setTimeout(() => {
        setTranscript('AVRA: "I found Kavitha M. who is a certified caregiver available in Mumbai South. Would you like to book her?"');
        setVoiceState('speaking');

        // 3. User responds
        const t3 = setTimeout(() => {
          setVoiceState('listening');
          setTranscript('Rahul: "Yes, please book her for the day shift."');

          // 4. AI Processes
          const t4 = setTimeout(() => {
            setVoiceState('thinking');
            setTranscript('AVRA: "Confirming your booking details..."');

            // 5. AI speaks final confirmation
            const t5 = setTimeout(() => {
              setVoiceState('speaking');
              setTranscript('AVRA: "Perfect! Kavitha M. is booked for tomorrow at 10 AM. I have sent the details to your home address."');

              // 6. Complete call
              const t6 = setTimeout(() => {
                setVoiceState('idle');
                onComplete();
              }, 4500);
              timeoutsRef.current.push(t6);

            }, 2500);
            timeoutsRef.current.push(t5);

          }, 3500);
          timeoutsRef.current.push(t4);

        }, 5500);
        timeoutsRef.current.push(t3);

      }, 2500);
      timeoutsRef.current.push(t2);

    }, 3000);
    timeoutsRef.current.push(t1);
  };

  useEffect(() => {
    if (hasPermission && !isMuted) {
      startVoiceCycle();
    } else if (isMuted) {
      clearAllTimeouts();
      setTranscript('(Microphone Muted)');
    }
    return () => clearAllTimeouts();
  }, [hasPermission, isMuted]);

  const handleInterrupt = () => {
    if (voiceState !== 'speaking' || interrupted || isMuted) return;
    clearAllTimeouts();
    setInterrupted(true);
    setVoiceState('listening');
    setTranscript('Rahul (Interrupted): "Actually, wait, can she come at 11 AM instead?"');

    const t1 = setTimeout(() => {
      setVoiceState('thinking');
      setTranscript('AVRA: "Adjusting booking start time to 11 AM..."');

      const t2 = setTimeout(() => {
        setVoiceState('speaking');
        setTranscript('AVRA: "No problem! I have successfully updated the start time to 11 AM. Redirecting to your booking summary."');

        const t3 = setTimeout(() => {
          onComplete();
        }, 4000);
        timeoutsRef.current.push(t3);

      }, 2000);
      timeoutsRef.current.push(t2);

    }, 3000);
    timeoutsRef.current.push(t1);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      {/* Header */}
      <div className="bg-white pt-[36px] pb-2 flex items-center justify-between px-[16px] shrink-0 z-10 relative border-b border-slate-50">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-755 transition-all active:scale-95 shrink-0"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        
        <span className="text-[16px] font-semibold text-[var(--accent)] tracking-tight">AVRA Voice Intake</span>

        <button 
          onClick={onComplete}
          className="text-[13px] font-semibold text-red-550 hover:bg-red-50 px-3 py-1.5 rounded-[12px] transition-colors shrink-0"
        >
          End
        </button>
      </div>

      {/* Regular Voice Call Screen */}
      <div className="flex-1 flex flex-col justify-between p-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.03)_0%,_transparent_70%)] pointer-events-none" />
        <div /> {/* Spacer */}

          {/* Core Waveform area (Click to interrupt AI) */}
          <div 
            onClick={handleInterrupt}
            className="flex flex-col items-center justify-center py-6 cursor-pointer group select-none"
            title="Click to interrupt AI"
          >
            {/* Pulsing visual halo behind waveform when active */}
            <div className="h-[120px] flex items-center justify-center relative w-full">
              {!isMuted && voiceState !== 'idle' && (
                <div className={`absolute w-[180px] h-[80px] rounded-[24px] bg-purple-100/30 blur-[24px] -z-10 transition-all ${
                  voiceState === 'listening' ? 'animate-pulse' : 'animate-voice-glow'
                }`} />
              )}
              
              {/* Waveform Bars */}
              <div className="flex items-center justify-center gap-[5px] h-[64px]">
                {Array.from({ length: 15 }).map((_, idx) => {
                  let height = '10px';
                  let anim = '';
                  let color = 'bg-purple-300';
                  const delay = `${idx * 0.08}s`;

                  if (isMuted) {
                    height = '3px';
                    color = 'bg-slate-300';
                  } else if (voiceState === 'listening') {
                    anim = 'animate-wave-user';
                    color = 'bg-purple-500';
                  } else if (voiceState === 'speaking') {
                    anim = 'animate-wave-ai';
                    color = interrupted ? 'bg-indigo-600' : 'bg-[var(--accent)]';
                  } else if (voiceState === 'thinking') {
                    anim = 'animate-wave-thinking';
                    color = 'bg-purple-400';
                  } else { // idle
                    height = '6px';
                    color = 'bg-purple-200';
                  }

                  return (
                    <div
                      key={idx}
                      className={`w-[4px] rounded-[12px] transition-all duration-300 ${color} ${anim}`}
                      style={{
                        height: anim ? undefined : height,
                        animationDelay: anim ? delay : undefined
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Status Context Indicator */}
            <div className="mt-6 text-center h-[24px]">
              <span className="text-body-med font-semibold text-[var(--accent)] transition-all duration-300 capitalize">
                {isMuted ? "Muted" : voiceState}...
              </span>
            </div>

            {/* Live Transcript Line (Always Visible) */}
            <div className="mt-8 px-4 text-center max-w-[280px] min-h-[48px] flex items-center justify-center">
              <p className="text-[12px] text-slate-500 italic leading-relaxed animate-in fade-in duration-500">
                {transcript}
              </p>
            </div>
            
            {voiceState === 'speaking' && !interrupted && (
              <span className="text-[10px] text-slate-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                💡 Tap waveform to interrupt AVRA
              </span>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-center gap-6 z-10 py-4 shrink-0">
            {/* Switch back to keyboard/chat */}
            <button
              onClick={onSwitchToChat}
              className="w-[48px] h-[48px] rounded-[12px] bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-100 flex items-center justify-center shadow-sm hover:text-slate-850 active:scale-95 transition-all"
              title="Switch to chat text"
            >
              <Keyboard size={20} />
            </button>

            {/* Central Mic Button (Large 12px rounded square) */}
            <div className="relative flex items-center justify-center">
              {!isMuted && (
                <div className="absolute w-[68px] h-[68px] rounded-[12px] bg-purple-200/40 animate-ping -z-10 duration-1000" />
              )}
              <button
                onClick={toggleMute}
                className={`w-[60px] h-[60px] rounded-[12px] flex items-center justify-center relative shadow-md transition-all active:scale-95 ${
                  isMuted 
                    ? 'bg-slate-150 border border-slate-200 text-slate-400' 
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-purple-200 shadow-lg'
                }`}
                title={isMuted ? "Unmute" : "Mute"}
              >
                <Mic size={24} />
                {isMuted && (
                  <div className="absolute w-[28px] h-[2.5px] bg-red-500 rotate-45 rounded-full border border-white" />
                )}
              </button>
            </div>

            {/* End Call Button (Red 12px rounded square) */}
            <button
              onClick={onComplete}
              className="w-[48px] h-[48px] rounded-[12px] bg-red-50 border border-red-100 text-red-500 hover:bg-red-100 flex items-center justify-center shadow-sm active:scale-95 transition-all"
              title="End call"
            >
              <PhoneOff size={20} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

// 7. Matched Professionals
export const MatchesScreen = ({ onBack, onProClick }) => {
  const pros = [
    {
      id: 1,
      name: 'Kavitha M.',
      role: 'Experienced Caregiver',
      rating: '4.9 (32)',
      price: '₹1,200/day',
      experience: '7 years',
      location: 'Mumbai South',
      languages: 'Hindi, Marathi, English',
      bio: 'Specializes in post-surgical care and elderly support.',
      image: kavithaImg,
      verified: true,
      hasVideo: true,
      isBestMatch: true
    },
    {
      id: 2,
      name: 'Rajesh K.',
      role: 'Senior Caregiver',
      rating: '4.8 (28)',
      price: '₹1,100/day',
      experience: '5 years',
      location: 'Bandra West',
      languages: 'Hindi, English',
      bio: 'Gentle and patient, trained in dementia care.',
      image: rajeshImg,
      verified: true,
      hasVideo: false,
      isBestMatch: false
    }
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      <motion.div className="flex-1 bg-transparent flex flex-col overflow-y-auto hide-scrollbar" {...pageTransition}>
        <div className="pt-[36px] px-[20px] text-left">
          <div className="pt-2 mb-4 flex items-center">
            <button 
              onClick={onBack} 
              className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] transition-all active:scale-95 shrink-0"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>
          </div>
          <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-[-0.03em] leading-tight">Recommended Experts</h1>
          <p className="text-[12px] text-slate-500/90 font-medium mt-0.5">2 certified professionals matching your request</p>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar gap-2 px-[20px] mt-[16px] mb-[12px]">
          {['Caregiver', 'Mumbai South', 'Day shift'].map(tag => (
            <div key={tag} className="bg-purple-50/50 border border-purple-100/50 rounded-[12px] px-[14px] py-[6px] text-[12.5px] font-semibold text-purple-700 shrink-0 shadow-[0_2px_6px_rgba(124,58,237,0.03)]">
              {tag}
            </div>
          ))}
        </div>

        <div className="pb-[60px]">
          {pros.map(pro => (
            <ProfessionalCard 
              key={pro.id} 
              pro={pro} 
              onBook={() => onProClick('book', pro)} 
              onViewProfile={() => onProClick('profile', pro)} 
            />
          ))}
        </div>
      </motion.div>
      
      {/* Subtle gradient mask fading to background color at the very bottom of the visible viewport */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FAFAFC] to-transparent pointer-events-none z-20" />
    </div>
  );
};

// 9. Schedule Selection
export const ScheduleScreen = ({ pro, onBack, onNext }) => {
  const [selectedType, setSelectedType] = useState('schedule');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(null); // '12 hours', '24 hours', 'Weekly'

  const dates = [
    { day: 'Today', date: '26', full: 'Today, 26 Jun' },
    { day: 'Fri', date: '27', full: 'Fri, 27 Jun' },
    { day: 'Sat', date: '28', full: 'Sat, 28 Jun' },
    { day: 'Sun', date: '29', full: 'Sun, 29 Jun' }
  ];

  const times = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];
  const durations = ['12 hours', '24 hours', 'Weekly'];

  // Sequential visibility states
  const showTimeSelection = selectedType === 'schedule' && selectedDate !== null;
  const showDurationSelection = selectedType === 'schedule' && selectedDate !== null && selectedTime !== null;
  const showBottomBar = selectedType === 'now' || (selectedType === 'schedule' && selectedDate !== null && selectedTime !== null && selectedDuration !== null);

  const displayDateStr = selectedDate !== null ? dates[selectedDate].full : '';
  const displayTimeStr = selectedTime || '';
  const displayDurationStr = selectedDuration || '';

  const summaryText = selectedType === 'now'
    ? 'Today · Immediate · Ongoing'
    : `${displayDateStr} · ${displayTimeStr} · ${displayDurationStr}`;

  return (
    <motion.div className="flex-1 bg-transparent flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      <TopNavigation onBack={onBack} />
      <div className="flex-1 overflow-y-auto hide-scrollbar px-[20px] pt-[12px] pb-[150px] text-left">
        <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight leading-tight">When do you need care?</h1>
        <p className="text-[13px] text-[var(--text-secondary)] font-medium mt-1">{pro?.name || 'Kavitha M.'}</p>
        
        {/* Premium Sliding Segment Control */}
        <div className="bg-slate-100/75 p-[4px] rounded-[12px] flex mt-6 mb-6 relative border border-slate-200/20">
          <button
            onClick={() => {
              setSelectedType('now');
              // Clear schedule states on toggle
              setSelectedDate(null);
              setSelectedTime(null);
              setSelectedDuration(null);
            }}
            className={`flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold transition-all relative flex items-center justify-center gap-2 z-10 ${
              selectedType === 'now' ? 'text-purple-700' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {selectedType === 'now' && (
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-0 bg-white rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-200/30 z-[-1]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <Zap size={15} className={selectedType === 'now' ? 'text-purple-650' : 'text-slate-400'} />
            Now (ASAP)
          </button>
          <button
            onClick={() => setSelectedType('schedule')}
            className={`flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold transition-all relative flex items-center justify-center gap-2 z-10 ${
              selectedType === 'schedule' ? 'text-purple-700' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {selectedType === 'schedule' && (
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-0 bg-white rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-200/30 z-[-1]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <CalendarIcon size={15} className={selectedType === 'schedule' ? 'text-purple-650' : 'text-slate-400'} />
            Schedule Visit
          </button>
        </div>

        {/* Now Content */}
        {selectedType === 'now' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-purple-50/45 border border-purple-100/50 rounded-[12px] p-5 space-y-3.5 shadow-sm mt-2"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-[34px] h-[34px] rounded-[10px] bg-purple-100/80 flex items-center justify-center text-purple-650 shadow-sm">
                <Zap size={16} />
              </div>
              <h3 className="text-[14.5px] font-semibold text-slate-800">Instant Care Request</h3>
            </div>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed font-medium">
              We will match you with <strong>{pro?.name || 'Kavitha M.'}</strong> or the best available certified expert in your area immediately.
            </p>
            <div className="flex items-center gap-2 text-[11.5px] text-emerald-600 font-semibold bg-emerald-50/50 border border-emerald-100/40 px-3 py-1.5 rounded-[10px] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Provider arrives in 10-15 mins</span>
            </div>
          </motion.div>
        )}

        {/* Step-by-Step Vertical Timeline Wizard for Schedule */}
        {selectedType === 'schedule' && (
          <div className="relative pl-7 ml-1 mt-2">
            {/* The vertical connector line */}
            <div className="absolute left-[9px] top-[12px] bottom-[12px] w-[1.5px] bg-slate-100/85" />

            {/* Step 1: Date Selection */}
            <div className="relative mb-8 text-left">
              {/* Circle badge */}
              <div className="absolute left-[-27px] top-[1px] z-10 flex items-center justify-center">
                {selectedDate !== null ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-[18px] h-[18px] rounded-full bg-purple-600 text-white flex items-center justify-center shadow-sm"
                  >
                    <Check size={11} strokeWidth={3.5} />
                  </motion.div>
                ) : (
                  <div className="w-[18px] h-[18px] rounded-full border border-purple-400 bg-white text-purple-600 text-[10.5px] font-bold flex items-center justify-center shadow-sm">
                    1
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-[12px] font-bold text-slate-450 uppercase tracking-wider">Select Date</h3>
                <div className="flex overflow-x-auto hide-scrollbar gap-2.5 pb-1">
                  {dates.map((d, i) => {
                    const isSelected = selectedDate === i;
                    return (
                      <div 
                        key={i}
                        onClick={() => {
                          setSelectedDate(i);
                          setSelectedTime(null);
                          setSelectedDuration(null);
                        }}
                        className={`w-[68px] py-3.5 rounded-[12px] flex flex-col items-center justify-center shrink-0 cursor-pointer border transition-all duration-200 ${
                          isSelected 
                            ? 'bg-purple-50/70 border-purple-500 text-purple-700 shadow-[0_4px_12px_rgba(124,58,237,0.06)]' 
                            : 'bg-white border-slate-100/80 text-slate-700 hover:border-slate-200 shadow-sm'
                        }`}
                      >
                        <span className={`text-[11px] font-semibold uppercase tracking-wider ${isSelected ? 'text-purple-500' : 'text-slate-400'}`}>{d.day}</span>
                        <span className={`text-[19px] font-bold mt-1 leading-none ${isSelected ? 'text-purple-750' : 'text-slate-800'}`}>{d.date}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Time Selection */}
            {showTimeSelection && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative mb-8 text-left"
              >
                <div className="absolute left-[-27px] top-[1px] z-10 flex items-center justify-center">
                  {selectedTime !== null ? (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-[18px] h-[18px] rounded-full bg-purple-600 text-white flex items-center justify-center shadow-sm"
                    >
                      <Check size={11} strokeWidth={3.5} />
                    </motion.div>
                  ) : (
                    <div className="w-[18px] h-[18px] rounded-full border border-purple-400 bg-white text-purple-600 text-[10.5px] font-bold flex items-center justify-center shadow-sm">
                      2
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-[12px] font-bold text-slate-450 uppercase tracking-wider">Select Time</h3>
                  <div className="grid grid-cols-3 gap-2.5">
                    {times.map(time => {
                      const isSelected = selectedTime === time;
                      return (
                        <div 
                          key={time}
                          onClick={() => {
                            setSelectedTime(time);
                            setSelectedDuration(null);
                          }}
                          className={`py-3 text-center rounded-[12px] text-[13px] font-semibold cursor-pointer border transition-all duration-200 ${
                            isSelected 
                              ? 'bg-purple-50/70 border-purple-500 text-purple-700 shadow-[0_4px_12px_rgba(124,58,237,0.06)]' 
                              : 'bg-white border-slate-100/80 text-slate-700 hover:border-slate-200 shadow-sm'
                          }`}
                        >
                          {time}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Duration Selection */}
            {showDurationSelection && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative text-left"
              >
                <div className="absolute left-[-27px] top-[1px] z-10 flex items-center justify-center">
                  {selectedDuration !== null ? (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-[18px] h-[18px] rounded-full bg-purple-600 text-white flex items-center justify-center shadow-sm"
                    >
                      <Check size={11} strokeWidth={3.5} />
                    </motion.div>
                  ) : (
                    <div className="w-[18px] h-[18px] rounded-full border border-purple-400 bg-white text-purple-600 text-[10.5px] font-bold flex items-center justify-center shadow-sm">
                      3
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-[12px] font-bold text-slate-450 uppercase tracking-wider">Select Duration</h3>
                  <div className="flex gap-2.5">
                    {durations.map(dur => {
                      const isSelected = selectedDuration === dur;
                      return (
                        <button
                          key={dur}
                          onClick={() => setSelectedDuration(dur)}
                          className={`flex-1 py-3 text-center rounded-[12px] text-[13px] font-semibold border transition-all duration-200 ${
                            isSelected
                              ? 'bg-purple-50/70 border-purple-500 text-purple-700 shadow-[0_4px_12px_rgba(124,58,237,0.06)]'
                              : 'bg-white border-slate-100/80 text-slate-700 hover:border-slate-200 shadow-sm'
                          }`}
                        >
                          {dur}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Step 4: Bottom Docked Bar and Continue Button */}
      {showBottomBar && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className="absolute bottom-0 left-0 right-0 bg-white/85 backdrop-blur-md border-t border-slate-100/80 p-[16px_20px_24px] z-10 w-full"
        >
          <div className="flex justify-center mb-3">
            <div className="inline-flex items-center gap-1.5 bg-purple-50/80 border border-purple-100/40 rounded-[12px] px-3.5 py-1.5 text-[12.5px] font-semibold text-purple-750 shadow-[0_2px_6px_rgba(124,58,237,0.03)]">
              <Clock size={12} className="text-purple-600" />
              <span>{summaryText}</span>
            </div>
          </div>
          <PrimaryButton onClick={onNext}>Continue</PrimaryButton>
        </motion.div>
      )}
    </motion.div>
  );
};

// 10. Booking Summary
export const BookingSummaryScreen = ({ selectedPro, selectedCategory, onetimeDetails, bookingType, onBack, onNext }) => {
  const isOneTime = selectedCategory === 'onetime';
  const isInstant = bookingType === 'instant';
  
  // Dynamic labels based on details
  const proName = selectedPro?.name || 'Kavitha M.';
  const proRole = selectedPro?.role || 'Experienced Caregiver';
  const proImage = selectedPro?.image || kavithaImg;
  
  const serviceName = isOneTime 
    ? (onetimeDetails?.service || 'Injection Visit') 
    : 'Elderly Care';
  const dateStr = isInstant 
    ? 'Today'
    : (isOneTime ? (onetimeDetails?.date || 'Today') : 'Thu, 26 Jun 2026');
  const timeStr = isInstant 
    ? 'Immediate (within 10 mins)'
    : (isOneTime ? (onetimeDetails?.timeSlot || '8:00 AM - 10:00 AM') : '10:00 AM');
  const durationStr = isInstant 
    ? 'Ongoing'
    : (isOneTime ? (onetimeDetails?.frequency || 'Just once') : '12 hours');

  return (
    <motion.div className="flex-1 bg-transparent flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      <TopNavigation onBack={onBack} />
      <div className="flex-1 overflow-y-auto hide-scrollbar px-[20px] pt-[12px] pb-[150px] space-y-5 text-left bg-[#FAFAFC]">
        <div>
          <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight leading-tight">Review your booking</h1>
        </div>

        {/* Card 1: Expert Profile Summary with Larger Image and Deep Shadow */}
        <Card className="p-[18px] border border-slate-100/50 bg-white shadow-[0_12px_30px_rgba(124,58,237,0.05),_0_2px_8px_rgba(15,23,42,0.02)] rounded-[12px]">
          <div className="flex items-center">
            {/* 12px rounded photo with inset shadow */}
            <div className="relative w-20 h-20 rounded-[12px] overflow-hidden shrink-0 bg-slate-50 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100">
              <img src={proImage} className="w-full h-full object-cover" />
              <div className="absolute inset-0 rounded-[12px] border border-black/5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.06)] pointer-events-none" />
            </div>
            
            <div className="ml-4 flex-1">
              <div className="text-[17px] font-semibold text-slate-855 flex items-center gap-2 leading-none">
                {proName}
                {/* Soft glow/pulse online indicator */}
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                </span>
              </div>
              <div className="text-[13.5px] text-[var(--text-secondary)] font-medium mt-2">{proRole}</div>
            </div>
          </div>
        </Card>

        {/* Card 2: Schedule & Service Details - Upgraded to Crisp Two-Column Rhythm */}
        <Card className="p-[20px] border border-slate-100/50 bg-white shadow-[0_12px_30px_rgba(124,58,237,0.05),_0_2px_8px_rgba(15,23,42,0.02)] rounded-[12px]">
          <h3 className="text-[12px] font-bold text-purple-750 uppercase tracking-wider mb-4">Service details</h3>
          
          <div className="flex flex-col">
            {/* Service */}
            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200/30 flex items-center justify-center text-purple-650 shrink-0 shadow-[0_2px_6px_rgba(124,58,237,0.06)]">
                  <Users size={15} strokeWidth={2.2} />
                </div>
                <span className="text-[14.5px] text-slate-700 font-semibold select-none">Service</span>
              </div>
              <span className="text-[14.5px] font-semibold text-slate-855 text-right">{serviceName}</span>
            </div>
            
            <div className="h-[1px] bg-slate-100/35 my-1.5" />

            {/* Date */}
            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200/30 flex items-center justify-center text-purple-650 shrink-0 shadow-[0_2px_6px_rgba(124,58,237,0.06)]">
                  <CalendarIcon size={15} strokeWidth={2.2} />
                </div>
                <span className="text-[14.5px] text-slate-700 font-semibold select-none">Date</span>
              </div>
              <span className="text-[14.5px] font-semibold text-slate-855 text-right">{dateStr}</span>
            </div>

            <div className="h-[1px] bg-slate-100/35 my-1.5" />

            {/* Time */}
            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200/30 flex items-center justify-center text-purple-650 shrink-0 shadow-[0_2px_6px_rgba(124,58,237,0.06)]">
                  <Clock size={15} strokeWidth={2.2} />
                </div>
                <span className="text-[14.5px] text-slate-700 font-semibold select-none">Time</span>
              </div>
              <span className="text-[14.5px] font-semibold text-slate-855 text-right">{timeStr}</span>
            </div>

            <div className="h-[1px] bg-slate-100/35 my-1.5" />

            {/* Duration */}
            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200/30 flex items-center justify-center text-purple-650 shrink-0 shadow-[0_2px_6px_rgba(124,58,237,0.06)]">
                  <Info size={15} strokeWidth={2.2} />
                </div>
                <span className="text-[14.5px] text-slate-700 font-semibold select-none">
                  {isOneTime ? 'Frequency' : 'Duration'}
                </span>
              </div>
              <span className="text-[14.5px] font-semibold text-slate-855 text-right">{durationStr}</span>
            </div>
          </div>
        </Card>

        {/* Card 3: What's Included with Deep Shadow & Glowing Success Badges */}
        <Card className="p-[20px] border border-slate-100/50 bg-white shadow-[0_12px_30px_rgba(124,58,237,0.05),_0_2px_8px_rgba(15,23,42,0.02)] rounded-[12px]">
          <h3 className="text-[12px] font-bold text-purple-750 uppercase tracking-wider mb-4">What's included</h3>
          <div className="flex flex-col gap-5 py-1">
            {isOneTime ? (
              <>
                <div className="flex items-center text-[14px] font-medium text-slate-750">
                  <div className="w-6 h-6 rounded-[12px] bg-emerald-50 border border-emerald-150 text-emerald-600 flex items-center justify-center mr-3.5 shrink-0 shadow-[0_2px_10px_rgba(16,185,129,0.15)] relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-[2px] pointer-events-none" />
                    <Check size={12} strokeWidth={3.5} className="relative z-10" />
                  </div>
                  Sterile medical equipment
                </div>
                <div className="flex items-center text-[14px] font-medium text-slate-750">
                  <div className="w-6 h-6 rounded-[12px] bg-emerald-50 border border-emerald-150 text-emerald-600 flex items-center justify-center mr-3.5 shrink-0 shadow-[0_2px_10px_rgba(16,185,129,0.15)] relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-[2px] pointer-events-none" />
                    <Check size={12} strokeWidth={3.5} className="relative z-10" />
                  </div>
                  Certified expert procedure
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center text-[14px] font-medium text-slate-750">
                  <div className="w-6 h-6 rounded-[12px] bg-emerald-50 border border-emerald-150 text-emerald-600 flex items-center justify-center mr-3.5 shrink-0 shadow-[0_2px_10px_rgba(16,185,129,0.15)] relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-[2px] pointer-events-none" />
                    <Check size={12} strokeWidth={3.5} className="relative z-10" />
                  </div>
                  Medication management
                </div>
                <div className="flex items-center text-[14px] font-medium text-slate-750">
                  <div className="w-6 h-6 rounded-[12px] bg-emerald-50 border border-emerald-150 text-emerald-600 flex items-center justify-center mr-3.5 shrink-0 shadow-[0_2px_10px_rgba(16,185,129,0.15)] relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-[2px] pointer-events-none" />
                    <Check size={12} strokeWidth={3.5} className="relative z-10" />
                  </div>
                  Mobility assistance
                </div>
              </>
            )}
          </div>
        </Card>
      </div>

      {/* Bottom Docked Buttons - Upgraded to Premium Glossy Gradient */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100/60 p-[16px_20px_24px] z-10 w-full flex flex-col items-center">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="w-full bg-gradient-to-br from-purple-600 to-purple-700 border-t border-white/25 text-white font-semibold text-[16px] h-[52px] flex items-center justify-center rounded-[12px] shadow-[0_10px_28px_-4px_rgba(124,58,237,0.45)] hover:shadow-[0_14px_32px_-4px_rgba(124,58,237,0.52)] active:scale-[0.98] transition-all duration-200 cursor-pointer outline-none mb-4 relative overflow-hidden"
        >
          {/* Subtle top inner highlight */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-white/20" />
          Confirm & Pay
        </motion.button>
        <button 
          onClick={onBack} 
          className="text-[14px] font-semibold text-slate-400 hover:text-purple-600 transition-colors cursor-pointer mt-2 outline-none"
        >
          Edit booking
        </button>
      </div>
    </motion.div>
  );
};

// 11. Payment
export const PaymentScreen = ({ selectedPro, selectedCategory, onetimeDetails, onBack, onComplete }) => {
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [upiId, setUpiId] = useState('harsh@okaxis');
  const [isUpiVerified, setIsUpiVerified] = useState(false);
  const [isUpiVerifying, setIsUpiVerifying] = useState(false);
  
  // Card details state for live synchronization
  const [cardNo, setCardNo] = useState('4242 4242 4242 4242');
  const [cardHolder, setCardHolder] = useState('HARSH CHAUDHARI');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCvv, setCardCvv] = useState('123');
  
  // Net banking state
  const [selectedBank, setSelectedBank] = useState('');

  const isOneTime = selectedCategory === 'onetime';
  const priceStr = isOneTime ? '₹600' : (selectedPro?.price || '₹1,200');

  const handleVerifyUpi = () => {
    if (!upiId) return;
    setIsUpiVerifying(true);
    setTimeout(() => {
      setIsUpiVerifying(false);
      setIsUpiVerified(true);
    }, 800);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const getMethodDetails = (method) => {
    switch (method) {
      case 'upi':
        return {
          label: 'UPI (GPay, PhonePe, BHIM)',
          desc: 'Instant bank-to-bank transfer',
          icon: <Zap size={18} strokeWidth={2.5} />
        };
      case 'card':
        return {
          label: 'Credit / Debit Card',
          desc: 'Visa, Mastercard, RuPay, Maestro',
          icon: <CreditCard size={18} strokeWidth={2.5} />
        };
      case 'netbanking':
        return {
          label: 'Net Banking',
          desc: 'All major Indian banks supported',
          icon: <Database size={18} strokeWidth={2.5} />
        };
      default:
        return {
          label: method,
          desc: '',
          icon: <CreditCard size={18} />
        };
    }
  };

  return (
    <motion.div className="flex-1 bg-transparent flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      <TopNavigation onBack={onBack} />
      <div className="flex-1 overflow-y-auto hide-scrollbar px-[20px] pt-[12px] pb-[160px] text-left">
        <div className="pt-2 mb-6">
          <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight leading-tight">Complete your payment</h1>
        </div>
        
        <h3 className="text-[12px] font-semibold text-slate-400 uppercase tracking-wider mb-3.5">Select Payment Method</h3>
        <div className="flex flex-col gap-4">
          {['upi', 'card', 'netbanking'].map(method => {
            const isSelected = selectedMethod === method;
            const details = getMethodDetails(method);

            return (
              <div key={method} className="flex flex-col">
                <Card 
                  onClick={() => setSelectedMethod(method)}
                  className={`p-[16px] flex items-center justify-between cursor-pointer border transition-all duration-200 ${
                    isSelected 
                      ? 'border-purple-500 bg-purple-50/25 shadow-[0_6px_20px_rgba(124,58,237,0.06)]' 
                      : 'border-slate-100/70 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)] hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'bg-purple-100/85 text-purple-750' : 'bg-slate-50 text-slate-400'
                    }`}>
                      {details.icon}
                    </div>
                    <div className="ml-3.5 text-left">
                      <div className="text-[14px] font-semibold text-[var(--text-primary)]">{details.label}</div>
                      <div className="text-[11.5px] text-[var(--text-secondary)] mt-0.5 font-medium">{details.desc}</div>
                    </div>
                  </div>
                  <div className={`w-[18px] h-[18px] rounded-full border-[2px] flex items-center justify-center transition-all duration-200 ${
                    isSelected ? 'border-purple-600 bg-purple-50' : 'border-slate-250 bg-white'
                  }`}>
                    {isSelected && <div className="w-[8px] h-[8px] bg-purple-650 rounded-full" />}
                  </div>
                </Card>
                
                {/* Visual Interactivity for UPI */}
                {isSelected && method === 'upi' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -8 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="mt-3 bg-white border border-slate-100/80 rounded-[12px] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.03)] space-y-3.5 text-left"
                  >
                    <div className="flex gap-2 items-center mb-1 shrink-0">
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Supported Apps:</span>
                      <div className="flex gap-1.5">
                        {['GPay', 'PhonePe', 'Paytm'].map(app => (
                          <span key={app} className="text-[9.5px] bg-slate-50 border border-slate-100/80 text-slate-500 font-semibold px-2 py-0.5 rounded-[12px]">{app}</span>
                        ))}
                      </div>
                    </div>

                    {/* Custom UPI Input with interactive Verification Button */}
                    <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[52px] transition-all focus-within:border-purple-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]">
                      <input 
                        type="text"
                        placeholder="Enter UPI ID (e.g. name@upi)"
                        value={upiId} 
                        onChange={(e) => {
                          setUpiId(e.target.value);
                          setIsUpiVerified(false);
                        }}
                        className="w-full h-full bg-transparent pl-4 pr-24 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyUpi}
                        disabled={isUpiVerifying || !upiId}
                        className={`absolute right-2 h-[36px] px-3.5 rounded-[12px] font-semibold text-[12.5px] flex items-center justify-center transition-all duration-250 ${
                          isUpiVerified
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100/50'
                            : 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm disabled:opacity-50'
                        }`}
                      >
                        {isUpiVerifying ? (
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : isUpiVerified ? (
                          <span className="flex items-center gap-1">
                            <Check size={12} strokeWidth={3.5} /> Verified
                          </span>
                        ) : (
                          'Verify'
                        )}
                      </button>
                    </div>
                    
                    <div className="flex gap-1.5 overflow-x-auto hide-scrollbar pt-0.5">
                      {['@okaxis', '@okicici', '@paytm', '@ybl'].map(handle => (
                        <button 
                          key={handle}
                          type="button"
                          className="bg-purple-50/60 border border-purple-100/50 text-purple-700 hover:bg-purple-100 hover:border-purple-250 text-[11px] font-semibold px-3 py-1.5 rounded-[12px] shrink-0 transition-all active:scale-95 shadow-sm"
                          onClick={() => {
                            const prefix = upiId.split('@')[0] || 'harsh';
                            setUpiId(prefix + handle);
                            setIsUpiVerified(false);
                          }}
                        >
                          {handle}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Visual Interactivity for Credit/Debit Card */}
                {isSelected && method === 'card' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -8 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="mt-3 space-y-3"
                  >
                    {/* Visual Credit Card - Overhauled to World Class Masterpiece */}
                    <div className="bg-gradient-to-tr from-indigo-950 via-purple-900 to-violet-800 rounded-[12px] p-5 text-white shadow-[0_16px_32px_rgba(124,58,237,0.18)] border border-purple-500/30 relative overflow-hidden mb-1 aspect-[1.58/1] flex flex-col justify-between transition-transform hover:scale-[1.02] duration-300">
                      {/* Glassmorphic sheen and glowing meshes */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none" />
                      <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-purple-500/20 blur-2xl pointer-events-none" />
                      <div className="absolute -left-12 -bottom-12 w-44 h-44 rounded-full bg-indigo-500/25 blur-2xl pointer-events-none" />
                      
                      <div className="flex justify-between items-start z-10">
                        <div>
                          <span className="text-[9px] font-semibold uppercase tracking-widest text-purple-200/80 block">Premium Care Card</span>
                          <span className="text-[14px] font-semibold mt-0.5 block tracking-tight text-white/90">AVRA Care</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {/* Contactless waves icon */}
                          <svg className="w-4 h-4 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M5 8a4 4 0 0 1 0 8M8 6a7 7 0 0 1 0 12M11 4a10 10 0 0 1 0 16" />
                          </svg>
                          {/* Visa Logo */}
                          <span className="text-[16px] font-black italic tracking-wider text-white/90">VISA</span>
                        </div>
                      </div>

                      {/* Live Card Number display */}
                      <div className="text-[18px] font-mono tracking-[4px] font-medium text-left my-4 drop-shadow-md text-white/95">
                        {cardNo || '••••  ••••  ••••  ••••'}
                      </div>

                      <div className="flex justify-between items-end z-10">
                        <div>
                          <span className="text-[8px] font-semibold uppercase tracking-wider text-purple-200/70 block">Card Holder</span>
                          {/* Live Card Holder display */}
                          <span className="text-[12px] font-semibold tracking-wide mt-0.5 block text-white/90 truncate max-w-[170px]">
                            {(cardHolder || 'HARSH CHAUDHARI').toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-end gap-4">
                          <div className="text-right">
                            <span className="text-[8px] font-semibold uppercase tracking-wider text-purple-200/70 block">Expires</span>
                            {/* Live Card Expiry display */}
                            <span className="text-[12px] font-semibold tracking-wide mt-0.5 block text-white/90">
                              {cardExpiry || 'MM / YY'}
                            </span>
                          </div>
                          {/* Holographic sticker circle */}
                          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 via-teal-300 to-amber-300 opacity-85 border border-white/20 shadow-inner shrink-0" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Form Fields Card */}
                    <div className="bg-white border border-slate-100 rounded-[12px] p-4 shadow-[0_6px_20px_rgba(0,0,0,0.02)] space-y-3">
                      <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[52px] transition-all focus-within:border-purple-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]">
                        <input 
                          type="text" 
                          placeholder="Cardholder Name"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full h-full bg-transparent px-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                        />
                      </div>
                      <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[52px] transition-all focus-within:border-purple-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]">
                        <input 
                          type="tel" 
                          placeholder="Card Number"
                          maxLength={19}
                          value={cardNo}
                          onChange={(e) => setCardNo(formatCardNumber(e.target.value))}
                          className="w-full h-full bg-transparent px-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[52px] transition-all focus-within:border-purple-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]">
                          <input 
                            type="tel" 
                            placeholder="Expiry (MM/YY)"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              let val = e.target.value.replace(/[^0-9]/g, '');
                              if (val.length > 2) {
                                val = val.substring(0, 2) + '/' + val.substring(2, 4);
                              }
                              setCardExpiry(val);
                            }}
                            className="w-full h-full bg-transparent px-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                          />
                        </div>
                        <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[52px] transition-all focus-within:border-purple-500 focus-within:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]">
                          <input 
                            type="password" 
                            placeholder="CVV"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full h-full bg-transparent px-4 text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Visual Interactivity for Net Banking */}
                {isSelected && method === 'netbanking' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -8 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="mt-3 bg-white border border-slate-100/80 rounded-[12px] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.03)] space-y-3.5 text-left"
                  >
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Popular Banks:</span>
                    
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: 'hdfc', name: 'HDFC Bank', initial: 'H', bg: 'bg-blue-600 text-white' },
                        { id: 'icici', name: 'ICICI Bank', initial: 'I', bg: 'bg-orange-500 text-white' },
                        { id: 'sbi', name: 'SBI', initial: 'S', bg: 'bg-cyan-600 text-white' },
                        { id: 'axis', name: 'Axis Bank', initial: 'A', bg: 'bg-red-700 text-white' }
                      ].map(bank => {
                        const isBankSelected = selectedBank === bank.id;
                        return (
                          <button
                            key={bank.id}
                            type="button"
                            onClick={() => setSelectedBank(bank.id)}
                            className={`flex items-center gap-2.5 p-2.5 rounded-[12px] border text-left transition-all duration-200 ${
                              isBankSelected 
                                ? 'border-purple-500 bg-purple-50/20 shadow-sm' 
                                : 'border-slate-100 hover:border-slate-200 bg-white'
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-[12px] flex items-center justify-center text-[11px] font-semibold shrink-0 ${bank.bg}`}>
                              {bank.initial}
                            </div>
                            <span className={`text-[12.5px] font-semibold truncate ${isBankSelected ? 'text-purple-700' : 'text-slate-700'}`}>
                              {bank.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Search Bank selector */}
                    <div className="relative flex items-center bg-[var(--bg-secondary)] border-[1.5px] border-[var(--border)] rounded-[12px] h-[50px] transition-all hover:border-slate-250 cursor-pointer">
                      <div className="w-full h-full flex items-center justify-between px-4">
                        <span className="text-[13.5px] text-slate-400 font-medium">Select other bank...</span>
                        <ChevronRight size={16} className="text-slate-400" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Docked Payment Action */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/85 backdrop-blur-md border-t border-slate-100/80 p-[16px_20px_24px] z-10 w-full text-left">
        <div className="mb-4 flex justify-between items-center px-1">
          <span className="text-[14.5px] font-semibold text-[var(--text-primary)]">Total amount</span>
          <span className="text-[18px] font-semibold text-purple-750 tracking-tight">{priceStr}</span>
        </div>
        
        <PrimaryButton onClick={onComplete} className="flex items-center justify-center">
          Pay {priceStr} securely
        </PrimaryButton>
      </div>
    </motion.div>
  );
};

// 12. Booking Confirmed
export const ConfirmedScreen = ({ onNext }) => {
  return (
    <motion.div className="flex-1 bg-transparent flex flex-col justify-center items-center px-[24px]" {...pageTransition}>
      {/* Layered Success Badge with Pulse and Floating Sparkles */}
      <div className="relative w-[180px] h-[180px] flex items-center justify-center mb-6">
        <motion.div 
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          className="relative w-[96px] h-[96px] bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(16,185,129,0.3)] border border-emerald-400/20 z-10"
        >
          {/* Bouncing radial pulse waves */}
          <motion.div 
            className="absolute inset-0 bg-emerald-500 rounded-full opacity-20"
            animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div 
            className="absolute inset-0 bg-emerald-400 rounded-full opacity-10"
            animate={{ scale: [1, 1.7, 1], opacity: [0.15, 0, 0.15] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          <Check size={40} className="text-white" strokeWidth={3.5} />

          {/* Decorative Sparkles */}
          <motion.div 
            animate={{ y: [-3, 3, -3], rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3 -left-3 text-amber-400"
          >
            <Sparkles size={20} className="fill-amber-400" />
          </motion.div>
          <motion.div 
            animate={{ y: [3, -3, 3], rotate: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -bottom-1 -right-3 text-purple-400"
          >
            <Sparkles size={16} className="fill-purple-400" />
          </motion.div>
        </motion.div>

        {/* Faint Purple/Green Radial Glow behind success badge */}
        <div className="absolute w-[180px] h-[180px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1)_0%,rgba(255,255,255,0)_70%)] pointer-events-none" />
      </div>
      
      <h1 className="text-[22px] font-semibold text-[var(--text-primary)] text-center mb-2 tracking-tight">Booking Confirmed!</h1>
      <p className="text-[13.5px] text-[var(--text-secondary)] font-medium text-center mb-[32px]">Kavitha is on her way to your location.</p>
      
      {/* Polished Summary Card */}
      <Card className="w-full p-[20px] mb-[36px] shadow-[var(--shadow-card)] border border-slate-100/60 bg-white text-left">
        <div className="flex items-center mb-4">
          <img 
            src={kavithaImg} 
            className="w-[48px] h-[48px] rounded-[12px] border border-slate-100/80 object-cover shadow-sm" 
          />
          <div className="ml-3">
            <div className="text-[15px] font-semibold text-[var(--text-primary)]">Kavitha M.</div>
            <div className="text-[12.5px] text-[var(--text-secondary)] font-medium mt-0.5">Experienced Caregiver</div>
          </div>
        </div>
        
        <div className="space-y-1.5 mb-4">
          <div className="text-[13px] text-[var(--text-secondary)] font-medium flex items-center gap-2">
            <span className="text-slate-450">Service:</span>
            <span className="text-[var(--text-primary)] font-semibold">Elderly Care</span>
          </div>
          <div className="text-[13px] text-[var(--text-secondary)] font-medium flex items-center gap-2">
            <span className="text-slate-450">Schedule:</span>
            <span className="text-[var(--text-primary)] font-semibold">Today, 10:00 AM</span>
          </div>
        </div>

        {/* Premium Pulsing Tag */}
        <div className="bg-emerald-50 border border-emerald-100/80 text-emerald-700 text-[12.5px] font-semibold px-3 py-1.5 rounded-[12px] inline-flex items-center gap-1.5 shadow-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          Arriving by 10:30 AM
        </div>
      </Card>
      
      <PrimaryButton onClick={onNext} className="w-full mb-4">Track your booking</PrimaryButton>
      <GhostButton onClick={() => onNext('home')}>Back to home</GhostButton>
    </motion.div>
  );
};

// 13. Live Tracking
export const TrackingScreen = ({ onBack }) => {
  const [progress, setProgress] = useState(0);

  // Animate the expert's pin moving slowly and realistically along the route line
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 1) return 0; // loop
        return prev + 0.003;
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Multi-point route grid mapping realistic street turns
  const routePoints = [
    { x: 80, y: 40 },   // Start on Pine Ave
    { x: 80, y: 80 },   // Turn onto Main St
    { x: 140, y: 80 },  // Turn onto Oak St
    { x: 140, y: 180 }, // Turn onto Care Blvd
    { x: 260, y: 180 }, // Turn onto Purple Lane
    { x: 260, y: 280 }, // Turn onto Home St
    { x: 290, y: 280 }  // Home Destination
  ];

  // Helper function to interpolate coordinates along a multi-segment path
  const getPointOnPath = (points, t) => {
    if (points.length === 0) return { x: 0, y: 0 };
    if (points.length === 1) return points[0];
    if (t <= 0) return points[0];
    if (t >= 1) return points[points.length - 1];
    
    const totalSegments = points.length - 1;
    const segmentProgress = t * totalSegments;
    const segmentIndex = Math.floor(segmentProgress);
    const localT = segmentProgress - segmentIndex;
    
    const p1 = points[segmentIndex];
    const p2 = points[segmentIndex + 1];
    
    return {
      x: p1.x + (p2.x - p1.x) * localT,
      y: p1.y + (p2.y - p1.y) * localT
    };
  };

  // Helper to construct SVG path string for traveled route
  const getTraveledPath = (points, currentPoint, t) => {
    if (points.length < 2) return '';
    let pathStr = `M ${points[0].x} ${points[0].y}`;
    
    const totalSegments = points.length - 1;
    const segmentProgress = t * totalSegments;
    const segmentIndex = Math.floor(segmentProgress);
    
    for (let i = 1; i <= segmentIndex; i++) {
      pathStr += ` L ${points[i].x} ${points[i].y}`;
    }
    pathStr += ` L ${currentPoint.x} ${currentPoint.y}`;
    return pathStr;
  };

  // Helper to construct SVG path string for remaining route
  const getRemainingPath = (points, currentPoint, t) => {
    if (points.length < 2) return '';
    let pathStr = `M ${currentPoint.x} ${currentPoint.y}`;
    
    const totalSegments = points.length - 1;
    const segmentProgress = t * totalSegments;
    const segmentIndex = Math.floor(segmentProgress);
    
    for (let i = segmentIndex + 1; i < points.length; i++) {
      pathStr += ` L ${points[i].x} ${points[i].y}`;
    }
    return pathStr;
  };

  const currentPt = getPointOnPath(routePoints, progress);

  // Stepper state
  let currentStep = 1; // "On the way"
  if (progress === 0) {
    currentStep = 0; // "Confirmed"
  } else if (progress > 0.8 && progress <= 0.98) {
    currentStep = 2; // "Arrived"
  } else if (progress > 0.98) {
    currentStep = 3; // "In progress"
  }

  return (
    <motion.div className="flex-1 bg-white flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      {/* Injecting CSS styles for flowing route and pulsing halos */}
      <style>{`
        @keyframes pulseHalo1 {
          0% { transform: scale(0.9); opacity: 0.45; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes pulseHalo2 {
          0% { transform: scale(0.9); opacity: 0.35; }
          100% { transform: scale(2.3); opacity: 0; }
        }
        @keyframes dashFlow {
          to { stroke-dashoffset: -20; }
        }
        .animate-halo-1 {
          animation: pulseHalo1 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .animate-halo-2 {
          animation: pulseHalo2 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .animate-route-flow {
          stroke-dasharray: 6, 6;
          animation: dashFlow 1.2s linear infinite;
        }
      `}</style>

      {/* Safe area header with proper padding */}
      <TopNavigation title="Track Your Booking" onBack={onBack} />
      
      {/* Full-width Map taking top 60% of screen */}
      <div className="flex-1 relative bg-[#F4F3F7] overflow-hidden shrink-0 z-0 border-b border-slate-100/50">
        
        {/* World-Class Premium Vector Map Layer */}
        <svg className="absolute inset-0 w-full h-full z-0">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="#F4F3F7" />

          {/* Parks & Water Bodies */}
          {/* Green Park */}
          <rect x="20" y="120" width="100" height="80" rx="12" fill="#EBF7F2" stroke="#D1EBE0" strokeWidth="1" />

          {/* Water Lake */}
          <path d="M 280 20 C 330 20 380 50 380 110 C 380 160 340 150 320 120 C 300 90 260 90 260 60 C 260 30 280 20 280 20 Z" fill="#F0F7FF" stroke="#DFEDFE" strokeWidth="1" />
          <text x="295" y="65" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" className="text-[10px] font-bold fill-none select-none">Lake AVRA</text>
          <text x="295" y="65" className="text-[10px] font-bold fill-sky-700 select-none">Lake AVRA</text>

          {/* Clinic Landmark */}
          <rect x="180" y="240" width="80" height="55" rx="12" fill="#F3F0FA" stroke="#E6E0F5" strokeWidth="1" />

          {/* BACKGROUND STREETS (Road casing + road fill) */}
          {/* Street casings (gray border) */}
          <line x1="80" y1="0" x2="80" y2="400" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />
          <line x1="140" y1="0" x2="140" y2="400" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />
          <line x1="0" y1="180" x2="400" y2="180" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />
          <line x1="260" y1="0" x2="260" y2="400" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />
          <line x1="0" y1="280" x2="400" y2="280" stroke="#E3E0EC" strokeWidth="12" strokeLinecap="round" />

          {/* Street fills (white interior) */}
          <line x1="80" y1="0" x2="80" y2="400" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <line x1="140" y1="0" x2="140" y2="400" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="180" x2="400" y2="180" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <line x1="260" y1="0" x2="260" y2="400" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="280" x2="400" y2="280" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />

          {/* Simplified street name labels with white halos */}
          {/* Main St */}
          <text x="25" y="74" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" className="text-[8px] font-bold fill-none select-none uppercase tracking-wider">Main St</text>
          <text x="25" y="74" className="text-[8px] font-bold fill-[#8E8A9F] select-none uppercase tracking-wider">Main St</text>
          
          {/* Purple Ln */}
          <text x="266" y="360" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" className="text-[8px] font-bold fill-none select-none uppercase tracking-wider rotate-90 origin-[266px_360px]">Purple Ln</text>
          <text x="266" y="360" className="text-[8px] font-bold fill-[#8E8A9F] select-none uppercase tracking-wider rotate-90 origin-[266px_360px]">Purple Ln</text>

          {/* DYNAMIC SVG ROUTE LINES */}
          {/* Solid traveled path */}
          <path 
            d={getTraveledPath(routePoints, currentPt, progress)} 
            stroke="url(#routeGradient)" 
            strokeWidth="6" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Flowing dashed remaining path */}
          <path 
            d={getRemainingPath(routePoints, currentPt, progress)} 
            stroke="#D8B4FE" 
            strokeWidth="6" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="animate-route-flow"
          />
        </svg>

        {/* Floating Premium Map Controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-2 z-20">
          <button className="w-10 h-10 bg-white border border-slate-100/60 rounded-[12px] flex items-center justify-center text-slate-600 shadow-[0_4px_12px_rgba(15,23,42,0.08)] hover:bg-slate-50 hover:text-purple-600 transition-all active:scale-95">
            <Target size={18} />
          </button>
          <button className="w-10 h-10 bg-white border border-slate-100/60 rounded-[12px] flex items-center justify-center text-slate-600 shadow-[0_4px_12px_rgba(15,23,42,0.08)] hover:bg-slate-50 hover:text-purple-600 transition-all active:scale-95">
            <Plus size={18} />
          </button>
        </div>

        {/* Lotus Park chip */}
        <div className="absolute z-20 bg-white border border-slate-100/65 rounded-[12px] px-2.5 py-1.5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] flex items-center gap-1.5 text-[10px] font-bold text-slate-700 pointer-events-none" style={{ left: '30px', top: '140px' }}>
          <span>🌳</span>
          <span>Lotus Park</span>
        </div>

        {/* AVRA Hub chip */}
        <div className="absolute z-20 bg-white border border-slate-100/65 rounded-[12px] px-2.5 py-1.5 shadow-[0_4px_12px_rgba(15,23,42,0.05)] flex items-center gap-1.5 text-[10px] font-bold text-slate-700 pointer-events-none" style={{ left: '182px', top: '245px' }}>
          <span>🏥</span>
          <span>AVRA Hub</span>
        </div>

        {/* Home address pin fixed at destination */}
        <div 
          className="absolute z-20 flex flex-col items-center pointer-events-none -translate-x-1/2 -translate-y-[calc(100%-6px)]"
          style={{ left: `${routePoints[routePoints.length - 1].x}px`, top: `${routePoints[routePoints.length - 1].y}px` }}
        >
          {/* Card */}
          <div className="bg-white border border-purple-100/60 rounded-[12px] px-3 py-1.5 flex items-center gap-1.5 shadow-[0_8px_24px_rgba(124,58,237,0.12)] mb-1">
            <Home size={12} className="text-purple-600" strokeWidth={2.5} />
            <span className="text-[11px] font-bold text-purple-700 tracking-tight">Home</span>
          </div>
          {/* Pin pointer triangle */}
          <div className="w-2 h-2 bg-white border-r border-b border-purple-100/60 rotate-45 -mt-2 shadow-[2px_2px_4px_rgba(124,58,237,0.03)]" />
          {/* Faint pulsing target dot under the pin */}
          <div className="w-3 h-3 rounded-full bg-purple-600/20 border border-purple-600 flex items-center justify-center -mt-0.5 animate-pulse">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-600" />
          </div>
        </div>

        {/* Animated Expert pin moving along route */}
        <div 
          className="absolute z-30 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${currentPt.x}px`, top: `${currentPt.y}px` }}
        >
          <div className="relative flex items-center justify-center">
            {/* Concentric Pulsing Halos */}
            <div className="absolute w-12 h-12 rounded-full bg-purple-500/20 animate-ping pointer-events-none" style={{ animationDuration: '3s' }} />
            <div className="absolute w-11 h-11 rounded-full bg-purple-500/10 animate-pulse pointer-events-none" />
            
            {/* Circular avatar container with purple ring */}
            <div className="w-10 h-10 rounded-full bg-white border-[2.5px] border-purple-600 shadow-[0_6px_20px_rgba(124,58,237,0.28)] overflow-hidden flex items-center justify-center z-10">
              <img 
                src={kavithaImg} 
                alt="Expert" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Direction arrow */}
            <div className="absolute -bottom-1 bg-purple-600 text-white rounded-full p-0.5 shadow-sm border border-white z-20 flex items-center justify-center">
              <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Card - 12px radius, soft diffused shadow */}
      <div className="bg-white rounded-t-[12px] shadow-[0_-12px_40px_rgba(15,23,42,0.06)] border-t border-slate-100/70 p-5 pb-[34px] shrink-0 z-10 text-left">
        {/* Expert Info Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img 
                src={kavithaImg} 
                className="w-[52px] h-[52px] rounded-[12px] object-cover border border-slate-100/85 shadow-[0_4px_12px_rgba(0,0,0,0.05)]" 
              />
              {/* Green status indicator dot on avatar */}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white shadow-sm" />
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-[16px] text-slate-855 leading-none">Kavitha M.</h4>
                <span className="text-[10px] bg-purple-50 text-purple-700 font-semibold px-2 py-0.5 rounded-[12px] border border-purple-100/50">Nurse</span>
              </div>
              <p className="text-[12px] text-slate-455 mt-1.5 font-medium">★ 4.9 · Wound Dressing</p>
            </div>
          </div>

          {/* ETA Card - Made the clear visual focus on the right */}
          <div className="bg-purple-50/75 border border-purple-100/60 rounded-[12px] p-2 px-3 flex flex-col items-end shadow-[0_4px_12px_rgba(124,58,237,0.04)] shrink-0">
            <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest leading-none">ETA</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Clock size={14} className="text-purple-600" strokeWidth={2.5} />
              <span className="text-[16px] font-bold text-purple-750 tracking-tight leading-none">
                {progress > 0.98 ? '0 mins' : Math.max(2, Math.round(18 * (1 - progress)))} mins
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row - Positioned separately with zero chance of overlap */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <a href="tel:123" className="bg-gradient-to-br from-purple-50 to-purple-100/80 border border-purple-200/45 rounded-[12px] py-2.5 flex items-center justify-center gap-2 text-[13px] font-semibold text-purple-750 shadow-[0_4px_12px_rgba(124,58,237,0.04)] hover:shadow-[0_6px_16px_rgba(124,58,237,0.1)] transition-all active:scale-95">
            <Phone size={14} strokeWidth={2.5} />
            <span>Call Expert</span>
          </a>
          <button className="bg-gradient-to-br from-purple-50 to-purple-100/80 border border-purple-200/45 rounded-[12px] py-2.5 flex items-center justify-center gap-2 text-[13px] font-semibold text-purple-750 shadow-[0_4px_12px_rgba(124,58,237,0.04)] hover:shadow-[0_6px_16px_rgba(124,58,237,0.1)] transition-all active:scale-95">
            <MessageCircle size={14} strokeWidth={2.5} />
            <span>Send Message</span>
          </button>
        </div>

        {/* Detailed Stepper Timeline with Timestamps */}
        <h4 className="text-[10px] font-bold uppercase text-purple-400 tracking-wider mb-4">Booking Status</h4>
        <div className="flex items-center justify-between relative px-2.5">
          {/* Stepper bar background */}
          <div className="absolute top-[10px] left-[24px] right-[24px] h-[4px] bg-slate-100 -z-10 rounded-full" />
          {/* Active stepper bar fill */}
          <div 
            className="absolute top-[10px] left-[24px] h-[4px] bg-purple-600 -z-10 transition-all duration-300 rounded-full shadow-[0_1px_4px_rgba(124,58,237,0.15)]" 
            style={{ 
              width: `${
                currentStep === 0 ? '0%' : 
                currentStep === 1 ? '33%' : 
                currentStep === 2 ? '66%' : '100%'
              }` 
            }}
          />
          
          {[
            { label: 'Confirmed', time: '5:40 PM', step: 0 },
            { label: 'On the way', time: '5:45 PM', step: 1 },
            { label: 'Arrived', time: '5:58 PM', step: 2 },
            { label: 'In progress', time: '6:00 PM', step: 3 }
          ].map((item) => {
            const isActive = currentStep >= item.step;
            const isCurrent = currentStep === item.step;

            return (
              <div key={item.label} className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-[12px] flex items-center justify-center border-2 transition-all duration-200 relative ${
                  isCurrent 
                    ? 'bg-white border-purple-600 shadow-[0_0_12px_rgba(124,58,237,0.45)] scale-110'
                    : isActive
                      ? 'bg-purple-600 border-purple-600 shadow-[0_3px_8px_rgba(124,58,237,0.35)]'
                      : 'bg-white border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.01)]'
                }`}>
                  {isCurrent && (
                    <>
                      {/* Animated outer glow ring */}
                      <span className="absolute inset-0 rounded-full border border-purple-400 animate-ping opacity-75" />
                      <div className="w-[10px] h-[10px] rounded-full bg-purple-600" />
                    </>
                  )}
                  {isActive && !isCurrent && <Check size={11} strokeWidth={4} className="text-white" />}
                </div>
                <span className={`text-[10.5px] mt-2.5 font-medium text-center transition-colors ${
                  isCurrent 
                    ? 'text-purple-700 font-semibold' 
                    : isActive 
                      ? 'text-slate-750' 
                      : 'text-slate-400'
                }`}>
                  {item.label}
                </span>
                {/* Simulated Timestamp */}
                <span className={`text-[8.5px] font-semibold mt-1 text-center transition-colors ${
                  isCurrent 
                    ? 'text-purple-500' 
                    : isActive 
                      ? 'text-slate-505' 
                      : 'text-slate-350'
                }`}>
                  {item.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

// 14. Active Care Roster
export const ActiveCareScreen = ({ onBack }) => {
  return (
    <motion.div className="flex-1 bg-transparent flex flex-col overflow-y-auto hide-scrollbar" {...pageTransition}>
      <TopNavigation onBack={onBack} />
      <div className="px-[20px] pt-[12px] pb-[80px]">
        <h1 className="text-heading-1 text-[var(--text-primary)]">Active care</h1>
        <p className="text-body-small text-[var(--text-secondary)] mt-1 mb-[32px]">Kavitha has been with your family for 3 days.</p>
        
        <h3 className="text-body-med font-semibold text-[var(--text-primary)] mb-[16px]">Today, Thu 26 Jun</h3>
        <div className="flex flex-col gap-[16px] mb-[32px]">
          {[
            { time: '8:00 AM', task: 'Morning medication', status: 'done' },
            { time: '10:00 AM', task: 'Physiotherapy exercises', status: 'done' },
            { time: '12:00 PM', task: 'Bathing & grooming', status: 'active' },
            { time: '2:00 PM', task: 'Afternoon meal', status: 'upcoming' },
            { time: '6:00 PM', task: 'Evening walk', status: 'upcoming' }
          ].map((item, idx) => (
            <div key={idx} className="flex">
              <div className="flex flex-col items-center mr-4 w-[16px]">
                <div className={`w-[8px] h-[8px] rounded-full shrink-0 ${item.status === 'done' ? 'bg-[var(--success)]' : item.status === 'active' ? 'bg-[var(--accent)] shadow-[0_0_0_3px_var(--accent-surface)]' : 'bg-[var(--border)]'}`} />
                {idx < 4 && <div className={`flex-1 w-[2px] mt-2 mb-[-8px] ${item.status === 'done' ? 'bg-[var(--success)]' : 'bg-[var(--border)]'}`} />}
              </div>
              <div className="flex-1 bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] p-[12px] flex items-center justify-between">
                <div>
                  <div className="text-caption text-[var(--text-tertiary)] mb-0.5">{item.time}</div>
                  <div className="text-body-med text-[var(--text-primary)]">{item.task}</div>
                </div>
                {item.status === 'done' && (
                  <div className="bg-[var(--success-surface)] text-[var(--success)] px-[8px] py-[2px] rounded-[var(--radius-pill)] flex items-center text-micro font-semibold">
                    <Check size={10} className="mr-1" strokeWidth={3} /> Done
                  </div>
                )}
                {item.status === 'active' && (
                  <div className="bg-[var(--accent-surface)] text-[var(--accent)] px-[8px] py-[2px] rounded-[var(--radius-pill)] text-micro font-semibold">
                    In progress
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-[12px] mb-[24px]">
           <div className="bg-[var(--bg-secondary)] rounded-[var(--radius-md)] p-[12px] flex flex-col items-center">
             <div className="text-heading-2 text-[var(--text-primary)] mb-1">120/80</div>
             <div className="text-caption text-[var(--text-tertiary)]">Blood Pressure</div>
           </div>
           <div className="bg-[var(--bg-secondary)] rounded-[var(--radius-md)] p-[12px] flex flex-col items-center">
             <div className="text-heading-2 text-[var(--text-primary)] mb-1">98%</div>
             <div className="text-caption text-[var(--text-tertiary)]">SpO₂</div>
           </div>
        </div>
        
        <div className="bg-[var(--bg-secondary)] rounded-[var(--radius-md)] p-[14px]">
          <div className="text-body-small font-semibold text-[var(--text-secondary)] mb-2">Kavitha's note:</div>
          <div className="text-body-small text-[var(--text-primary)] italic">"Patient slept well last night. Morning exercises completed successfully with minimal pain reported."</div>
        </div>
      </div>
    </motion.div>
  );
};

// 15. Booking History
export const HistoryScreen = ({ onBack }) => {
  const [tab, setTab] = useState('active');

  return (
    <div className="flex-1 bg-white flex flex-col overflow-y-auto hide-scrollbar">
      <div className="pt-[36px] px-[20px] pb-[16px] border-b border-[var(--border)] bg-[var(--bg-subtle)]/85 backdrop-blur-md sticky top-0 z-10 text-left">
        <div className="flex items-center gap-3 mb-[16px] pt-2">
          {onBack && (
            <button 
              onClick={onBack} 
              className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>
          )}
          <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight">Bookings</h1>
        </div>
        <div className="flex gap-2">
           <Chip selected={tab === 'active'} onClick={() => setTab('active')}>Active</Chip>
           <Chip selected={tab === 'past'} onClick={() => setTab('past')}>Past</Chip>
        </div>
      </div>
      
      <div className="p-[20px] pb-[100px]">
        {tab === 'active' ? (
           <Card className="p-[16px] mb-3">
             <div className="flex justify-between items-start mb-[12px]">
               <span className="text-body-med font-semibold text-[var(--text-primary)]">Elderly Care</span>
               <span className="text-body-small text-[var(--text-tertiary)]">Today, 10:00 AM</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="text-body-small text-[var(--text-secondary)]">Kavitha M.</span>
               <div className="bg-[var(--accent-surface)] text-[var(--accent)] px-[10px] py-[4px] rounded-[var(--radius-pill)] text-micro font-semibold">
                 In progress
               </div>
             </div>
           </Card>
        ) : (
          <div className="flex flex-col gap-3">
            <Card className="p-[16px]">
               <div className="flex justify-between items-start mb-[12px]">
                 <span className="text-body-med font-semibold text-[var(--text-primary)]">Physiotherapy</span>
                 <span className="text-body-small text-[var(--text-tertiary)]">12 May 2026</span>
               </div>
               <div className="flex justify-between items-center mb-[12px]">
                 <span className="text-body-small text-[var(--text-secondary)]">Rahul T.</span>
                 <div className="bg-[var(--success-surface)] text-[var(--success)] px-[10px] py-[4px] rounded-[var(--radius-pill)] text-micro font-semibold">
                   Completed
                 </div>
               </div>
               <div className="flex justify-end">
                 <GhostButton className="px-0 py-0 text-[13px]">Rebook</GhostButton>
               </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProfileScreen = ({ onBack, onNavigate, onOpenAddresses }) => {
  const [name, setName] = useState('harsh');
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(name);
  const [activeModal, setActiveModal] = useState(null); // null, 'support', 'offers', 'experts'
  const [currentProfileView, setCurrentProfileView] = useState('profile'); // 'profile' | 'manage-account'
  
  const [supportMsgs, setSupportMsgs] = useState([
    { sender: 'ai', text: 'Hello harsh! How can we assist you today?' }
  ]);
  const [supportInput, setSupportInput] = useState('');

  const handleSendSupport = (e) => {
    e.preventDefault();
    if (!supportInput.trim()) return;
    const userMsg = { sender: 'user', text: supportInput };
    setSupportMsgs(prev => [...prev, userMsg]);
    setSupportInput('');
    
    // Simulate support response
    setTimeout(() => {
      setSupportMsgs(prev => [...prev, {
        sender: 'ai',
        text: 'Thank you for your message. An AVRA support specialist will connect with you in a moment.'
      }]);
    }, 1000);
  };

  const renderModal = () => {
    if (!activeModal) return null;
    
    const closeModal = () => setActiveModal(null);
    let title = '';
    let content = null;
    let customHeader = null;

    if (activeModal === 'support') {
      title = 'Help & Support';
      content = (
        <div className="flex flex-col h-[280px] justify-between">
          <div className="flex-1 overflow-y-auto space-y-2 mb-4 pr-1 hide-scrollbar">
            {supportMsgs.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2.5 rounded-[12px] max-w-[85%] text-body-small text-left ${msg.sender === 'user' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border)]'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendSupport} className="flex gap-2 shrink-0">
            <input 
              type="text" 
              placeholder="Type message..." 
              value={supportInput}
              onChange={(e) => setSupportInput(e.target.value)}
              className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-[12px] px-3 text-body-small text-[var(--text-primary)] outline-none"
            />
            <button type="submit" className="bg-[var(--accent)] text-white font-semibold text-[13px] px-4 py-2.5 rounded-[12px]">Send</button>
          </form>
        </div>
      );
    } else if (activeModal === 'offers') {
      title = 'All Offers';
      content = (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">🎟️</div>
          <h3 className="text-[16px] font-semibold text-slate-850">No Active Offers</h3>
          <p className="text-[12px] text-slate-500 mt-1 font-medium">Keep an eye out for discounts and promotions!</p>
        </div>
      );
    } else if (activeModal === 'experts') {
      title = 'Your Experts';
      content = (
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
          <div className="w-[100px] h-[100px] rounded-[12px] bg-violet-50 border border-violet-100/50 flex items-center justify-center mb-6 text-3xl shadow-sm">
            👥
          </div>
          <h3 className="text-[17px] font-semibold text-slate-800 mb-2 leading-tight">
            All Experts who visited you appear here
          </h3>
          <p className="text-[13px] text-slate-500 mb-6 font-medium">
            Why not make a booking right away?
          </p>
          <PrimaryButton 
            onClick={() => { setActiveModal(null); onBack(); }}
            className="w-full max-w-[200px]"
          >
            Book now
          </PrimaryButton>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 bg-black/40 z-[99] flex items-end justify-center">
        <div className="absolute inset-0" onClick={closeModal} />
        <div className="bg-white w-full rounded-t-[12px] p-5 relative z-[100] max-h-[75%] overflow-y-auto shadow-2xl flex flex-col">
          {customHeader ? customHeader : (
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-[var(--border)]">
              <h3 className="text-heading-3 text-[var(--text-primary)]">{title}</h3>
              <button onClick={closeModal} className="text-slate-500 font-semibold p-1 hover:text-slate-800 text-[13px]">Close</button>
            </div>
          )}
          {content}
        </div>
      </div>
    );
  };

  if (currentProfileView === 'manage-account') {
    return (
      <div className="flex-1 bg-[#F8FAFC] flex flex-col overflow-y-auto hide-scrollbar pb-[100px] relative text-left">
        {/* Header with proper safe-area padding and 12px rounded square back button */}
        <div className="bg-white pt-[36px] pb-3 flex items-center justify-between px-4 border-b border-slate-100 shrink-0 z-10 relative">
          <button 
            onClick={() => setCurrentProfileView('profile')} 
            className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-800 transition-all active:scale-95 shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[17px] font-semibold text-slate-850 mx-auto">Manage Account</h1>
          <div className="w-9" /> {/* Spacer to center title */}
        </div>

        <div className="px-5 mt-5">
          {/* Actions section */}
          <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5 ml-1">
            Actions
          </h3>
          <div className="bg-white rounded-[12px] shadow-[var(--shadow-card)] border border-slate-100/60 overflow-hidden mb-6">
            <div 
              onClick={() => onNavigate('login')}
              className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="w-8 h-8 rounded-[12px] bg-red-50 flex items-center justify-center text-red-500 mr-3.5 shrink-0">
                <LogOut size={16} />
              </div>
              <span className="flex-1 text-[14.5px] font-medium text-red-500">Log out</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>
          </div>

          {/* Policies & Others section */}
          <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5 ml-1">
            Policies & Others
          </h3>
          <div className="bg-white rounded-[12px] shadow-[var(--shadow-card)] border border-slate-100/60 overflow-hidden divide-y divide-slate-100">
            {/* Terms of Use */}
            <div className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mr-3 shrink-0">
                <FileText size={16} />
              </div>
              <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Terms of Use</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>

            {/* Privacy Policy */}
            <div className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mr-3 shrink-0">
                <Shield size={16} />
              </div>
              <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Privacy Policy</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>

            {/* Refund & Cancellation Policy */}
            <div className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mr-3 shrink-0">
                <Info size={16} />
              </div>
              <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Refund & Cancellation Policy</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>

            {/* Manage Data */}
            <div className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 mr-3 shrink-0">
                <Database size={16} />
              </div>
              <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Manage Data</span>
              <ChevronRight size={16} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#F8FAFC] flex flex-col overflow-y-auto hide-scrollbar pb-[100px] relative">
      {/* Header with proper notch-safe padding and 12px back button */}
      <div className="bg-white pt-[36px] pb-3 flex items-center justify-between px-4 border-b border-slate-100 shrink-0 z-10 relative">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-800 transition-all active:scale-95 shrink-0"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-semibold text-slate-850 mx-auto">Profile</h1>
        <div className="w-9" /> {/* Spacer to center title */}
      </div>

      {/* Avatar and Name Section */}
      <div className="flex flex-col items-center py-6 bg-white shrink-0 border-b border-slate-100/40">
        <div className="w-[84px] h-[84px] rounded-[12px] bg-violet-100 border border-purple-150/50 flex items-center justify-center text-[var(--accent)] mb-3 shadow-md">
          <User size={38} className="text-violet-600" strokeWidth={2.5} />
        </div>
        {isEditing ? (
          <div className="flex gap-2 items-center mt-2 px-6 justify-center">
            <input 
              type="text" 
              value={newName} 
              onChange={(e) => setNewName(e.target.value)}
              className="border border-slate-200 bg-white text-[14px] text-slate-800 px-3 py-1.5 rounded-[12px] w-[140px] outline-none font-medium shadow-inner"
              autoFocus
            />
            <button 
              onClick={() => { if (newName.trim()) { setName(newName); } setIsEditing(false); }}
              className="text-xs bg-[var(--accent)] text-white px-3 py-2 rounded-[12px] font-medium shadow-sm"
            >
              Save
            </button>
          </div>
        ) : (
          <div 
            onClick={() => { setIsEditing(true); setNewName(name); }}
            className="flex items-center gap-1 cursor-pointer active:opacity-60 transition-all mt-1 justify-center"
          >
            <span className="text-[20px] font-semibold text-slate-800 tracking-tight">{name}</span>
            <ChevronRight size={16} className="text-slate-400 mt-0.5" />
          </div>
        )}
      </div>

      {/* Grid of Cards (My Bookings, Support) */}
      <div className="px-5 mt-4 grid grid-cols-2 gap-3.5 shrink-0">
        {/* Card 1: My Bookings */}
        <div 
          onClick={() => onNavigate('history')}
          className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100/50 relative cursor-pointer hover:shadow-md active:scale-[0.98] transition-all flex flex-col justify-between h-[110px]"
        >
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600">
              <CalendarIcon size={18} />
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-[14.5px] text-slate-800 leading-tight">My Bookings</h4>
            <p className="text-[11px] text-slate-450 mt-0.5">View all bookings</p>
          </div>
        </div>

        {/* Card 2: Help & Support */}
        <div 
          onClick={() => setActiveModal('support')}
          className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100/50 relative cursor-pointer hover:shadow-md active:scale-[0.98] transition-all flex flex-col justify-between h-[110px]"
        >
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600">
              <HelpCircle size={18} />
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-[14.5px] text-slate-800 leading-tight">Help & Support</h4>
            <p className="text-[11px] text-slate-450 mt-0.5">Get Quick Help</p>
          </div>
        </div>
      </div>

      {/* List items (Manage Account List) */}
      <div className="px-5 mt-6 shrink-0">
        <h3 className="text-[12px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5 ml-1 text-left">
          Manage Account
        </h3>
        <div className="bg-white border border-slate-100/50 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col divide-y divide-slate-100">
          {/* Your Experts */}
          <div 
            onClick={() => setActiveModal('experts')}
            className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <Users size={18} className="text-slate-500 mr-3.5 shrink-0" />
            <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Your Experts</span>
            <ChevronRight size={16} className="text-slate-400" />
          </div>

          {/* Saved Addresses */}
          <div 
            onClick={onOpenAddresses}
            className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <MapPin size={18} className="text-slate-500 mr-3.5 shrink-0" />
            <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Saved Addresses</span>
            <ChevronRight size={16} className="text-slate-400" />
          </div>

          {/* Manage Account */}
          <div 
            onClick={() => setCurrentProfileView('manage-account')}
            className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <Settings size={18} className="text-slate-500 mr-3.5 shrink-0" />
            <span className="flex-1 text-[14.5px] font-semibold text-slate-700 text-left">Manage Account</span>
            <ChevronRight size={16} className="text-slate-400" />
          </div>
        </div>
      </div>

      <div className="text-center text-[12px] font-medium text-slate-400 pb-12 mt-6">
        App version 4.5.1
      </div>

      {renderModal()}
    </div>
  );
};

// One Time Help Detail
export const OneTimeHelpScreen = ({ onBack, onNext }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDateIdx, setSelectedDateIdx] = useState(null);
  const [selectedFrequency, setSelectedFrequency] = useState(null);
  const [activeStep, setActiveStep] = useState(1); // 1: Service, 2: Date, 3: Frequency, 4: Confirmed

  // Generate 7 days starting from today dynamically
  const getDates = () => {
    const dates = [];
    const today = new Date();
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const isToday = i === 0;
      
      dates.push({
        dayName: isToday ? 'Today' : weekdays[d.getDay()],
        dateNum: d.getDate(),
        fullStr: `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`,
        rawDate: d
      });
    }
    return dates;
  };

  const dates = getDates();
  
  const frequencies = [
    'One-time', 
    'Daily', 
    'Weekly', 
    'Custom'
  ];

  const handleConfirm = () => {
    if (activeStep < 4) return;
    onNext({
      service: selectedService === 'injection visit' ? 'Injection Visit' : 'Wound Dressing',
      date: dates[selectedDateIdx].fullStr,
      frequency: selectedFrequency,
      timeSlot: 'Immediate (within 10 mins)'
    });
  };

  const handleStepSelect = (stepNum, val) => {
    if (stepNum === 1) {
      setSelectedService(val);
      setActiveStep(2);
    } else if (stepNum === 2) {
      setSelectedDateIdx(val);
      setActiveStep(3);
    } else if (stepNum === 3) {
      setSelectedFrequency(val);
      setActiveStep(4);
    }
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col h-full overflow-hidden relative" {...pageTransition}>
      {/* Header with proper safe-area padding and 12px back button */}
      <div className="px-6 mb-6 flex items-center shrink-0 pt-10">
        <button 
          onClick={onBack} 
          className="w-9 h-9 bg-slate-50 border border-slate-100/80 hover:bg-purple-50 hover:border-purple-100 rounded-[12px] flex items-center justify-center text-slate-700 transition-all active:scale-95 shrink-0 mr-3"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <h2 className="text-[20px] font-medium text-slate-800">
          Book Care Service
        </h2>
      </div>

      <div className="flex-1 px-5 overflow-y-auto hide-scrollbar pb-[120px] space-y-5 text-left">
        {/* STEP 1 — Select Service */}
        <div className="border-b border-slate-100 pb-4">
          {activeStep === 1 ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="text-[15px] font-medium text-slate-800 mb-3">Select Service</h3>
              <div className="flex gap-4">
                <div 
                  onClick={() => handleStepSelect(1, 'injection visit')}
                  className={`flex-1 bg-slate-50 border-[1.5px] rounded-[12px] p-[18px] flex flex-col items-center justify-center transition-all cursor-pointer hover:border-purple-200 active:scale-95 ${
                    selectedService === 'injection visit' ? 'border-[var(--accent)] bg-purple-50/40 text-[var(--accent)]' : 'border-transparent text-slate-600'
                  }`}
                >
                  <svg className="w-8 h-8 text-purple-600 mb-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m18 2 4 4" />
                    <path d="m17 7 3-3" />
                    <path d="M19 9 8.7 19.3c-.2.2-.5.3-.7.3H5v-3c0-.3.1-.5.3-.7L15 5.7" />
                    <path d="m9 11 3 3" />
                    <path d="m5 19-3 3" />
                    <path d="m14 16 1.25-1.25" />
                    <path d="m11.5 13.5 1.25-1.25" />
                    <path d="m9 11 1.25-1.25" />
                    <path d="m6.5 8.5 1.25-1.25" />
                    <path d="m14 10 4 4" />
                  </svg>
                  <span className="text-[13.5px] font-medium mt-1">Injection Visit</span>
                </div>
                <div 
                  onClick={() => handleStepSelect(1, 'wound dressing')}
                  className={`flex-1 bg-slate-50 border-[1.5px] rounded-[12px] p-[18px] flex flex-col items-center justify-center transition-all cursor-pointer hover:border-purple-200 active:scale-95 ${
                    selectedService === 'wound dressing' ? 'border-[var(--accent)] bg-purple-50/40 text-[var(--accent)]' : 'border-transparent text-slate-600'
                  }`}
                >
                  <svg className="w-8 h-8 text-purple-600 mb-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.93" y="9.29" width="18" height="6.5" rx="3" transform="rotate(-45 11.93 12.54)" />
                    <circle cx="10.5" cy="11.5" r="0.75" fill="currentColor" />
                    <circle cx="13.5" cy="11.5" r="0.75" fill="currentColor" />
                    <circle cx="10.5" cy="13.5" r="0.75" fill="currentColor" />
                    <circle cx="13.5" cy="13.5" r="0.75" fill="currentColor" />
                  </svg>
                  <span className="text-[13.5px] font-medium mt-1">Wound Dressing</span>
                </div>
              </div>
            </div>
          ) : (
            /* Collapsed Summary Step 1 */
            <div className="flex justify-between items-center py-2 animate-in fade-in duration-200">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Service</span>
                <span className="text-[14px] font-medium text-slate-700 mt-0.5 block capitalize">
                  {selectedService === 'injection visit' ? 'Injection Visit' : 'Wound Dressing'}
                </span>
              </div>
              <button 
                onClick={() => setActiveStep(1)}
                className="text-[12px] font-semibold text-[var(--accent)] hover:underline px-2 py-1 rounded-[12px] hover:bg-purple-50 transition-colors"
              >
                Change
              </button>
            </div>
          )}
        </div>

        {/* STEP 2 — Select Date */}
        {activeStep >= 2 && (
          <div className="border-b border-slate-100 pb-4">
            {activeStep === 2 ? (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden"
              >
                <h3 className="text-[15px] font-medium text-slate-850 mb-3">Select Date</h3>
                <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-2 mx-[-10px] px-[10px]">
                  {dates.map((d, i) => (
                    <div 
                      key={i}
                      onClick={() => handleStepSelect(2, i)}
                      className={`w-[58px] h-[68px] rounded-[12px] flex flex-col items-center justify-center shrink-0 cursor-pointer transition-colors ${
                        selectedDateIdx === i 
                          ? 'bg-[var(--accent)] text-white shadow-md shadow-purple-200' 
                          : 'bg-slate-50 border border-slate-100 text-slate-705 hover:border-purple-202'
                      }`}
                    >
                      <span className={`text-[10px] font-medium ${selectedDateIdx === i ? 'text-white/85' : 'text-slate-455'}`}>{d.dayName}</span>
                      <span className="text-[18px] font-semibold leading-none mt-1.5">{d.dateNum}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Collapsed Summary Step 2 */
              <div className="flex justify-between items-center py-2 animate-in fade-in duration-200">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Date</span>
                  <span className="text-[14px] font-medium text-slate-700 mt-0.5 block">
                    {dates[selectedDateIdx]?.fullStr}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveStep(2)}
                  className="text-[12px] font-semibold text-[var(--accent)] hover:underline px-2 py-1 rounded-[12px] hover:bg-purple-50 transition-colors"
                >
                  Change
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3 — Select Frequency */}
        {activeStep >= 3 && (
          <div className="pb-4">
            {activeStep === 3 ? (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden"
              >
                <h3 className="text-[15px] font-medium text-slate-850 mb-3">Select Frequency</h3>
                <div className="flex flex-wrap gap-2.5">
                  {frequencies.map(freq => (
                    <button
                      key={freq}
                      onClick={() => handleStepSelect(3, freq)}
                      className={`border-[1.5px] rounded-[12px] px-[16px] py-[10px] text-[13px] font-medium transition-all shrink-0 duration-150 ${
                        selectedFrequency === freq 
                          ? 'bg-purple-50/65 border-[var(--accent)] text-[var(--accent)] font-semibold' 
                          : 'bg-slate-50 border-slate-105 text-slate-600 hover:border-purple-202'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Collapsed Summary Step 3 */
              <div className="flex justify-between items-center py-2 animate-in fade-in duration-200">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Frequency</span>
                  <span className="text-[14px] font-medium text-slate-700 mt-0.5 block">
                    {selectedFrequency}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveStep(3)}
                  className="text-[12px] font-semibold text-[var(--accent)] hover:underline px-2 py-1 rounded-[12px] hover:bg-purple-50 transition-colors"
                >
                  Change
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Button Fixed Card */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-[16px_20px_34px] z-10 w-full">
        <button 
          disabled={activeStep < 4}
          onClick={handleConfirm}
          className={`w-full h-[52px] rounded-[12px] text-[15.5px] font-semibold tracking-wide shadow-md active:scale-[0.98] transition-all flex items-center justify-center ${
            activeStep === 4 
              ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
          }`}
        >
          Confirm Booking
        </button>
      </div>
    </motion.div>
  );
};

