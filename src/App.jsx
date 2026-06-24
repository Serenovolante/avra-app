import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MapPin, MoreHorizontal, Shield, Check } from 'lucide-react';
import { BottomSheet, PrimaryButton, SecondaryButton, StatusBadge } from './components';
import {
  SplashScreen, LoginScreen, OTPScreen, SetupScreen, HomeScreen,
  AIModeSelection, AIChatScreen, AIVoiceScreen, MatchesScreen, ScheduleScreen,
  BookingSummaryScreen, PaymentScreen, ConfirmedScreen, TrackingScreen,
  ActiveCareScreen, HistoryScreen, ProfileScreen, OneTimeHelpScreen, CategoryOptionsScreen,
  SelectCategoryScreen
} from './screens';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedPro, setSelectedPro] = useState(null);
  const [showProDetails, setShowProDetails] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [onetimeDetails, setOnetimeDetails] = useState(null);
  const [bookingType, setBookingType] = useState('instant'); // 'instant' or 'schedule'
  const [bookingFlowEntry, setBookingFlowEntry] = useState(null); // 'category' or 'booking-type'
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  // Address states
  const [addresses, setAddresses] = useState([
    { id: 1, label: 'Home', val: 'Flat 402, Block A, Prestige Heights, Bangalore' },
    { id: 2, label: 'Work', val: 'Vellore Tech Park, 3rd Floor, Bangalore' }
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const handleAddAddress = () => {
    const labels = ['Other', 'Parents', 'Gym', 'Clubhouse'];
    const randomLabel = labels[Math.floor(Math.random() * labels.length)];
    setAddresses([...addresses, {
      id: Date.now(),
      label: randomLabel,
      val: `${Math.floor(Math.random() * 900 + 100)}, Residency Road, Bangalore`
    }]);
  };

  // Helper to determine if we should show the bottom tab nav
  const showBottomNav = ['home', 'bookings', 'services', 'profile', 'active-care'].includes(currentScreen);

  // Navigation Handlers
  const navigateTo = (screen) => {
    setCurrentScreen(screen);
    if (['home', 'bookings', 'services', 'profile'].includes(screen)) {
      setActiveTab(screen);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'bookings') navigateTo('history');
    else if (tab === 'services') navigateTo('setup'); // Just for demo
    else navigateTo(tab);
  };

  const handleProClick = (action, pro) => {
    setSelectedPro(pro);
    if (action === 'book') {
      if (selectedCategory === 'onetime' || bookingType === 'instant') {
        navigateTo('summary');
      } else {
        navigateTo('schedule');
      }
    } else if (action === 'profile') {
      setShowProDetails(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center relative overflow-hidden font-inter">
      {/* Subtle light background decoration */}
      <div className="absolute w-[800px] h-[800px] rounded-full bg-[rgba(124,58,237,0.04)] blur-[80px] pointer-events-none" />

      {/* iPhone 14 Pro Mockup */}
      <div className="relative w-[390px] h-[844px] bg-[#0F172A] rounded-[55px] p-[10px] shadow-2xl shrink-0 z-10 border border-slate-200">
        
        {/* Hardware Buttons */}
        <div className="absolute left-[-3px] top-[120px] w-[3px] h-[32px] bg-slate-700 rounded-l-[2px]" />
        <div className="absolute left-[-3px] top-[170px] w-[3px] h-[64px] bg-slate-700 rounded-l-[2px]" />
        <div className="absolute left-[-3px] top-[245px] w-[3px] h-[64px] bg-slate-700 rounded-l-[2px]" />
        <div className="absolute right-[-3px] top-[200px] w-[3px] h-[96px] bg-slate-700 rounded-r-[2px]" />

        {/* Screen Content */}
        <div className="relative w-full h-full bg-[var(--bg-primary)] text-slate-900 rounded-[48px] overflow-hidden flex flex-col shadow-inner">
          


          {/* Router Area */}
          <div className="flex-1 flex flex-col relative overflow-hidden">
            <AnimatePresence mode="wait">
              {currentScreen === 'splash' && <SplashScreen key="splash" onComplete={() => navigateTo('login')} />}
              {currentScreen === 'login' && <LoginScreen key="login" onNext={() => navigateTo('otp')} />}
              {currentScreen === 'otp' && <OTPScreen key="otp" onBack={() => navigateTo('login')} onNext={() => navigateTo('setup')} />}
              {currentScreen === 'setup' && <SetupScreen key="setup" onBack={() => navigateTo('otp')} onNext={() => navigateTo('home')} />}
              {currentScreen === 'home' && (
                <HomeScreen 
                  key="home" 
                  locationLabel={addresses.find(a => a.id === selectedAddressId)?.label || 'Andheri'}
                  onLocationClick={() => setShowAddressModal(true)}
                  onAIClick={() => navigateTo('ai-mode')} 
                  onCategoryClick={(id) => {
                    setSelectedCategory(id);
                    setBookingFlowEntry('category');
                    if (id === 'onetime') navigateTo('onetime');
                    else navigateTo('category-options');
                  }} 
                  onInstantClick={() => {
                    setBookingFlowEntry('booking-type');
                    setBookingType('instant');
                    navigateTo('select-category');
                  }}
                  onScheduleClick={() => {
                    setBookingFlowEntry('booking-type');
                    setBookingType('schedule');
                    navigateTo('select-category');
                  }}
                  onProfileClick={() => navigateTo('profile')}
                />
              )}
              {currentScreen === 'select-category' && (
                <SelectCategoryScreen 
                  key="select-category"
                  bookingType={bookingType}
                  onBack={() => navigateTo('home')}
                  onSelectCategory={(id) => {
                    setSelectedCategory(id);
                    if (id === 'onetime') {
                      navigateTo('onetime');
                    } else {
                      navigateTo('ai-mode');
                    }
                  }}
                />
              )}
              {currentScreen === 'category-options' && (
                <CategoryOptionsScreen 
                  key="category-options" 
                  category={selectedCategory} 
                  onBack={() => {
                    if (selectedCategory === 'onetime') navigateTo('onetime');
                    else navigateTo('home');
                  }} 
                  onSelectOption={(type) => {
                    setBookingType(type);
                    navigateTo('ai-mode');
                  }} 
                />
              )}
              {currentScreen === 'ai-mode' && (
                <AIModeSelection 
                  key="aimode" 
                  onBack={() => {
                    if (bookingFlowEntry === 'booking-type') {
                      if (selectedCategory === 'onetime') navigateTo('onetime');
                      else navigateTo('select-category');
                    } else {
                      navigateTo('category-options');
                    }
                  }} 
                  onSelectMode={(mode) => navigateTo(`ai-${mode}`)} 
                />
              )}
              {currentScreen === 'ai-chat' && <AIChatScreen key="aichat" onBack={() => navigateTo('ai-mode')} onComplete={() => navigateTo('matches')} />}
              {currentScreen === 'ai-voice' && <AIVoiceScreen key="aivoice" onBack={() => navigateTo('ai-mode')} onComplete={() => navigateTo('matches')} onSwitchToChat={() => navigateTo('ai-chat')} />}
              {currentScreen === 'matches' && <MatchesScreen key="matches" onBack={() => navigateTo('home')} onProClick={handleProClick} />}
              {currentScreen === 'schedule' && <ScheduleScreen key="schedule" pro={selectedPro} onBack={() => navigateTo('matches')} onNext={() => navigateTo('summary')} />}
              {currentScreen === 'summary' && (
                <BookingSummaryScreen 
                  key="summary" 
                  selectedPro={selectedPro}
                  selectedCategory={selectedCategory}
                  onetimeDetails={onetimeDetails}
                  bookingType={bookingType}
                  onBack={() => {
                    if (selectedCategory === 'onetime') navigateTo('onetime');
                    else if (bookingType === 'instant') navigateTo('matches');
                    else navigateTo('schedule');
                  }} 
                  onNext={() => navigateTo('payment')} 
                />
              )}
              {currentScreen === 'payment' && (
                <PaymentScreen 
                  key="payment" 
                  selectedPro={selectedPro}
                  selectedCategory={selectedCategory}
                  onetimeDetails={onetimeDetails}
                  onBack={() => navigateTo('summary')} 
                  onComplete={() => navigateTo('confirmed')} 
                />
              )}
              {currentScreen === 'confirmed' && <ConfirmedScreen key="confirmed" onNext={(page) => navigateTo(page === 'home' ? 'home' : 'tracking')} />}
              {currentScreen === 'tracking' && <TrackingScreen key="tracking" onBack={() => navigateTo('home')} />}
              {currentScreen === 'active-care' && <ActiveCareScreen key="activecare" onBack={() => navigateTo('home')} />}
              {currentScreen === 'history' && <HistoryScreen key="history" onBack={() => navigateTo('profile')} />}
              {currentScreen === 'profile' && (
                <ProfileScreen 
                  key="profile" 
                  onBack={() => navigateTo('home')} 
                  onNavigate={navigateTo} 
                  onOpenAddresses={() => setShowAddressModal(true)}
                />
              )}
              {currentScreen === 'onetime' && (
                <OneTimeHelpScreen 
                  key="onetime" 
                  onBack={() => {
                    if (bookingFlowEntry === 'booking-type') navigateTo('select-category');
                    else navigateTo('home');
                  }} 
                  onNext={(details) => {
                    setOnetimeDetails(details);
                    if (bookingFlowEntry === 'booking-type') {
                      navigateTo('ai-mode');
                    } else {
                      navigateTo('category-options');
                    }
                  }} 
                />
              )}
            </AnimatePresence>
          </div>


          {/* Bottom Sheet for Pro Details */}
          <BottomSheet isOpen={showProDetails} onClose={() => { setShowProDetails(false); setIsPlayingVideo(false); }}>
            {selectedPro && (
              <div className="flex flex-col h-[75vh] relative overflow-hidden text-left bg-[#FAFAFC]">
                {/* Scrollable Details Area */}
                <div className="flex-1 overflow-y-auto hide-scrollbar pb-[100px]">
                  {isPlayingVideo ? (
                    <div className="h-[210px] bg-black relative rounded-b-[16px] overflow-hidden border-b border-slate-200/40 shadow-sm">
                      <video 
                        src="https://assets.mixkit.co/videos/preview/mixkit-holding-hands-of-an-elderly-person-in-bed-42218-large.mp4"
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        muted
                        playsInline
                      />
                      <button 
                        onClick={() => setIsPlayingVideo(false)}
                        className="absolute top-3 right-3 bg-black/60 text-white rounded-[12px] p-1.5 text-[11px] px-3 font-semibold hover:bg-black transition-all active:scale-95 z-10 shadow-md"
                      >
                        Close ✕
                      </button>
                    </div>
                  ) : (
                    <div className="h-[210px] bg-[#111111] relative rounded-b-[16px] overflow-hidden border-b border-slate-200/40 shadow-sm">
                      <img src={selectedPro.image} className="w-full h-full object-cover opacity-60" />
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div 
                           onClick={() => setIsPlayingVideo(true)}
                           className="w-[58px] h-[58px] bg-white/90 backdrop-blur-md rounded-[12px] border border-white/40 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.15)] animate-in fade-in zoom-in duration-200"
                         >
                            <div className="text-[18px] text-purple-650 ml-0.5">▶</div>
                         </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="p-[20px] space-y-5">
                    <div>
                      <h1 className="text-[20px] font-semibold text-[var(--text-primary)] tracking-tight leading-none">{selectedPro.name}</h1>
                      <p className="text-[13.5px] text-[var(--text-secondary)] font-medium mt-2">{selectedPro.role}</p>
                      
                      <div className="flex items-center gap-1.5 mt-2.5">
                        <div className="flex items-center gap-1 bg-amber-50/80 border border-amber-100/50 px-2.5 py-0.5 rounded-[12px] text-[12.5px] font-semibold text-amber-700 shadow-sm">
                          <span className="text-[11px] -mt-[1px]">★</span>
                          {selectedPro.rating.split(' ')[0]}
                        </div>
                        <span className="text-[12.5px] text-[var(--text-secondary)] font-medium">({selectedPro.rating.split(' ')[1].replace(/[()]/g, '')} reviews)</span>
                      </div>
                    </div>
                    
                    {/* Premium Verification Chips */}
                    <div className="flex gap-2.5">
                      <div className="bg-purple-50/60 border border-purple-100/40 rounded-[12px] px-[12px] py-[6px] text-[11.5px] font-semibold text-purple-700 flex items-center gap-1.5 shadow-[0_2px_6px_rgba(124,58,237,0.02)]">
                        <Shield size={12.5} className="text-purple-600 shrink-0" />
                        ID Verified
                      </div>
                      <div className="bg-purple-50/60 border border-purple-100/40 rounded-[12px] px-[12px] py-[6px] text-[11.5px] font-semibold text-purple-700 flex items-center gap-1.5 shadow-[0_2px_6px_rgba(124,58,237,0.02)]">
                        <Check size={12.5} className="text-emerald-500 shrink-0" strokeWidth={3.5} />
                        Background Checked
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-[12px] font-semibold text-slate-400 uppercase tracking-wider mb-2">About</h3>
                      <p className="text-[13.5px] text-[var(--text-secondary)] leading-relaxed font-medium">
                        {selectedPro.bio} Dedicated to providing compassionate care with dignity and respect.
                        <span className="text-[var(--accent)] font-semibold ml-1 cursor-pointer hover:underline">Read more</span>
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-[12px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Details</h3>
                      <div className="bg-white border border-slate-100/60 rounded-[12px] p-4 shadow-sm divide-y divide-slate-50 space-y-2.5">
                        <div className="flex justify-between items-center pb-2.5">
                          <span className="text-[13px] font-semibold text-[var(--text-secondary)]">Experience</span>
                          <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{selectedPro.experience}</span>
                        </div>
                        <div className="flex justify-between items-center py-2.5">
                          <span className="text-[13px] font-semibold text-[var(--text-secondary)]">Location</span>
                          <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{selectedPro.location}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2.5">
                          <span className="text-[13px] font-semibold text-[var(--text-secondary)]">Languages</span>
                          <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">{selectedPro.languages}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Premium Glassmorphic Docked Bottom Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-[16px_20px_32px] bg-white/80 backdrop-blur-md border-t border-slate-150/45 flex items-center justify-between z-20 shadow-[0_-8px_30px_rgba(15,23,42,0.05)]">
                   <div>
                     <div className="text-[11px] text-[var(--text-tertiary)] font-semibold uppercase tracking-wider">Rate</div>
                     <div className="text-[20px] font-bold text-purple-750 tracking-tight mt-0.5">{selectedPro.price}</div>
                   </div>
                   <div className="w-[160px]">
                     <PrimaryButton onClick={() => { setShowProDetails(false); handleProClick('book', selectedPro); }}>Book Now</PrimaryButton>
                   </div>
                </div>
              </div>
            )}
          </BottomSheet>

          {/* Bottom Sheet for Saved Addresses */}
          <BottomSheet isOpen={showAddressModal} onClose={() => setShowAddressModal(false)}>
            <div className="p-5 flex flex-col text-left">
              <div className="flex justify-between items-center mb-5 pb-2 border-b border-slate-100">
                <h3 className="text-[18px] font-semibold text-slate-850">Saved Addresses</h3>
                <button 
                  onClick={handleAddAddress}
                  className="border border-[var(--accent)] text-[var(--accent)] text-[12px] font-semibold px-3.5 py-1.5 rounded-[12px] hover:bg-[var(--accent-light)] active:scale-95 transition-all shrink-0"
                >
                  + Add address
                </button>
              </div>

              <div className="space-y-4">
                <div className="max-h-[320px] overflow-y-auto divide-y divide-slate-100 pr-1 hide-scrollbar">
                  {addresses.map(addr => (
                    <div 
                      key={addr.id} 
                      onClick={() => {
                        setSelectedAddressId(addr.id);
                        setShowAddressModal(false);
                      }}
                      className="py-3.5 flex items-start justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-[38px] h-[38px] rounded-[12px] bg-rose-50 border border-rose-100/55 flex items-center justify-center text-rose-500 shrink-0 mt-0.5">
                          <MapPin size={18} />
                        </div>
                        <div className="text-left flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-[14.5px] text-slate-850">{addr.label}</span>
                            {selectedAddressId === addr.id && (
                              <span className="bg-emerald-50 text-emerald-600 text-[9px] rounded-[12px] border border-emerald-100 px-2 py-0.5 font-semibold tracking-wider uppercase">
                                Selected
                              </span>
                            )}
                          </div>
                          <div className="text-[13px] text-slate-500 mt-1 leading-normal">
                            {addr.val}
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          alert('Options for ' + addr.label); 
                        }}
                        className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors shrink-0"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BottomSheet>
        </div>
      </div>
    </div>
  );
};

export default App;
