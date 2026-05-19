import { useState, useEffect, useRef } from 'react';
import { ClaimLog } from '../types';
import { INITIAL_LOGS, MOCK_USERNAMES, REWARDS } from '../data';
import { ShieldCheck, CheckCircle2, Volume2, VolumeX } from 'lucide-react';

export default function LiveLogs() {
  const [logs, setLogs] = useState<ClaimLog[]>(INITIAL_LOGS);
  const [playSounds, setPlaySounds] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const triggerTickSound = () => {
    if (!playSounds) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(1100, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // Audio context error
    }
  };

  useEffect(() => {
    const games: ('match_masters' | 'roblox' | 'brawl_stars')[] = ['match_masters', 'roblox', 'brawl_stars'];
    
    const interval = setInterval(() => {
      // Pick a random game, randomized username, and randomized reward from REWARDS
      const randomGame = games[Math.floor(Math.random() * games.length)];
      const randomUsername = MOCK_USERNAMES[Math.floor(Math.random() * MOCK_USERNAMES.length)];
      const gameRewards = REWARDS[randomGame];
      const randomReward = gameRewards[Math.floor(Math.random() * gameRewards.length)];
      
      const newLog: ClaimLog = {
        id: Math.random().toString(),
        username: randomUsername,
        game: randomGame,
        reward: `${randomReward.title} (${randomReward.amount})`,
        time: 'Just now'
      };

      triggerTickSound();

      setLogs((prevLogs) => {
        // Keep last 6 logs
        const updated = [newLog, ...prevLogs.slice(0, 5)];
        return updated;
      });
    }, 4500); // Add a new log every 4.5 seconds

    return () => clearInterval(interval);
  }, [playSounds]);

  const getGameLabel = (game: 'match_masters' | 'roblox' | 'brawl_stars') => {
    switch (game) {
      case 'match_masters':
        return { name: 'MATCH MASTERS', color: 'text-[#F27D26] bg-[#F27D26]/10 border-[#F27D26]/30' };
      case 'roblox':
        return { name: 'ROBLOX CATALOG', color: 'text-white bg-white/5 border-white/20' };
      case 'brawl_stars':
        return { name: 'BRAWL STARS', color: 'text-[#F27D26] bg-[#F27D26]/10 border-[#F27D26]/30' };
    }
  };

  return (
    <div id="live-activity-logs" className="bg-[#050505] border border-white/10 rounded-none p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#F27D26]" />
          Loot Activity Logs
        </h3>
        <div className="flex items-center gap-3">
          <button
            id="toggle-audio-btn"
            onClick={() => setPlaySounds(!playSounds)}
            className="text-[10px] text-gray-400 hover:text-white transition-colors flex items-center gap-1 font-mono uppercase bg-[#0b0b0b] border border-white/10 px-2.5 py-1.5 rounded-none cursor-pointer font-bold tracking-wider"
          >
            {playSounds ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#F27D26]" /> AUDIO ON
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-gray-500" /> AUDIO MUTED
              </>
            )}
          </button>
          <span className="flex items-center gap-1 text-[10px] text-[#F27D26] font-mono uppercase font-bold tracking-widest bg-[#F27D26]/10 px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-none bg-[#F27D26] animate-ping shrink-0"></span> LIVE
          </span>
        </div>
      </div>
      
      <p className="text-gray-400 text-xs mb-6">
        Real-time feed showing vouchers, booster packs, and gems successfully unlocked by standard users worldwide.
      </p>

      <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
        {logs.map((log) => {
          const gameMeta = getGameLabel(log.game);
          return (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#0b0b0b] border border-white/5 rounded-none hover:border-white/15 transition-all duration-350 gap-2.5 animate-fade-in"
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-9 h-9 rounded-none bg-neutral-900 border border-white/10 flex items-center justify-center text-gray-400 font-mono text-xs font-black shrink-0">
                  {log.username.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-black text-white tracking-tight">{log.username}</span>
                    <span className={`text-[8px] font-bold px-2 py-0.5 rounded-none border tracking-widest font-mono uppercase ${gameMeta?.color}`}>
                      {gameMeta?.name}
                    </span>
                  </div>
                  <div className="text-xs text-[#F27D26] font-bold mt-1 uppercase tracking-wider">
                    Unlocked {log.reward}
                  </div>
                </div>
              </div>

              <div className="text-right flex sm:flex-col justify-between sm:justify-center items-center sm:items-end gap-2 border-t border-white/5 sm:border-t-0 pt-2 sm:pt-0 font-mono">
                <span className="text-[10px] text-gray-650 uppercase font-bold text-gray-500">{log.time}</span>
                <span className="inline-flex items-center gap-1 text-[9px] font-black text-emerald-400 bg-emerald-950/20 border border-emerald-900/40 px-2 py-0.5 rounded-none uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" /> SYS_VERIFIED 
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
