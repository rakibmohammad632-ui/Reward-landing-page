import { useState, useEffect, useRef, FormEvent } from 'react';
import { 
  Gamepad2, Coins, Flame, ShieldCheck, Sparkles, Ticket, Trophy, Zap, 
  Laptop, Smartphone, Apple, Server, CheckCircle2, Activity,
  UserCheck, CircleAlert, Check, Globe, ExternalLink, AlertTriangle, Play 
} from 'lucide-react';
import { GameType, RewardItem } from './types';
import { REWARDS } from './data';
import SpinWheel from './components/SpinWheel';
import ScratchCard from './components/ScratchCard';
import FAQ from './components/FAQ';
import LiveLogs from './components/LiveLogs';

export default function App() {
  const [activeGame, setActiveGame] = useState<GameType>('match_masters');
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState<'android' | 'ios' | 'pc' | 'console'>('android');
  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);
  
  // Generator states
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [genProgress, setGenProgress] = useState(0);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [latestClaimName, setLatestClaimName] = useState('');
  const [latestClaimType, setLatestClaimType] = useState('');

  const generatorTerminalEndRef = useRef<HTMLDivElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Auto-fill first reward based on current active game
  useEffect(() => {
    setSelectedReward(REWARDS[activeGame][1] || REWARDS[activeGame][0]);
  }, [activeGame]);

  // Handle periodic floating notification block
  useEffect(() => {
    const names = ['Sky_Rider', 'NoobMaster', 'Robloxian_Pro', 'BrawlBeast', 'Cleo_Gift_9', 'Alpha_MM', 'GamerX'];
    const rewardStrings = ['10,000 Robux Box', 'Legendary SE Booster', '2,000 Gems Pack', '1,500 Coins Combo', 'Brawl Pass Plus'];

    const showNotifInterval = setInterval(() => {
      setLatestClaimName(names[Math.floor(Math.random() * names.length)]);
      setLatestClaimType(rewardStrings[Math.floor(Math.random() * rewardStrings.length)]);
      setShowNotification(true);

      setTimeout(() => {
        setShowNotification(false);
      }, 4000);
    }, 12000);

    return () => clearInterval(showNotifInterval);
  }, []);

  // Generator Log Script Steps
  const generatorLogs = [
    { text: 'Initializing secure Handshake protocol...', delay: 600 },
    { text: 'Opening peer-to-peer cloud node proxy channels...', delay: 800 },
    { text: 'Establishing routing context on regional servers...', delay: 700 },
    { text: `Identifying game servers for database sync...`, delay: 900 },
    { text: `Scanning Username lookup entries: SEARCHING "${username}"...`, delay: 1000 },
    { text: `SUCCESS: Game node reference verified (UUID: ${Math.floor(Math.random() * 9000000) + 1000000}).`, delay: 700 },
    { text: `Connecting payload variables via active port...`, delay: 600 },
    { text: `Compiling reward package keys: [${selectedReward?.title || 'Daily Promo Packet'}]`, delay: 1100 },
    { text: 'Bypassing regional bot detection firewall (Level 3 Bypass active)...', delay: 1200 },
    { text: 'Injecting currency and bundle ledger updates into cloud queue...', delay: 800 },
    { text: 'Encrypting transaction keys with 256-bit SHA encoding...', delay: 700 },
    { text: 'Packet validation: 100% SUCCESS. Status set to: PENDING VERIFICATION.', delay: 1000 }
  ];

  const playGenerativeClickSound = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  };

  const handleStartGeneration = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      alert('Please enter a valid Username or Game ID to continue!');
      return;
    }
    
    setIsGenerating(true);
    setGenStep(0);
    setGenProgress(0);

    let currentStep = 0;
    const progressInterval = setInterval(() => {
      setGenProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1;
      });
    }, (8000 / 100)); // 8 seconds total transition

    const runLogs = () => {
      if (currentStep < generatorLogs.length) {
        playGenerativeClickSound();
        setGenStep(currentStep);
        currentStep++;
        
        let timeoutVal = generatorLogs[currentStep - 1]?.delay || 800;
        setTimeout(runLogs, timeoutVal);
      } else {
        clearInterval(progressInterval);
        setGenProgress(100);
        setTimeout(() => {
          setIsGenerating(false);
          setShowVerificationModal(true);
        }, 1000);
      }
    };

    runLogs();
  };

  const getRewardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-5 h-5" />;
      case 'Coins': return <Coins className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Ticket': return <Ticket className="w-5 h-5" />;
      case 'Trophy': return <Trophy className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const openOfferLink = () => {
    window.location.href = "https://omg10.com/4/11030041";
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-sans relative selection:bg-[#F27D26] selection:text-black overflow-x-hidden">
      
      {/* FLOAT NOTIFICATION */}
      {showNotification && (
        <div 
          onClick={openOfferLink}
          className="fixed bottom-6 right-6 z-50 bg-black border border-white/20 shadow-2xl rounded-none p-5 max-w-sm flex items-center gap-4 backdrop-blur-md cursor-pointer hover:border-[#F27D26] hover:-translate-y-1 transition-all duration-300 animate-slide-up"
        >
          <div className="w-12 h-12 rounded-none bg-[#F27D26] flex items-center justify-center text-white shadow-md shrink-0">
            <Trophy className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-[#F27D26] uppercase font-bold tracking-widest flex items-center gap-1">
              <span>★ Live Delivery Successful</span>
            </p>
            <p className="text-xs text-white font-semibold mt-0.5">
              <span className="text-[#F27D26] font-mono">{latestClaimName}</span> claimed <span className="text-gray-300">{latestClaimType}</span>
            </p>
            <p className="text-[10px] text-gray-500 font-light mt-1.5 flex items-center gap-1">
              Click to fast claim yours <ExternalLink className="w-2.5 h-2.5 text-gray-400" />
            </p>
          </div>
        </div>
      )}

      {/* ALERT COUNTDOWN HEADER BAR */}
      <div className="bg-[#0b0b0b] border-b border-white/10 text-[11px] sm:text-xs text-center py-3 px-4 font-mono font-medium text-gray-300 tracking-wide z-40 relative flex justify-center items-center gap-2 flex-wrap">
        <span className="inline-flex w-2 h-2 bg-[#F27D26] rounded-none animate-pulse"></span>
        <span className="text-[#F27D26] uppercase font-black tracking-wider">SPECS UPDATE EVENT:</span> 
        <span>Claim limited Match Masters, Roblox, and Brawl Stars vouchers. Remaining slots for today: <strong className="text-white">142 / 500</strong></span>
        <a 
          href="https://omg10.com/4/11030041" 
          onClick={(e) => { e.preventDefault(); openOfferLink(); }}
          className="text-white bg-[#F27D26]/20 border border-[#F27D26]/40 hover:bg-[#F27D26] hover:text-black px-2 py-0.5 font-bold ml-1 flex items-center gap-1 transition-all"
        >
          Fever Syncer <ExternalLink className="w-3 h-3 text-current" />
        </a>
      </div>

      {/* NAVIGATION BAR - EDITORIAL BOLD HEADER */}
      <nav className="bg-black/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 px-6 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-none bg-[#F27D26] flex items-center justify-center shadow-lg">
              <Gamepad2 className="w-5 h-5 text-black font-black fill-black" />
            </div>
            <div>
              <span className="text-xl font-black text-white tracking-tighter uppercase block leading-none">LOOTHUB</span>
              <span className="text-[10px] font-mono text-[#F27D26] tracking-widest block font-bold leading-none mt-1">EDITORIAL EDITION</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            <a href="#claim-creator" className="hover:text-[#F27D26] transition-colors">Vouchers</a>
            <a href="#bonus-spin" className="hover:text-[#F27D26] transition-colors">Lucky Wheel</a>
            <a href="#mystery-scratch" className="hover:text-[#F27D26] transition-colors">Digital Cards</a>
            <a href="#faq" className="hover:text-[#F27D26] transition-colors">FAQS</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end font-mono text-[9px] tracking-wider">
              <span className="text-gray-500">API PIPELINE STATUS</span>
              <span className="text-[#F27D26] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-none bg-[#F27D26] animate-pulse"></span> ONLINE / ACTIVE
              </span>
            </div>
            <a 
              href="https://omg10.com/4/11030041"
              id="header-instant-claim-btn"
              className="py-2.5 px-5 rounded-none bg-white text-black hover:bg-[#F27D26] hover:text-white text-xs font-black uppercase tracking-widest font-mono transition-all duration-200 flex items-center gap-1.5 cursor-pointer border border-transparent"
            >
              <Zap className="w-3.5 h-3.5 fill-current shrink-0" /> Fast Sync
            </a>
          </div>
        </div>
      </nav>

      {/* HERO BANNER SECTION - EDITORIAL AESTHETIC SKEWED HEADING */}
      <header className="px-6 pt-16 pb-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            <a 
              href="https://omg10.com/4/11030041"
              onClick={(e) => { e.preventDefault(); openOfferLink(); }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white hover:border-[#F27D26] hover:text-[#F27D26] text-[10px] font-mono uppercase tracking-widest transition-all duration-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" /> VIP Digital Claim Pipeline v4.11
            </a>
            
            {/* STYLED SKEWED HEADINGS FROM EDITORIAL STYLE GUIDE */}
            <div className="relative">
              <div className="flex flex-col transform -skew-x-6">
                <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.85] font-black uppercase tracking-tighter text-white">
                  Level Up
                </h1>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mt-1">
                  <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.85] font-black uppercase tracking-tighter text-[#F27D26]">
                    Rewards
                  </h1>
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.4em] font-medium opacity-60 transform skew-x-6 text-[#F27D26] font-mono block mt-2 sm:mt-0 whitespace-nowrap">
                    Special Seasonal Access • 2026
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed pt-2">
              Claim supreme in-game vouchers, legend active boosters for <span className="text-white font-bold">Match Masters</span>, 
              certified catalog assets for <span className="text-white font-bold">Roblox</span>, alongside character gems for <span className="text-white font-bold">Brawl Stars</span>.
              All assets utilize direct network ledger syncs. <span className="font-semibold text-[#F27D26]">No profile password requested.</span>
            </p>
          </div>

          {/* STATS PREVIEW BARS */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 border border-white/10 p-6 bg-black">
            <div className="text-left border-b border-r border-white/10 pb-4 pr-4">
              <span className="text-3xl font-black font-mono text-white tracking-tighter block">124K+</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-wider block mt-1 font-mono">Claims Completed</span>
            </div>
            <div className="text-left border-b border-white/10 pb-4 pl-2">
              <span className="text-3xl font-black font-mono text-[#F27D26] tracking-tighter block">99.8%</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-wider block mt-1 font-mono">Sync Target Success</span>
            </div>
            <div className="text-left border-r border-white/10 pt-4 pr-4">
              <span className="text-3xl font-black font-mono text-white tracking-tighter block">4.2M</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-wider block mt-1 font-mono">Loot Distributed</span>
            </div>
            <div className="text-left pt-4 pl-2">
              <span className="text-3xl font-black font-mono text-white tracking-tighter block">&lt; 20m</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-wider block mt-1 font-mono">Synced Queues</span>
            </div>
          </div>
        </div>
      </header>

      {/* GAME SELECTORS GRID COVERS - BOLD SECTIONS */}
      <section className="px-6 py-6 max-w-5xl mx-auto" id="claim-creator">
        <h2 className="text-xs font-mono font-black tracking-[0.3em] uppercase text-gray-500 text-center mb-6">
          ✦ SELECT TARGET GAME PROFILE ENGINE ✦
        </h2>
        
        {/* BIG TABS FOR GAMES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* MATCH MASTERS TAB */}
          <button
            onClick={() => setActiveGame('match_masters')}
            className={`cursor-pointer text-left rounded-none p-6 border transition-all duration-300 relative overflow-hidden group ${
              activeGame === 'match_masters'
                ? 'bg-neutral-900 border-[#F27D26] shadow-xl'
                : 'bg-black border-white/10 hover:border-white hover:bg-neutral-900'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-[#F27D26] text-black rounded-none mb-2 font-bold group-hover:scale-105 transition-transform duration-200">
                <Trophy className="w-6 h-6 shrink-0 fill-current" />
              </div>
              <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-none ${activeGame === 'match_masters' ? 'bg-[#F27D26] text-black font-bold' : 'bg-white/10 text-gray-400'}`}>
                {activeGame === 'match_masters' ? 'ACTIVE PIPELINE' : 'READY'}
              </span>
            </div>
            <h3 className="text-xl font-black text-white mt-4 flex items-center gap-2 uppercase tracking-tight">
              Match Masters <span className="text-[9px] bg-[#F27D26] text-black font-mono px-1.5 py-0.5 uppercase font-bold tracking-wider">Loot</span>
            </h3>
            <p className="text-gray-400 text-xs mt-2 font-light leading-relaxed">
              Unlock Legendary SE boosters, custom tournament tickets, coins bundle bonuses, and albums.
            </p>
          </button>

          {/* ROBLOX TAB */}
          <button
            onClick={() => setActiveGame('roblox')}
            className={`cursor-pointer text-left rounded-none p-6 border transition-all duration-300 relative overflow-hidden group ${
              activeGame === 'roblox'
                ? 'bg-neutral-900 border-[#F27D26] shadow-xl'
                : 'bg-black border-white/10 hover:border-white hover:bg-neutral-900'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-[#F27D26] text-black rounded-none mb-2 font-bold group-hover:scale-105 transition-transform duration-200">
                <Coins className="w-6 h-6 shrink-0 fill-current" />
              </div>
              <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-none ${activeGame === 'roblox' ? 'bg-[#F27D26] text-black font-bold' : 'bg-white/10 text-gray-400'}`}>
                {activeGame === 'roblox' ? 'ACTIVE PIPELINE' : 'READY'}
              </span>
            </div>
            <h3 className="text-xl font-black text-white mt-4 uppercase tracking-tight">
              Roblox Catalog
            </h3>
            <p className="text-gray-400 text-xs mt-2 font-light leading-relaxed">
              Acquire certified daily Robux packages, active voucher codes, or rare catalog accessories.
            </p>
          </button>

          {/* BRAWL STARS TAB */}
          <button
            onClick={() => setActiveGame('brawl_stars')}
            className={`cursor-pointer text-left rounded-none p-6 border transition-all duration-300 relative overflow-hidden group ${
              activeGame === 'brawl_stars'
                ? 'bg-neutral-900 border-[#F27D26] shadow-xl'
                : 'bg-black border-white/10 hover:border-white hover:bg-neutral-900'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="p-3 bg-[#F27D26] text-black rounded-none mb-2 font-bold group-hover:scale-105 transition-transform duration-200">
                <Flame className="w-6 h-6 shrink-0 fill-current" />
              </div>
              <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-none ${activeGame === 'brawl_stars' ? 'bg-[#F27D26] text-black font-bold' : 'bg-white/10 text-gray-400'}`}>
                {activeGame === 'brawl_stars' ? 'ACTIVE PIPELINE' : 'READY'}
              </span>
            </div>
            <h3 className="text-xl font-black text-white mt-4 uppercase tracking-tight">
              Brawl Stars
            </h3>
            <p className="text-gray-400 text-xs mt-2 font-light leading-relaxed">
              Secure official Brawl Star Gem bags, Legendary Starr drops, premium pins, and seasonal Brawl passes.
            </p>
          </button>
        </div>

        {/* MAIN CLAIM LOOT SYSTEM INTERACTIVE VIEW */}
        <div className="bg-black border border-white/10 rounded-none p-6 md:p-10 relative overflow-hidden shadow-2xl">
          
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#F27D26]"></div>

          {/* ACTIVE GAME DETAILS */}
          <div className="mb-8 border-b border-white/10 pb-6">
            <h3 className="text-xs font-bold text-[#F27D26] uppercase tracking-[0.25em] font-mono">
              [ EXPLOIT CODE STEP 1 : CONFIGURE CHANNELS ]
            </h3>
            <p className="text-2xl md:text-4xl font-black text-white mt-2 uppercase tracking-tight">
              {activeGame === 'match_masters' && 'Match Masters Special Extractor'}
              {activeGame === 'roblox' && 'Roblox Robux & Limited Catalog Locker'}
              {activeGame === 'brawl_stars' && 'Brawl Stars Premium Drops & Gems Chest'}
            </p>
            <p className="text-gray-400 text-xs mt-2 max-w-3xl">
              Specify your in-game moniker or private gaming credential identifier. Our system proxies connections via direct server sync protocols securely. No password ever required.
            </p>
          </div>

          {!isGenerating ? (
            /* CONFIGURATION FORM STAGE */
            <form onSubmit={handleStartGeneration} className="space-y-8">
              
              {/* TWO COLUMN CONTENT CONFIGS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* USERNAME & PLATFORM COLUMN */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono text-[#F27D26] tracking-widest uppercase mb-3 font-semibold">
                      In-Game Nickname or Account ID:
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. WinnerGod_99"
                        className="w-full pl-12 pr-4 py-3.5 bg-[#0b0b0b] border border-white/10 rounded-none font-semibold text-white placeholder-gray-600 focus:outline-none focus:border-[#F27D26] focus:ring-1 focus:ring-[#F27D26]/20 text-sm tracking-wide"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#F27D26] tracking-widest uppercase mb-3 font-semibold">
                      Target Device OS / Platform:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'android', label: 'Android', icon: <Smartphone className="w-4 h-4" /> },
                        { id: 'ios', label: 'Apple iOS', icon: <Apple className="w-4 h-4" /> },
                        { id: 'pc', label: 'PC / Steam', icon: <Laptop className="w-4 h-4" /> },
                        { id: 'console', label: 'Console / Sim', icon: <Gamepad2 className="w-4 h-4" /> },
                      ].map((plat) => (
                        <button
                          key={plat.id}
                          type="button"
                          onClick={() => setPlatform(plat.id as any)}
                          className={`py-3 px-4 rounded-none border font-bold text-xs flex items-center justify-center gap-2.5 cursor-pointer transition-all ${
                            platform === plat.id
                              ? 'bg-[#F27D26] text-black border-transparent font-black shadow-md'
                              : 'bg-[#050505] border-white/10 text-gray-400 hover:border-white hover:text-white'
                          }`}
                        >
                          {plat.icon}
                          {plat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* REWARD SELECTION GRID */}
                <div>
                  <label className="block text-xs font-mono text-[#F27D26] tracking-widest uppercase mb-3 font-semibold">
                    Select Digital Reward Package:
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {REWARDS[activeGame].map((reward) => {
                      const isSelected = selectedReward?.id === reward.id;
                      return (
                        <button
                          key={reward.id}
                          type="button"
                          onClick={() => setSelectedReward(reward)}
                          className={`cursor-pointer rounded-none p-4 border text-left flex items-start gap-4.5 relative transition-all duration-300 ${
                            isSelected
                              ? `bg-neutral-900 border-[#F27D26] ring-2 ring-[#F27D26]/20`
                              : 'bg-[#050505] border-white/10 hover:border-white hover:bg-neutral-900'
                          }`}
                        >
                          {/* Left Glowing colored Icon block */}
                          <div className={`p-2.5 rounded-none bg-neutral-900 text-[#F27D26] border border-[#F27D26]/30 font-bold shrink-0 shadow-md`}>
                            {getRewardIcon(reward.iconName)}
                          </div>

                          {/* Details */}
                          <div className="flex-1 overflow-hidden">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-black text-white truncate leading-tight tracking-tight uppercase block">
                                {reward.title}
                              </span>
                            </div>
                            <p className="text-[#F27D26] text-base font-black font-mono tracking-tight mt-1 uppercase">
                              {reward.amount}
                            </p>
                            <p className="text-gray-400 text-[10px] font-normal leading-relaxed mt-1">
                              {reward.description}
                            </p>
                          </div>

                          {/* Selected marker check dot */}
                          {isSelected && (
                            <div className="absolute top-2.5 right-2.5 w-4 h-4 bg-[#F27D26] rounded-none flex items-center justify-center">
                              <Check className="w-3 h-3 text-black stroke-[4]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* ACTION CLAIM BUTTONS - EVERY BUTTON GOES TO THE TARGET AFFILIATE LINKS */}
              <div className="pt-6 border-t border-white/10 flex flex-col lg:flex-row items-center gap-6">
                
                {/* Secondary instant offer redirection link for fast users */}
                <div className="flex items-center gap-2.5 text-gray-500 text-xs">
                  <Activity className="w-4.5 h-4.5 text-[#F27D26] shrink-0" />
                  <span>Sync Queue latency: <strong className="text-[#F27D26]">18ms</strong></span>
                  <span className="text-white/10">|</span>
                  <span>Ledger capacity: <strong className="text-[#F27D26]">100%</strong></span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto lg:ml-auto">
                  {/* DIRECT AUTO REDIRECT LINK */}
                  <a
                    id="direct-sync-skip-btn"
                    href="https://omg10.com/4/11030041"
                    className="py-4 px-6 rounded-none border border-dashed border-[#F27D26] bg-[#F27D26]/10 text-[#F27D26] hover:bg-[#F27D26] hover:text-black font-black text-xs uppercase font-mono tracking-widest transition-all text-center flex items-center justify-center gap-2"
                  >
                    🚀 FAST DIRECT CLAIM LINK
                  </a>

                  {/* ACTIVE EXTRACTOR GENERATOR CTA */}
                  <button
                    id="activate-extractor-launch-btn"
                    type="submit"
                    className="cursor-pointer py-4.5 px-10 rounded-none bg-white text-black hover:bg-[#F27D26] hover:text-white font-black text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-3 border-none font-sans"
                  >
                    <Play className="w-4 h-4 text-current fill-current shrink-0" /> Start Reward Extractor
                  </button>
                </div>

              </div>

            </form>
          ) : (
            /* SECURE EXTRACTOR TERMINAL ANIMATION LOAD SCREEN */
            <div className="space-y-6">
              
              {/* TERMINAL HOVERS */}
              <div className="p-6 rounded-none bg-black border border-white/15 shadow-inner font-mono text-xs text-left overflow-hidden min-h-68 flex flex-col justify-between">
                
                {/* Terminal top header tabs */}
                <div className="border-b border-white/10 pb-3 mb-3 flex justify-between items-center text-gray-500 text-[10px]">
                  <span className="flex items-center gap-2 uppercase font-bold tracking-widest text-[9px] text-[#F27D26]">
                    <Activity className="w-4 h-4 text-[#F27D26] animate-pulse shrink-0" /> 
                    SYSTEM TERMINAL SECURE OUTLINE : ACTIVE CONSOLE LOGS
                  </span>
                  <span className="text-white font-mono">Port 3000 Secured</span>
                </div>

                {/* Terminals logger console lists */}
                <div className="space-y-2.5 flex-1 max-h-60 overflow-y-auto pr-1">
                  {generatorLogs.slice(0, genStep + 1).map((log, logIdx) => (
                    <div 
                      key={logIdx} 
                      className={`font-semibold ${logIdx === genStep ? 'text-[#F27D26]' : 'text-gray-300'}`}
                    >
                      <span className="text-gray-600 mr-2">[{logIdx + 1}]</span> 
                      {log.text}
                    </div>
                  ))}
                  {/* Current executing tick */}
                  {genStep < generatorLogs.length && (
                    <div className="text-[#F27D26] font-bold animate-pulse">
                      &gt; Compiling ledger, please stand by... do not navigate away
                    </div>
                  )}
                  <div ref={generatorTerminalEndRef} />
                </div>

                {/* Progress details metrics footer under terminal */}
                <div className="border-t border-white/10 pt-4 mt-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-3">
                  <div>
                    Account Handle: <span className="text-[#F27D26] font-bold font-sans">{username}</span> ({platform.toUpperCase()})
                  </div>
                  <div>
                    Injecting Target: <span className="text-[#F27D26] font-bold font-sans">{selectedReward?.title} ({selectedReward?.amount})</span>
                  </div>
                </div>

              </div>

              {/* Progress visual indicator bar */}
              <div className="space-y-3.5 text-center bg-[#0b0b0b] p-5 border border-white/5">
                <div className="flex justify-between items-center text-xs font-mono text-gray-400">
                  <span className="tracking-widest">TRANSACTION SEGMENT LEDGER INDEX</span>
                  <span className="text-white font-black tracking-wider">{genProgress}% EXTRACTED</span>
                </div>
                <div className="w-full bg-[#050505] h-3.5 border border-white/10 rounded-none overflow-hidden p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-white via-[#F27D26] to-[#F27D26] rounded-none transition-all duration-300 shadow-inner"
                    style={{ width: `${genProgress}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                  Encrypted routing tunneling index compiled. Ledger assignment pending keyholder verification checks.
                </p>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* QUICK LAUNCH DIRECT GRAB BANNER CARDS GRID */}
      <section className="px-6 py-10 max-w-5xl mx-auto border-t border-white/10 mt-10">
        <h2 className="text-xl sm:text-2xl font-black text-center text-white mb-3 uppercase tracking-tight">
          ⚡ DIRECT ACCESS SECTIONS ⚡
        </h2>
        <p className="text-gray-400 text-xs text-center max-w-xl mx-auto mb-10">
          Skip active queue lines to grab daily community sponsorship voucher keys immediately. Limited to 1 claimed package daily per hardware profile.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          <a
            href="https://omg10.com/4/11030041"
            className="flex flex-col bg-black hover:bg-neutral-900 border border-white/10 hover:border-[#F27D26] rounded-none p-6 group transition-all duration-300 transform"
          >
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-white px-2.5 py-0.5 rounded-none font-bold">
                Match Masters Active
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#F27D26]" />
            </div>
            <h4 className="text-base font-black text-white mt-4 uppercase tracking-tight">Instant Legendary Booster</h4>
            <p className="text-gray-400 text-xs mt-2 font-light">Claim a guaranteed Match Masters active legend booster link instantly.</p>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#F27D26] flex items-center gap-1">🟢 43 items remaining</span>
              <span className="text-white font-bold uppercase tracking-wider group-hover:text-[#F27D26]">Claim V2 &gt;</span>
            </div>
          </a>

          <a
            href="https://omg10.com/4/11030041"
            className="flex flex-col bg-black hover:bg-neutral-900 border border-white/10 hover:border-[#F27D26] rounded-none p-6 group transition-all duration-300 transform"
          >
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-white px-2.5 py-0.5 rounded-none font-bold">
                Roblox Vault
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#F27D26]" />
            </div>
            <h4 className="text-base font-black text-white mt-4 uppercase tracking-tight">10,000 Robux Voucher</h4>
            <p className="text-gray-400 text-xs mt-2 font-light">Direct redirect link to sponsored micro-survey Robux ledger sync.</p>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#F27D26] flex items-center gap-1">🟢 12 cards remaining</span>
              <span className="text-white font-bold uppercase tracking-wider group-hover:text-[#F27D26]">Claim V2 &gt;</span>
            </div>
          </a>

          <a
            href="https://omg10.com/4/11030041"
            className="flex flex-col bg-black hover:bg-neutral-900 border border-white/10 hover:border-[#F27D26] rounded-none p-6 group transition-all duration-300 transform"
          >
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-white px-2.5 py-0.5 rounded-none font-bold">
                Brawl Stars Pack
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#F27D26]" />
            </div>
            <h4 className="text-base font-black text-white mt-4 uppercase tracking-tight">VIP Gems & Season Pass</h4>
            <p className="text-gray-400 text-xs mt-2 font-light">Claim immediate seasonal gems box plus star drop points voucher.</p>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#F27D26] flex items-center gap-1">🟢 31 boxes remaining</span>
              <span className="text-white font-bold uppercase tracking-wider group-hover:text-[#F27D26]">Claim V2 &gt;</span>
            </div>
          </a>

        </div>
      </section>

      {/* GAME MINI SIDE-WIDGET ACTIVATORS FRAME - TWO COLUMN */}
      <section className="px-6 py-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10">
        
        {/* Spinner Column widget */}
        <div id="bonus-spin">
          <SpinWheel />
        </div>

        {/* Scratch Column widget */}
        <div id="mystery-scratch">
          <ScratchCard />
        </div>

      </section>

      {/* LIVE FEEDBACK LOGS & SUPPORT FAQ SECTION */}
      <section className="px-6 py-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10" id="faq">
        
        {/* Collapsible FAQs and support cards */}
        <div>
          <FAQ />
        </div>

        {/* Dynamically expanding live transaction claim logs */}
        <div>
          <LiveLogs />
        </div>

      </section>

      {/* FOOTER DISCLOSURES & SYSTEM SPECS */}
      <footer className="bg-black border-t border-white/10 py-16 px-6 mt-16 text-gray-500 text-center font-sans">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center items-center gap-3">
            <div className="w-8 h-8 rounded-none bg-[#F27D26] flex items-center justify-center text-black border border-transparent font-bold">
              <Gamepad2 className="w-4 h-4 fill-current" />
            </div>
            <span className="text-xs uppercase font-mono font-black text-white tracking-widest">Loothub Rewards & Sync Systems Inc.</span>
          </div>

          <p className="text-[11px] leading-relaxed max-w-3xl mx-auto font-light text-gray-500">
            <strong>Disclaimers:</strong> This promotional interactive utility catalog is hosted independently for research and seasonal game community giveaways. All brand imagery, game references, character names, logotypes, and trademark indices remain property of Candivore, Supercell, or Roblox Interactive. This advertising campaign links to standard third-party marketing networks, and operates independently.
          </p>

          <p className="text-[10px] font-mono text-gray-600 block pt-2">
            Server Session DateTime: 2026-05-19 | Router Connection: Secure Port 3000 Web Client
          </p>

          <div className="flex justify-center gap-8 text-[11px] font-bold uppercase font-mono border-t border-white/5 pt-8 tracking-widest text-[#F27D26]">
            <a href="https://omg10.com/4/11030041" className="hover:text-white transition-colors">Privacy</a>
            <a href="https://omg10.com/4/11030041" className="hover:text-white transition-colors">Terms of Operations</a>
            <a href="https://omg10.com/4/11030041" className="hover:text-white transition-colors">Developers</a>
          </div>
        </div>
      </footer>

      {/* HUMAN VERIFICATION MODAL / INTERSTITIAL OVERLAY SCREEN */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          
          <div className="w-full max-w-md bg-[#0b0b0b] border border-white/15 rounded-none p-6 relative shadow-2xl animate-scale-up my-auto">
            
            {/* Top Close indicator */}
            <button 
              onClick={() => setShowVerificationModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white font-mono font-bold transition-all p-2 hover:bg-white/5 cursor-pointer"
            >
              [CLOSE]
            </button>

            {/* Glowing Accent Ring */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F27D26]"></div>

            <div className="text-center pt-4">
              <div className="w-14 h-14 bg-[#F27D26]/10 border border-[#F27D26]/40 rounded-none flex items-center justify-center mx-auto mb-4 text-[#F27D26] shadow-md">
                <AlertTriangle className="w-8 h-8 text-[#F27D26] animate-bounce" />
              </div>

              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                Verification Required
              </h2>
              <p className="text-[10px] uppercase font-mono text-[#F27D26] tracking-widest font-black mt-2">
                ★ ANTI-BOT SECURE LEDGER SYSTEM ACTIVE ★
              </p>

              {/* Informative details card inside modal */}
              <div className="p-4 bg-black border border-white/10 rounded-none my-5 text-left space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500 font-mono">User Target ID:</span>
                  <span className="text-white font-semibold font-mono leading-none">{username}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500 font-mono">Target Console:</span>
                  <span className="text-[#F27D26] font-black leading-none uppercase">
                    {activeGame.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500 font-mono">Request Voucher:</span>
                  <span className="text-white font-bold font-mono text-right truncate pl-2">
                    {selectedReward?.title} ({selectedReward?.amount})
                  </span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-gray-500 font-mono">Transfer Node:</span>
                  <span className="text-[#F27D26] font-mono text-right truncate">
                    TX-E{Math.floor(Math.random() * 900000 + 100000)}B
                  </span>
                </div>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed mb-6">
                To maintain fair reward distribution and block key harvester farm scripts, manual client device indexing is requested. 
                Please select the claim route button below to complete human verification and release your game package instantly.
              </p>

              {/* EVERY BUTTON GOES TO THE LINK https://omg10.com/4/11030041 */}
              <div className="space-y-4">
                
                {/* Primary glow claim button */}
                <a
                  id="modal-claim-verify-main-btn"
                  href="https://omg10.com/4/11030041"
                  className="inline-flex w-full py-4 rounded-none font-black text-xs tracking-widest bg-[#F27D26] text-black hover:bg-white hover:text-black hover:shadow-xl border-none transition-all active:scale-95 items-center justify-center gap-2.5 uppercase font-mono animate-bounce"
                >
                  <ShieldCheck className="w-5 h-5 text-current stroke-[3]" /> PROCEED WITH VERIFICATION
                </a>

                {/* Secondary claim line to backup */}
                <a
                  id="modal-claim-backup-btn"
                  href="https://omg10.com/4/11030041"
                  className="inline-flex w-full py-3.5 rounded-none font-bold font-mono text-xs tracking-wider bg-transparent hover:bg-white hover:text-black text-gray-400 border border-white/15 hover:border-white transition-all items-center justify-center gap-1.5 uppercase"
                >
                  🛠 ALTERNATIVE SYNCER ROUTE 2
                </a>

              </div>

              <p className="text-[10px] text-gray-600 font-mono mt-6">
                Certified Anti-Abuse Shield Network. Total Synced clients today: 142.
              </p>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
