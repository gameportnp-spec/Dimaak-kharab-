export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlightLabel: string;
  highlightValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  ctaLabel: string;
  ctaTarget: string;
  screenshot: string;
  screenshotAlt: string;
  accentBg: string;
  sceneType: 'quiz' | 'arcade' | 'wallet' | 'saturday';
}

export interface ScreenshotItem {
  id: string;
  index: number;
  title: string;
  screenName: string;
  category: 'quiz' | 'arcade' | 'wallet' | 'profile';
  categoryLabel: string;
  image: string;
  summary: string;
  details: string[];
  keyHighlights: { label: string; value: string }[];
}

export interface GameModeItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  iconType:
    | 'quiz'
    | 'wheel'
    | 'library'
    | 'spotter'
    | 'target'
    | 'bricks'
    | 'tile'
    | 'word'
    | 'arrow'
    | 'plane'
    | 'squad'
    | 'plinko'
    | 'slots';
  tint: string;
  ruleNote: string;
}

export const SUPPORT_EMAIL = 'dimaakkharab01@gmail.com';
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9l3pqFHWqAPPxHBO2E';
export const WHATSAPP_QR_IMAGE = '/images/whatsapp-qr.png';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'live-quiz',
    eyebrow: 'Nepali Live TV-Style Quiz Arena',
    title: 'Play Live Nepali Quizzes & 2D Arcade Games',
    subtitle:
      'Step into Dimaag Kharab for real-time TV-style quiz rounds, accuracy streaks, and 13 smooth 2D mini-games built for daily fun and rewards.',
    highlightLabel: 'Conversion Rate',
    highlightValue: '100 Coins = Rs. 1',
    secondaryLabel: 'Referral Bonus',
    secondaryValue: '+100 Coins & 12% Share',
    ctaLabel: 'Download App',
    ctaTarget: '#download',
    screenshot: '/images/screen-1.png',
    screenshotAlt: 'Dimaag Kharab Live Quiz Arena splash screen',
    accentBg: 'from-[#0B1E4B] via-[#132B6B] to-[#1D4ED8]',
    sceneType: 'quiz',
  },
  {
    id: 'saturday-boost',
    eyebrow: 'Every Saturday · 10 AM – 5 PM',
    title: 'Home Dashboard, Referrals & Weekly Saturday Boost',
    subtitle:
      'Track Best Score, Games Played, and Accuracy at a glance, earn +100 Coins + 12% payout share from invites, and enjoy Saturday server boosts.',
    highlightLabel: 'Weekly Event',
    highlightValue: 'Saturdays 10 AM–5 PM',
    secondaryLabel: 'Referral Share',
    secondaryValue: '+100 Coins & 12%',
    ctaLabel: 'Explore App Info',
    ctaTarget: '#app-info',
    screenshot: '/images/screen-2.png',
    screenshotAlt: 'Dimaag Kharab Home dashboard with Saturday Update banner',
    accentBg: 'from-[#0F1B3D] via-[#1D357A] to-[#1E40AF]',
    sceneType: 'saturday',
  },
  {
    id: 'whatsapp-and-picker',
    eyebrow: 'Official Channel & 2D Game Hub',
    title: 'Join WhatsApp Drops & Pick Your Favorite 2D Game',
    subtitle:
      'Get free gift vouchers via the WhatsApp Channel and jump into Quiz Library, Spotter ∞, Target Match, Bricks 2D, and Tile Club with 2D Rules.',
    highlightLabel: 'Live Hub',
    highlightValue: '2D Rules & Counts',
    secondaryLabel: 'Community',
    secondaryValue: 'Free Gift Vouchers',
    ctaLabel: 'Join WhatsApp Channel',
    ctaTarget: '#whatsapp',
    screenshot: '/images/screen-3.png',
    screenshotAlt: 'Dimaag Kharab WhatsApp Channel and Game & Quiz picker screen',
    accentBg: 'from-[#0B2239] via-[#12355B] to-[#1D4ED8]',
    sceneType: 'arcade',
  },
  {
    id: 'spin-wheel',
    eyebrow: '3 Free Daily Spins · 5,000 Big Win',
    title: 'Spin the Wheel for Reward & Bonus Coins',
    subtitle:
      'Spin the 12-segment 2D prize wheel for 10 to 500 Reward Coins, up to 400 Bonus Coins, or hit the 5,000 Big Win slice every day.',
    highlightLabel: 'Daily Free Spins',
    highlightValue: '3 Free Wheel / Day',
    secondaryLabel: 'Jackpot Slice',
    secondaryValue: '5,000 Big Win',
    ctaLabel: 'Explore Screenshots',
    ctaTarget: '#screenshots',
    screenshot: '/images/screen-4.png',
    screenshotAlt: 'Spin the Wheel 2D prize wheel screen',
    accentBg: 'from-[#111E42] via-[#1B336B] to-[#0F4C81]',
    sceneType: 'arcade',
  },
  {
    id: 'arcade-lineup',
    eyebrow: 'Hard ∞ Challenges & Physics Arcade',
    title: 'Word Searches, Arrow Puzzle, Plinko & Squad Game',
    subtitle:
      'Test speed and timing in 10×10 Word Searches Explore, precision bow-and-target Arrow Puzzle, Aeroplane Crash, Squad Game, and Plinko.',
    highlightLabel: 'Word Grid',
    highlightValue: '10×10 Hard Mode',
    secondaryLabel: 'Physics Play',
    secondaryValue: 'Plinko & Crash',
    ctaLabel: 'See All 13 Games',
    ctaTarget: '#screenshots',
    screenshot: '/images/screen-5.png',
    screenshotAlt: 'Dimaag Kharab 2D arcade lineup screen',
    accentBg: 'from-[#0B1E4B] via-[#1B336B] to-[#1E40AF]',
    sceneType: 'arcade',
  },
  {
    id: 'slots-777',
    eyebrow: '6 Free Spins Every Hour',
    title: '777 Real Casino Slots & Lifeline Progress',
    subtitle:
      'Match 3 reels along the payline to win up to 10K Reward Coins or Bonus Coins, with 6 hourly free spins and a 10-step Lifeline Progress bar.',
    highlightLabel: 'Hourly Spins',
    highlightValue: '6 Free Spins / Hr',
    secondaryLabel: '3-Match Top Prize',
    secondaryValue: '10K Reward Coins',
    ctaLabel: 'View Slot Details',
    ctaTarget: '#screenshots',
    screenshot: '/images/screen-6.png',
    screenshotAlt: '777 Real Casino Slots 3-reel machine screen',
    accentBg: 'from-[#1B1F4B] via-[#1E3A8A] to-[#0F4C81]',
    sceneType: 'arcade',
  },
  {
    id: 'global-rank',
    eyebrow: 'Live Presence · Online & Playing',
    title: 'Climb the Global Rank Leaderboard Podium',
    subtitle:
      'Filter players by Online, Playing, or Offline status and compare rankings across Total Score, Best Score, and Accuracy on the Top 3 podium.',
    highlightLabel: 'Sort Modes',
    highlightValue: 'Total · Best · Acc',
    secondaryLabel: 'Live Status',
    secondaryValue: 'Real-Time Sync',
    ctaLabel: 'Explore Leaderboard',
    ctaTarget: '#screenshots',
    screenshot: '/images/screen-7.png',
    screenshotAlt: 'Dimaag Kharab Global Rank Leaderboard screen',
    accentBg: 'from-[#0B1E4B] via-[#132B6B] to-[#1D4ED8]',
    sceneType: 'quiz',
  },
  {
    id: 'dual-wallet',
    eyebrow: 'Transparent Dual-Coin Economy',
    title: 'Earn Reward Coins & Convert Directly to NPR',
    subtitle:
      'Separate Bonus Coins for 50:50 quiz lifelines and Reward Coins earned from victories and streaks at a clear 100 Coins = Rs. 1 rate.',
    highlightLabel: 'Exchange Rate',
    highlightValue: '100 Coins = Rs. 1',
    secondaryLabel: 'Max Ladder',
    secondaryValue: '100K Coins = Rs. 1K',
    ctaLabel: 'Calculate Coin Value',
    ctaTarget: '#app-info',
    screenshot: '/images/screen-8.png',
    screenshotAlt: 'Dimaag Kharab Coin Wallet and Nepali Rupee conversion chart',
    accentBg: 'from-[#0B2239] via-[#12355B] to-[#164E63]',
    sceneType: 'wallet',
  },
  {
    id: 'topup-withdraw',
    eyebrow: 'QR / Gateway Topup & Fast Payouts',
    title: 'Bonus Coin Topup Packs & Audited Withdrawals',
    subtitle:
      'Pick Bonus Coin packs from Rs. 10 (15 Coins) to Rs. 100 (115 Coins), or withdraw Rs. 30 to Rs. 500 cleanly with a transparent 5% platform fee.',
    highlightLabel: 'Withdraw Range',
    highlightValue: 'Rs. 30 – Rs. 500',
    secondaryLabel: 'Platform Audit',
    secondaryValue: '5% Transparent Fee',
    ctaLabel: 'Check Wallet Math',
    ctaTarget: '#app-info',
    screenshot: '/images/screen-9.png',
    screenshotAlt: 'Topup and Withdrawal Hub screen',
    accentBg: 'from-[#0B2239] via-[#1B336B] to-[#0F4C81]',
    sceneType: 'wallet',
  },
  {
    id: 'profile-security',
    eyebrow: 'Trust Rules & Instant Support',
    title: 'Profile Hub, Live Chat & Fair Play Protection',
    subtitle:
      'Access Unlimited Quiz Library, Live Support Chat, How to Play & Rules, 1× Referral Lock, App Check security, and Language & Theme settings.',
    highlightLabel: 'Security',
    highlightValue: 'Trust & App Check',
    secondaryLabel: 'Help Desk',
    secondaryValue: 'Live Chat & Gmail',
    ctaLabel: 'Contact Support',
    ctaTarget: '#support',
    screenshot: '/images/screen-10.png',
    screenshotAlt: 'Dimaag Kharab Profile, Fair Play Security and Support screen',
    accentBg: 'from-[#0F1B3D] via-[#1D357A] to-[#1E40AF]',
    sceneType: 'saturday',
  },
];

export const APP_CAPABILITIES = [
  {
    index: '01',
    title: 'Nepali Live TV-Style Quiz Arena',
    summary:
      'Answer timed general knowledge and Nepali trivia rounds with 50:50 Bonus Coin lifelines, accuracy tracking, and live online player counts.',
    metric: 'Live Quiz + Unlimited Library',
  },
  {
    index: '02',
    title: '2D Arcade & Physics Mini-Games',
    summary:
      'Play Spin the Wheel, 777 Slots, Plinko, Arrow Puzzle, Aeroplane Crash, Squad Game, Spotter ∞, Target Match, Bricks 2D, and Tile Club in one app.',
    metric: '13 Interactive Modes',
  },
  {
    index: '03',
    title: 'Dual-Coin Wallet & NPR Withdrawals',
    summary:
      'Reward Coins earned from quiz victories and streaks convert at 100 Coins = Rs. 1, with Bonus Coin Topup packs starting from Rs. 10.',
    metric: 'Rs. 30 – Rs. 500 Withdrawals',
  },
  {
    index: '04',
    title: 'Global Rank & Trust Fair Play',
    summary:
      'Track Online, Playing, and Offline rivals across Total Score, Best Score, and Accuracy, protected by 1x Referral Lock and audited 5% fee rules.',
    metric: 'Live Leaderboard Sync',
  },
];

export const WHATSAPP_BENEFITS = [
  {
    title: 'App Update',
    detail: 'Instant APK release notes, Saturday server boost timings, and patch alerts.',
  },
  {
    title: 'Game & Quiz Update',
    detail: 'New 2D arcade launches, high-reward quiz schedules, and leaderboard events.',
  },
  {
    title: 'Free Gift Voucher (Rewards & Bonus)',
    detail: 'Exclusive channel-only Bonus Coin drops and voucher codes for active players.',
  },
  {
    title: 'All New Features Update',
    detail: 'Early previews of upcoming mini-games, wallet gateways, and rule updates.',
  },
];

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'screen-1',
    index: 1,
    title: 'Live Quiz Arena Splash',
    screenName: '01 · Splash & Arena Launch',
    category: 'quiz',
    categoryLabel: 'Quiz & Home',
    image: '/images/screen-1.png',
    summary:
      'Signature navy sunburst launch screen introducing Dimaag Kharab as a Nepali Live TV-Style Quiz & Knowledge Arena.',
    details: [
      'Features the custom embroidered "दिमाग खराब" crest with gears, lightning bolts, and glowing quiz bulb.',
      'Fast 3-step animated onboarding bar transitions directly into the player home dashboard.',
      'Sets the high-contrast deep navy & marquee gold visual identity used across live events.',
    ],
    keyHighlights: [
      { label: 'Mode', value: 'Live Quiz Arena' },
      { label: 'Theme', value: 'TV Quiz Show' },
    ],
  },
  {
    id: 'screen-2',
    index: 2,
    title: 'Home Dashboard & Saturday Upgrade',
    screenName: '02 · Home Hub & Events',
    category: 'quiz',
    categoryLabel: 'Quiz & Home',
    image: '/images/screen-2.png',
    summary:
      'Central player dashboard showing Bonus & Reward Coin balances, Invite Friends banner, Weekly Saturday Upgrade, and personal stats.',
    details: [
      'Displays live Bonus Coins (star badge) and Reward Coins (gold coin badge) in the top bar.',
      'Invite Friends banner offers +100 Coins once per ID plus a 12% payout share via personal referral codes.',
      'Weekly Saturday Upgrade (10 AM – 5 PM) countdown banner highlights server boosts, faster coin sync, and smoother 2D arcade physics.',
      'Quick stat tiles show Best Score, Games Played, and Accuracy % right above the WhatsApp Channel card.',
    ],
    keyHighlights: [
      { label: 'Referral Bonus', value: '+100 Coins + 12%' },
      { label: 'Saturday Boost', value: '10 AM – 5 PM' },
    ],
  },
  {
    id: 'screen-3',
    index: 3,
    title: 'WhatsApp Channel & Game Arcade',
    screenName: '03 · Game & Quiz Picker',
    category: 'arcade',
    categoryLabel: '2D Arcade',
    image: '/images/screen-3.png',
    summary:
      'Dedicated WhatsApp Channel invitation card followed by the 2D Game & Quiz grid with live player counts and 2D Rules guide.',
    details: [
      'WhatsApp Channel block lists 4 instant benefits: App Update, Game & Quiz Update, Free Gift Voucher, and All New Features Update.',
      'Game & Quiz section includes a 2D Rules handbook button and live "playing now" counters on every card.',
      'Highlights Spin the Wheel (3 Free/Day + 30 Bonus Coins), Quiz Library (Unlimited AI & picker), Spotter ∞, Target Match, Bricks 2D, and Tile Club.',
    ],
    keyHighlights: [
      { label: 'Spin Wheel', value: '3 Free / Day' },
      { label: 'Guide', value: '2D Rules Included' },
    ],
  },
  {
    id: 'screen-4',
    index: 4,
    title: 'Spin the Wheel 2D Prize Wheel',
    screenName: '04 · Spin the Wheel',
    category: 'arcade',
    categoryLabel: '2D Arcade',
    image: '/images/screen-4.png',
    summary:
      '12-segment animated 2D prize wheel offering Reward Coins (10, 50, 100, 500), Bonus Coins (50, 100, 400), and a 5,000 BIG WIN.',
    details: [
      'Players receive 3 free spins every 24 hours synced with live server cooldown countdowns.',
      'Extra spins can be unlocked anytime using 30 Bonus Coins with a direct Wallet Topup shortcut when low.',
      'Clear segment breakdown above the wheel lists 5000 BIG, 10·50·100·500 Reward, 50·100·400 Bonus, and 6x Try Again slots.',
    ],
    keyHighlights: [
      { label: 'Jackpot Slice', value: '5,000 Coins' },
      { label: 'Extra Spin', value: '30 Bonus Coins' },
    ],
  },
  {
    id: 'screen-5',
    index: 5,
    title: 'Full 2D Arcade & Puzzle Grid',
    screenName: '05 · Arcade Lineup',
    category: 'arcade',
    categoryLabel: '2D Arcade',
    image: '/images/screen-5.png',
    summary:
      'Expanded 2D game catalog showcasing Live Quiz, Word Searches Explore, Arrow Puzzle, Aeroplane Crash, Squad Game, Plinko, and 777 Slots.',
    details: [
      'Live Quiz launches timed TV-style quiz rounds with active players competing simultaneously.',
      'Hard ∞ challenges include 10x10 Word Searches Explore, precision bow-and-target Arrow Puzzle, and Aeroplane Crash multiplier timing.',
      'Also includes Squad Game shape survival, Plinko peg-drop physics, and 777 Real Casino Slots.',
    ],
    keyHighlights: [
      { label: 'Word Grid', value: '10×10 Hard Mode' },
      { label: 'Physics Games', value: 'Plinko & Arrow' },
    ],
  },
  {
    id: 'screen-6',
    index: 6,
    title: '777 Real Casino Slots',
    screenName: '06 · 777 Slots Machine',
    category: 'arcade',
    categoryLabel: '2D Arcade',
    image: '/images/screen-6.png',
    summary:
      '3-reel 2D slot machine where matching 3 symbols along the payline awards Reward Coins up to 10K or Bonus Coins up to 20.',
    details: [
      'Includes 6 Free Spins every hour tracked via visual green progress bars.',
      '3-Match Reward table awards 10, 50, or 10K Reward Coins and 10, 15, or 20 Bonus Coins.',
      'Built-in Lifeline Progress bar (0/10 to 10/10) unlocks 777 Lifeline Spins using 80 Bonus Coins.',
    ],
    keyHighlights: [
      { label: 'Free Spins', value: '6 Spins / Hour' },
      { label: 'Top Match', value: '10K Reward Coins' },
    ],
  },
  {
    id: 'screen-7',
    index: 7,
    title: 'Global Rank Leaderboard',
    screenName: '07 · Live Rankings',
    category: 'wallet',
    categoryLabel: 'Wallet & Rank',
    image: '/images/screen-7.png',
    summary:
      'Real-time leaderboard displaying player presence (Online, Playing, Offline), personal rank card, and a Top 3 winners podium.',
    details: [
      'Filter players by All, Online, Playing Game/Quiz, or Offline status with a manual refresh trigger.',
      'Sort rankings cleanly across Total Score, Best Score, or Accuracy %.',
      'Highlights "Your Rank" card at the top followed by the #1, #2, #3 podium and full player list.',
    ],
    keyHighlights: [
      { label: 'Sort Tabs', value: 'Total · Best · Acc' },
      { label: 'Status Sync', value: 'Online / Playing' },
    ],
  },
  {
    id: 'screen-8',
    index: 8,
    title: 'Coin Wallet & NPR Value Table',
    screenName: '08 · Coin Wallet',
    category: 'wallet',
    categoryLabel: 'Wallet & Rank',
    image: '/images/screen-8.png',
    summary:
      'Dual-wallet overview distinguishing Bonus Coins from Reward Coins with a transparent Coin-to-Nepali Rupee value reference.',
    details: [
      'Bonus Coins are strictly for 50:50 lifelines and extra arcade spins (added via Wallet Topup).',
      'Reward Coins are earned from quiz victories and accuracy streaks, showing live estimated NPR value (e.g., 2,956 Coins = Rs. 29.56).',
      'Clear conversion ladder maps 100 Coins = 1 Rs all the way up to 100,000 Coins = 1,000 Rs.',
    ],
    keyHighlights: [
      { label: 'Exchange Rate', value: '100 Coins = 1 Rs' },
      { label: 'Tabs', value: 'Wallet & History' },
    ],
  },
  {
    id: 'screen-9',
    index: 9,
    title: 'Topup & Withdrawal Hub',
    screenName: '09 · Deposit & Withdraw',
    category: 'wallet',
    categoryLabel: 'Wallet & Rank',
    image: '/images/screen-9.png',
    summary:
      'Clean Bonus Coin topup pack selector (Rs. 10 to Rs. 100) and Reward Coin withdrawal policy hub with QR/Gateway submission.',
    details: [
      '10 Bonus Topup packs range from Rs. 10 (10 + 5 = 15 Coins) up to Rs. 100 (100 + 15 = 115 Coins).',
      'Simple 3-step topup: Pick pack, pay via QR/Gateway, enter Txn Ref and attach payment screenshot.',
      'Withdrawals range from Rs. 30 (3,000 coins) to Rs. 500 (50,000 coins) with a 5% platform fee and 12% inviter referral bonus.',
    ],
    keyHighlights: [
      { label: 'Topup Packs', value: 'Rs. 10 – Rs. 100' },
      { label: 'Withdrawal Fee', value: '5% Audited' },
    ],
  },
  {
    id: 'screen-10',
    index: 10,
    title: 'Profile, Support & Fair Play Security',
    screenName: '10 · Profile & Rules',
    category: 'profile',
    categoryLabel: 'Profile & Rules',
    image: '/images/screen-10.png',
    summary:
      'Account hub with Quiz Library access, Live Support Chat, Message Admin, How to Play & Rules, Saturday Mode, and Fair Play auditing.',
    details: [
      'Direct one-tap access to Quiz Library (Unlimited), Live Support Chat (Instant Help), and Message Admin · Help & Support.',
      'Dedicated How to Play & Rules and Saturday Update Mode, Help & About documentation inside the app.',
      'Privacy & Security Details highlight Trust Firestore rules, App Check, 1x Referral Lock, 5% Fee Audited, and Language & Theme switcher.',
    ],
    keyHighlights: [
      { label: 'Security', value: 'Trust & App Check' },
      { label: 'Support', value: 'Live Chat + Admin' },
    ],
  },
];

export const GAME_MODES: GameModeItem[] = [
  {
    id: 'live-quiz',
    name: 'Live Quiz',
    tag: 'TV-Style Arena',
    description: 'Timed Nepali & GK quiz battles with 50:50 lifelines and live accuracy streaks.',
    iconType: 'quiz',
    tint: 'bg-[#EEF4FF] text-[#1D4ED8]',
    ruleNote: 'Bonus Coins unlock 50:50 lifelines',
  },
  {
    id: 'spin-wheel',
    name: 'Spin the Wheel',
    tag: '3 Free / Day',
    description: '12-slice prize wheel with up to 5,000 Big Win, Reward Coins, and Bonus Coins.',
    iconType: 'wheel',
    tint: 'bg-[#FEF3C7] text-[#B45309]',
    ruleNote: 'Extra spin costs 30 Bonus Coins',
  },
  {
    id: 'quiz-library',
    name: 'Quiz Library',
    tag: 'Unlimited Picker',
    description: 'Practice unlimited topic quizzes anytime to sharpen speed and accuracy.',
    iconType: 'library',
    tint: 'bg-[#EFF6FF] text-[#1E40AF]',
    ruleNote: 'Tracks Best Score & Accuracy %',
  },
  {
    id: 'slots-777',
    name: '777 Real Casino Slots',
    tag: '6 Free / Hr',
    description: '3-reel 2D slots with 10K Reward jackpot, Bonus payouts, and Lifeline Progress.',
    iconType: 'slots',
    tint: 'bg-[#FEE2E2] text-[#B91C1C]',
    ruleNote: 'Match 3 reels on the payline',
  },
  {
    id: 'arrow-puzzle',
    name: 'Arrow Puzzle',
    tag: 'Hard · ∞',
    description: 'Calculate bow angle and release timing to strike the moving target bullseye.',
    iconType: 'arrow',
    tint: 'bg-[#EEF2FF] text-[#3730A3]',
    ruleNote: 'Precision 2D trajectory physics',
  },
  {
    id: 'aeroplane-crash',
    name: 'Aeroplane Crash',
    tag: 'Hard · ∞',
    description: 'Climb the multiplier arc across mountain peaks and cash out before the crash.',
    iconType: 'plane',
    tint: 'bg-[#E0F2FE] text-[#0369A1]',
    ruleNote: 'Real-time reaction timing',
  },
  {
    id: 'plinko',
    name: 'Plinko',
    tag: 'Hard · ∞',
    description: 'Drop spheres through 2D peg pyramids into high-value multiplier buckets.',
    iconType: 'plinko',
    tint: 'bg-[#F3E8FF] text-[#6D28D9]',
    ruleNote: 'Multi-row peg bounce physics',
  },
  {
    id: 'squad-game',
    name: 'Squad Game',
    tag: 'Hard · ∞',
    description: 'Circle, triangle, and square survival rounds inspired by classic challenge arenas.',
    iconType: 'squad',
    tint: 'bg-[#FCE7F3] text-[#BE185D]',
    ruleNote: 'Pattern & reflex elimination',
  },
  {
    id: 'word-search',
    name: 'Word Searches Explore',
    tag: '10×10 · Hard',
    description: 'Find hidden words across a dense 10×10 letter grid before the clock runs out.',
    iconType: 'word',
    tint: 'bg-[#ECFDF5] text-[#047857]',
    ruleNote: '10×10 diagonal & straight scan',
  },
  {
    id: 'spotter',
    name: 'Spotter ∞',
    tag: 'Hard · ∞',
    description: 'Inspect twin 2D scenes with a magnifying lens to spot subtle visual differences.',
    iconType: 'spotter',
    tint: 'bg-[#EDE9FE] text-[#5B21B6]',
    ruleNote: 'Visual attention & speed test',
  },
  {
    id: 'target-match',
    name: 'Target Match',
    tag: 'Match · 2D',
    description: 'Flip and pair geometric star and diamond cards under fast 2D card animations.',
    iconType: 'target',
    tint: 'bg-[#FFEDD5] text-[#C2410C]',
    ruleNote: 'Memory pair matching',
  },
  {
    id: 'bricks-2d',
    name: 'Bricks 2D',
    tag: 'Arcade · 2D',
    description: 'Classic paddle-and-ball brick breaker tuned for smooth 2D arcade physics.',
    iconType: 'bricks',
    tint: 'bg-[#E0F2FE] text-[#0284C7]',
    ruleNote: 'Chain combos for bonus points',
  },
  {
    id: 'tile-club',
    name: 'Tile Club',
    tag: 'Puzzle · 2D',
    description: 'Match layered puzzle tiles cleanly to clear boards and climb rank tiers.',
    iconType: 'tile',
    tint: 'bg-[#F0FDF4] text-[#15803D]',
    ruleNote: 'Strategic 3-tile board clearing',
  },
];

export const COIN_CONVERSION_TABLE = [
  { coins: 100, rs: 1 },
  { coins: 500, rs: 5 },
  { coins: 1000, rs: 10 },
  { coins: 5000, rs: 50 },
  { coins: 10000, rs: 100 },
  { coins: 50000, rs: 500 },
  { coins: 100000, rs: 1000 },
];

export const TOPUP_PACKS = [
  { total: 15, base: 10, bonus: 5, rs: 10 },
  { total: 25, base: 20, bonus: 5, rs: 20 },
  { total: 35, base: 30, bonus: 5, rs: 30 },
  { total: 50, base: 40, bonus: 10, rs: 40 },
  { total: 60, base: 50, bonus: 10, rs: 50 },
  { total: 70, base: 60, bonus: 10, rs: 60 },
  { total: 80, base: 70, bonus: 10, rs: 70 },
  { total: 95, base: 80, bonus: 15, rs: 80 },
  { total: 105, base: 90, bonus: 15, rs: 90 },
  { total: 115, base: 100, bonus: 15, rs: 100 },
];
