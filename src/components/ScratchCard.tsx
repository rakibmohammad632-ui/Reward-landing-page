import { useState } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';

interface ScratchTile {
  id: number;
  prize: string;
  isRevealed: boolean;
  gameColor: string;
}

export default function ScratchCard() {
  const [tiles, setTiles] = useState<ScratchTile[]>([
    { id: 1, prize: 'Match Masters: 10 Legendary Boosters', isRevealed: false, gameColor: 'text-white bg-neutral-900 border-white/20' },
    { id: 2, prize: 'Roblox Catalog: 10,000 Robux Card', isRevealed: false, gameColor: 'text-white bg-neutral-900 border-white/20' },
    { id: 3, prize: 'Brawl Stars: 2,000 Gems Pack', isRevealed: false, gameColor: 'text-white bg-neutral-900 border-white/20' },
  ]);

  const [scratchCount, setScratchCount] = useState(0);

  const handleScratch = (id: number) => {
    setTiles((prev) =>
      prev.map((tile) => {
        if (tile.id === id && !tile.isRevealed) {
          setScratchCount((c) => c + 1);
          return { ...tile, isRevealed: true };
        }
        return tile;
      })
    );
  };

  const handleReset = () => {
    setTiles((prev) => prev.map((tile) => ({ ...tile, isRevealed: false })));
    setScratchCount(0);
  };

  const allRevealed = scratchCount === tiles.length;

  return (
    <div id="scratch-game-section" className="bg-[#050505] border border-white/10 rounded-none p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-none blur-2xl pointer-events-none"></div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-none text-white text-xs font-mono mb-3 uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" /> 03 // DIGITAL PACK CARD
        </div>
        <h3 className="text-2xl font-black text-white tracking-tight uppercase">Daily Scratch Rewards</h3>
        <p className="text-gray-400 text-xs mt-1">Scratch and reveal three premium hidden treasures to compile a custom packet.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-6">
        {tiles.map((tile) => (
          <div
            key={tile.id}
            onClick={() => handleScratch(tile.id)}
            className={`h-24 rounded-none relative cursor-pointer overflow-hidden border transition-all duration-300 transform ${
              tile.isRevealed
                ? `border-[#F27D26] ${tile.gameColor} scale-100`
                : 'border-white/15 hover:border-white bg-[#0b0b0b] shadow-lg hover:-translate-y-0.5'
            }`}
          >
            {/* Scratched Revealed View */}
            {tile.isRevealed ? (
              <div className="w-full h-full flex flex-col justify-center items-center p-4 text-center animate-fade-in">
                <span className="text-[9px] font-mono tracking-widest uppercase text-gray-500">CONGRATS! REVEALED PRIZE</span>
                <span className="text-sm font-black text-white mt-1 uppercase tracking-tight">{tile.prize}</span>
                <span className="text-[9px] font-mono text-[#F27D26] mt-1 uppercase font-bold">★ Active Code Synced to Device ★</span>
              </div>
            ) : (
              /* Foil Scratch Overlay View */
              <div 
                className="w-full h-full bg-[#F27D26] flex items-center justify-center p-4"
              >
                {/* Visual sparkles pattern in gold overlay */}
                <div className="absolute inset-0 bg-[#000000]/10 bg-[radial-gradient(#ffffff_1px,transparent_0)] bg-[size:10px_10px] opacity-25"></div>
                
                <div className="text-center z-10">
                  <div className="w-8 h-8 rounded-none bg-black/20 flex items-center justify-center mx-auto mb-1 animate-pulse">
                    <HelpCircle className="w-4 h-4 text-black font-extrabold" />
                  </div>
                  <p className="text-xs font-black text-black uppercase tracking-widest">TAP TO REVEAL</p>
                  <p className="text-[9px] text-black/75 uppercase tracking-wider font-semibold">Scratch mystery area</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {allRevealed ? (
        <div className="text-center animate-fade-in">
          <div className="p-4 bg-[#0b0b0b] border border-[#F27D26]/40 rounded-none mb-6">
            <p className="text-xs text-[#F27D26] font-mono font-bold uppercase tracking-widest">🌟 Full Package Bundle Ready</p>
            <p className="text-[10px] text-gray-400 mt-1.5 leading-relaxed">
              Multi-game premium bundles have been fully compiled and routed to your client configuration node.
            </p>
          </div>
          <a
            id="scratch-claim-offer-btn"
            href="https://omg10.com/4/11030041"
            className="inline-flex w-full py-4 rounded-none font-black text-xs tracking-widest bg-[#F27D26] text-black border-none transition-all active:scale-95 items-center justify-center gap-2 uppercase animate-bounce"
          >
            Claim All Scratched Prizes
          </a>
          <button
            onClick={handleReset}
            className="block mx-auto mt-4 text-gray-500 hover:text-white text-xs font-mono underline hover:no-underline uppercase"
          >
            [RESET CARD FOIL]
          </button>
        </div>
      ) : (
        <p className="text-[10px] text-gray-500 text-center uppercase tracking-wider font-mono">
          Reveal {tiles.length - scratchCount} more mystery areas to bundle awards
        </p>
      )}
    </div>
  );
}
