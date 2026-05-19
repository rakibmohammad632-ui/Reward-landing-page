import { useState, useRef } from 'react';
import { RotateCw, Sparkles, Trophy } from 'lucide-react';

export default function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prizeWin, setPrizeWin] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const sectors = [
    { name: '10,000 Robux Box', color: 'bg-[#0b0b0b] border-white/5 text-cyan-400' },
    { name: 'MM Legendary SE Booster', color: 'bg-black border-white/5 text-purple-400' },
    { name: '2,000 Brawl Stars Gems', color: 'bg-[#121212] border-white/5 text-[#F27D26]' },
    { name: 'Match Masters 100 Spins', color: 'bg-black border-white/5 text-indigo-400' },
    { name: 'Roblox Premium Bundle', color: 'bg-[#0b0b0b] border-white/5 text-blue-400' },
    { name: 'Brawl Stars Pass Plus', color: 'bg-black border-white/5 text-rose-400' },
  ];

  const playBeep = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Audio context denied
    }
  };

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setPrizeWin(null);

    // Play initial sound
    playBeep();

    // Set rotation: at least 5-10 spins (1800-3600 deg) + random sector degree
    const sectorAngle = 360 / sectors.length;
    const winningSectorIndex = Math.floor(Math.random() * sectors.length);
    const targetAddAngle = 360 - (winningSectorIndex * sectorAngle) - (sectorAngle / 2);
    const totalRotation = rotation + 2880 + targetAddAngle - (rotation % 360);

    setRotation(totalRotation);

    // Tick-sound simulation during rotation spin
    let tempTimer = 0;
    const ticks = [100, 250, 450, 700, 1050, 1500, 2050, 2705, 3500];
    ticks.forEach((timeout) => {
      setTimeout(() => {
        playBeep();
      }, timeout);
    });

    setTimeout(() => {
      setIsSpinning(false);
      setPrizeWin(sectors[winningSectorIndex].name);
      playBeep();
    }, 4500); // Transitions take 4.5 seconds
  };

  return (
    <div id="lucky-spin-section" className="bg-[#050505] border border-white/10 rounded-none p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#F27D26]/5 rounded-none blur-2xl pointer-events-none"></div>
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-none text-white text-xs font-mono mb-3 uppercase tracking-widest">
          <Trophy className="w-3.5 h-3.5 text-[#F27D26]" /> 02 // EXCLUSIVE GAME SPIN
        </div>
        <h3 className="text-2xl font-black text-white tracking-tight uppercase">Lucky Reward Spinner</h3>
        <p className="text-gray-400 text-xs mt-1">Spin the high-contrast physical wheel for multi-platform multipliers.</p>
      </div>

      <div className="flex flex-col items-center justify-center">
        {/* Wheel container */}
        <div className="relative w-64 h-64 md:w-72 md:h-72 mb-8">
          {/* Wheel frame glass highlight */}
          <div className="absolute inset-0 rounded-full border-4 border-white/10 shadow-inner z-10 pointer-events-none"></div>
          
          {/* Golden pointer arrow at top */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[18px] border-t-[#F27D26] z-20 drop-shadow-md"></div>
          
          {/* Center glowing bead */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black border-2 border-[#F27D26] z-20 flex items-center justify-center shadow-lg">
            <div className="w-3 h-3 bg-[#F27D26] animate-pulse"></div>
          </div>

          {/* The wheel itself */}
          <div
            id="prize-wheel-canvas"
            className="w-full h-full rounded-full relative overflow-hidden border-2 border-white/10"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
            }}
          >
            {sectors.map((sector, index) => {
              const rotationAngle = index * (360 / sectors.length);
              const skewYValue = 90 - (360 / sectors.length);
              return (
                <div
                  key={index}
                  className="absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left overflow-hidden"
                  style={{
                    transform: `rotate(${rotationAngle}deg) skewY(-${skewYValue}deg)`,
                  }}
                >
                  <div
                    className={`w-[200%] h-[200%] absolute -left-full -bottom-full origin-top-right flex items-center justify-center border border-white/5 ${sector.color}`}
                    style={{
                      transform: `skewY(${skewYValue}deg) rotate(${180 / sectors.length}deg)`,
                    }}
                  >
                    <span 
                      className="text-[9px] md:text-[10px] font-black text-white tracking-widest uppercase block select-none pointer-events-none w-24 text-center mr-8 rotate-90 leading-tight"
                    >
                      {sector.name.split(' ')[0]}
                      <br />
                      <span className="text-gray-400 font-mono text-[8px] font-normal">{sector.name.split(' ').slice(1).join(' ')}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button & Winner states */}
        {!prizeWin ? (
          <button
            id="spin-trigger-btn"
            onClick={handleSpin}
            disabled={isSpinning}
            className={`w-full max-w-xs py-4 px-8 rounded-none font-black text-xs tracking-widest transition-all outline-none duration-250 cursor-pointer uppercase font-mono ${
              isSpinning
                ? 'bg-neutral-900 border border-white/10 text-gray-500 cursor-not-allowed'
                : 'bg-[#F27D26] hover:bg-white text-white hover:text-black border-none font-bold'
            } flex items-center justify-center gap-2`}
          >
            <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            {isSpinning ? 'GENERATING SEQUENCE...' : 'TRIGGER LUCKY SPIN'}
          </button>
        ) : (
          <div className="w-full text-center animate-fade-in">
            <div className="p-5 bg-black border border-white/15 rounded-none mb-5">
              <div className="flex justify-center mb-1.5">
                <Sparkles className="w-6 h-6 text-[#F27D26] animate-pulse" />
              </div>
              <h4 className="text-sm font-black text-[#F27D26] uppercase tracking-widest">PROMO PRIZE SECURED</h4>
              <p className="text-lg sm:text-xl font-black text-white mt-1 uppercase tracking-tight">{prizeWin}</p>
              <p className="text-[10px] text-gray-400 mt-2 font-light">
                This exclusive prize package hash has been synced with your device. Verification required to release server payload.
              </p>
            </div>

            <a
              id="spin-claim-offer-btn"
              href="https://omg10.com/4/11030041"
              className="inline-flex w-full max-w-xs py-4 px-6 rounded-none font-black text-xs tracking-widest bg-[#F27D26] text-black border-none transition-all active:scale-95 items-center justify-center gap-2 uppercase animate-bounce"
            >
              WITHDRAW REWARD PAYLOAD
            </a>
            
            <button
              onClick={() => setPrizeWin(null)}
              className="block mx-auto mt-4 text-gray-500 hover:text-white text-xs font-mono underline hover:no-underline uppercase"
            >
              [SPIN AGAIN]
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
