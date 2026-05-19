export type GameType = 'match_masters' | 'roblox' | 'brawl_stars';

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  amount: string;
  badge?: string;
  type: string; // 'booster' | 'pack' | 'currency' | 'ticket'
  iconName: 'Flame' | 'Coins' | 'Sparkles' | 'Ticket' | 'Trophy' | 'Zap';
  color: string;
}

export interface ClaimLog {
  id: string;
  username: string;
  game: GameType;
  reward: string;
  time: string;
}
