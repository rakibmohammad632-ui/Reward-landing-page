import { RewardItem, ClaimLog } from './types';

export const REWARDS: Record<'match_masters' | 'roblox' | 'brawl_stars', RewardItem[]> = {
  match_masters: [
    {
      id: 'mm-booster-legend',
      title: 'Legendary Active Booster',
      description: 'Contains high-tier Legendary Boosters (e.g., UFO, Monkey, Billie).',
      amount: 'Random Selection',
      badge: 'Highly Requested',
      type: 'booster',
      iconName: 'Sparkles',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      id: 'mm-spins-coins',
      title: '1,500 Coins & 50 Spins',
      description: 'Perfect daily combo booster for standard play tables.',
      amount: 'Full Bundle',
      badge: 'Best Value',
      type: 'currency',
      iconName: 'Coins',
      color: 'from-amber-600 to-yellow-500',
    },
    {
      id: 'mm-super-studio',
      title: 'Super Studio Tickets',
      description: 'Exclusive tickets to enter high stakes custom tournaments.',
      amount: '3 Tickets',
      badge: 'Limited Edition',
      type: 'ticket',
      iconName: 'Ticket',
      color: 'from-pink-600 to-rose-500',
    },
    {
      id: 'mm-on-fire',
      title: '1-Hour On Fire Status',
      description: 'Activates continuous multiplier bonus on active winning streaks.',
      amount: '60 Minute Access',
      badge: 'Hot Drop',
      type: 'pack',
      iconName: 'Flame',
      color: 'from-orange-600 to-red-500',
    }
  ],
  roblox: [
    {
      id: 'robux-800',
      title: '800 Robux Voucher',
      description: 'Standard credit key for micro-items and classic gamepasses.',
      amount: '800 Robux',
      badge: 'Instant Delivery',
      type: 'currency',
      iconName: 'Coins',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      id: 'robux-4500',
      title: '4,500 Robux Vault',
      description: 'Unlock top-tier capabilities, VIP server entries, and custom titles.',
      amount: '4,500 Robux',
      badge: 'Most Popular',
      type: 'currency',
      iconName: 'Trophy',
      color: 'from-emerald-600 to-teal-500',
    },
    {
      id: 'robux-10000',
      title: '10,000 Robux Vault',
      description: 'Ultimate catalog absolute luxury access. Limited batch keys left.',
      amount: '10,000 Robux',
      badge: 'Extreme Value',
      type: 'currency',
      iconName: 'Zap',
      color: 'from-indigo-600 to-blue-500',
    },
    {
      id: 'robux-premium-out',
      title: 'Limited Catalog Voucher',
      description: 'Access premium avatars and ultra rare accessory items.',
      amount: 'Legendary Items',
      badge: 'Active Key',
      type: 'booster',
      iconName: 'Sparkles',
      color: 'from-violet-600 to-fuchsia-500',
    }
  ],
  brawl_stars: [
    {
      id: 'bs-gems-170',
      title: '170 Gems Pouch',
      description: 'Allows instant unlock for standard epic brawler items.',
      amount: '170 Gems',
      badge: 'Fast Delivery',
      type: 'currency',
      iconName: 'Coins',
      color: 'from-green-600 to-emerald-500',
    },
    {
      id: 'bs-gems-950',
      title: '950 Gems Treasure Box',
      description: 'Ultimate hoard of green gems to purchase high tier Legendary active skins.',
      amount: '950 Gems',
      badge: 'Most Popular',
      type: 'currency',
      iconName: 'Trophy',
      color: 'from-purple-600 to-fuchsia-500',
    },
    {
      id: 'bs-starr-drops',
      title: '3x Legendary Starr Drops',
      description: 'Interactive instant drops containing elite skins and unlock pins.',
      amount: 'Pack of 3 Drops',
      badge: 'Hot Item',
      type: 'booster',
      iconName: 'Sparkles',
      color: 'from-yellow-600 to-amber-500',
    },
    {
      id: 'bs-pass-plus',
      title: 'Brawl Pass Plus Activation',
      description: 'Provides premium seasonal reward track with automatic level tiers.',
      amount: 'Active Season Key',
      badge: 'Trending',
      type: 'pack',
      iconName: 'Zap',
      color: 'from-red-600 to-orange-500',
    }
  ]
};

// Seed initial log entries
export const INITIAL_LOGS: ClaimLog[] = [
  { id: '1', username: 'SuperSonic_GG', game: 'roblox', reward: '4,500 Robux Voucher', time: '12s ago' },
  { id: '2', username: 'MM_Master9', game: 'match_masters', reward: 'Legendary Active Booster', time: '34s ago' },
  { id: '3', username: 'BrawlStarKing', game: 'brawl_stars', reward: '950 Gems Treasure Box', time: '55s ago' },
  { id: '4', username: 'robloxian_2026', game: 'roblox', reward: '10,000 Robux Vault', time: '1m ago' },
  { id: '5', username: 'CandyCrusher', game: 'match_masters', reward: '1,500 Coins & 50 Spins', time: '2m ago' },
  { id: '6', username: 'ShellyGod_007', game: 'brawl_stars', reward: 'Brawl Pass Plus Activation', time: '2m ago' },
];

export const MOCK_USERNAMES = [
  'GamerX_2026', 'Rex_Brawler', 'MasterMiner', 'MatchMaker99', 'BloxStar', 'RobloxPro_01', 'LeonMain_99',
  'BoosterBoiz', 'DiamondClaimer', 'RubyBrawl', 'CoinMaster_Pro', 'RobuxGiveaway_Me', 'UFO_Booster_King',
  'SupercellFan', 'SpikeSuper_OP', 'RobloxLegend', 'MatchWizard', 'GoldDigger_MM'
];

export const FAQS = [
  {
    k: 'How does the Loot & Reward Hub work?',
    v: 'We secure high volumes of official promotional keys, booster cards, and gift codes from brand sponsorships and event advertising networks. These are pooled together for community distribution. Simply select your game, specify your username, choose your desired rewards pack, and complete the validation step to claim your digital package.'
  },
  {
    k: 'Do I need to disclose my game password?',
    v: 'Absolutely not. We will never ask for your account password, email credentials, or private details. The reward extractor only needs your in-game username or nickname to index the active profile and route the claim packet safely.'
  },
  {
    k: 'What is the standard delivery timeframe for awards?',
    v: 'Most keys and booster drops are synced instantly to the profile database once human verification is cleared. For global items, standard database checks can span a few minutes. If congestion occurs, please repeat the process with a different offer.'
  },
  {
    k: 'Is there a limit to how many items I can request?',
    v: 'To secure equitable distribution and prevent automated scripts from clogging up the distribution, we enforce a strict cap of 1 premium rewards pack per IP address every 24 hours. Normal booster claims and wheel spins are exempt.'
  },
  {
    k: 'Why is user human verification necessary?',
    v: 'We are frequently targeted by bots and farming programs trying to claim thousands of gift cards and boosters to sell on secondary markets. The brief offer verification process proves a real human is using the tool, protecting our system and ensuring rewards find true fans.'
  }
];
