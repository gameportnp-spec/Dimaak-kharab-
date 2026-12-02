import React, { useState } from 'react';
import { motion } from 'motion/react';
import { APP_CAPABILITIES, COIN_CONVERSION_TABLE, TOPUP_PACKS } from '../data/appData';
import { AnimatedGameIcon } from './AnimatedIcons';

export const AppInfoSection: React.FC = () => {
  const [coins, setCoins] = useState<number>(3000);
  const [walletView, setWalletView] = useState<'withdraw' | 'topup'>('withdraw');

  const grossRs = coins / 100;
  const platformFee = grossRs * 0.05;
  const netPayout = grossRs - platformFee;
  const referralShare = grossRs * 0.12;
  const eligibleWithdraw = coins >= 3000 && coins <= 50000;

  return (
    <section id="app-info" className="py-10 sm:py-12 bg-[#F6F8FC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-semibold text-[#1D4ED8]">App Information</div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1E4B] text-balance">
            Built for Nepali Live Quizzes, 2D Arcade Play, and Transparent Coin Rewards
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Dimaag Kharab combines TV-style Nepali trivia with 13 responsive 2D mini-games, live
            player leaderboards, and a dual-coin economy separating Bonus Coins from withdrawable
            Reward Coins.
          </p>
        </div>

        {/* 4 Core App Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {APP_CAPABILITIES.map((item, i) => (
            <motion.article
              key={item.index}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
                    {item.index}.
                  </span>
                  <AnimatedGameIcon
                    type={i === 0 ? 'quiz' : i === 1 ? 'wheel' : i === 2 ? 'slots' : 'library'}
                    className="w-7 h-7"
                  />
                </div>
                <h3 className="font-display text-base font-bold text-[#0B1E4B] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800">
                {item.metric}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Dual-Coin Calculator & Topup Explorer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#1D4ED8]">
                Dual-Coin Economy Explorer
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1E4B]">
                Coin to Nepali Rupee Calculator
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every 100 Reward Coins equal Rs. 1. Withdrawals support Rs. 30 (3,000 coins) up to
                Rs. 500 (50,000 coins) with a 5% platform fee, while Bonus Coins power 50:50
                lifelines and extra spins.
              </p>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl"
              role="tablist"
              aria-label="Wallet mode explorer"
            >
              <button
                type="button"
                role="tab"
                aria-selected={walletView === 'withdraw'}
                onClick={() => setWalletView('withdraw')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  walletView === 'withdraw'
                    ? 'bg-white text-[#0B1E4B] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1E4B]'
                }`}
              >
                Reward Coin Payout
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={walletView === 'topup'}
                onClick={() => setWalletView('topup')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  walletView === 'topup'
                    ? 'bg-white text-[#0B1E4B] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1E4B]'
                }`}
              >
                Bonus Topup Packs
              </button>
            </div>

            {walletView === 'withdraw' ? (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="coin-range" className="font-semibold text-slate-700">
                    Select Reward Coins
                  </label>
                  <span className="font-mono font-bold text-[#1D4ED8] tabular-nums">
                    {coins.toLocaleString()} Coins
                  </span>
                </div>
                <input
                  id="coin-range"
                  type="range"
                  min={100}
                  max={100000}
                  step={100}
                  value={coins}
                  onChange={(e) => setCoins(Number(e.target.value))}
                  className="w-full accent-[#1D4ED8] cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  {[100, 1000, 3000, 10000, 50000, 100000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCoins(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors tabular-nums ${
                        coins === preset
                          ? 'bg-[#0B1E4B] text-white border-[#0B1E4B]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {preset.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-4 border border-slate-200">
                Bonus Coins are strictly for 50:50 quiz lifelines, Spin the Wheel extra spins (-30
                Bonus), and 777 Lifeline Spins (-80 Bonus). Top up inside the app via QR/Gateway
                with your Txn Reference.
              </p>
            )}
          </div>

          {/* Right Panel: Live Output */}
          <div className="lg:col-span-7">
            {walletView === 'withdraw' ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-[#F6F8FC] border border-slate-200 p-4">
                    <div className="text-xs text-slate-500">Gross NPR Value</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-[#0B1E4B] tabular-nums">
                      Rs. {grossRs.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F6F8FC] border border-slate-200 p-4">
                    <div className="text-xs text-slate-500">5% Platform Fee</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-slate-700 tabular-nums">
                      Rs. {platformFee.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#EEF4FF] border border-blue-200 p-4">
                    <div className="text-xs text-[#1D4ED8] font-medium">Net Payout</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-[#0B1E4B] tabular-nums">
                      Rs. {netPayout.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
                  <span>
                    {eligibleWithdraw
                      ? 'Eligible for direct withdrawal (Rs. 30 – Rs. 500 window).'
                      : coins < 3000
                        ? 'Minimum withdrawal threshold is 3,000 Reward Coins (Rs. 30).'
                        : 'Single withdrawal cap is 50,000 Reward Coins (Rs. 500).'}
                  </span>
                  <span className="font-mono font-semibold text-[#0B1E4B] tabular-nums">
                    12% Inviter Referral Bonus: Rs. {referralShare.toFixed(2)}
                  </span>
                </div>

                {/* Official Coin-to-NPR Conversion Table from Screenshot 8 */}
                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 border-b border-slate-200 flex justify-between">
                    <span>Reward Coins</span>
                    <span>Nepali Rupee Value</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {COIN_CONVERSION_TABLE.map((row) => (
                      <button
                        key={row.coins}
                        type="button"
                        onClick={() => setCoins(row.coins)}
                        className={`w-full px-4 py-2.5 flex items-center justify-between text-sm transition-colors hover:bg-blue-50/60 ${
                          coins === row.coins ? 'bg-blue-50/90 font-semibold' : 'bg-white'
                        }`}
                      >
                        <span className="font-mono text-slate-800 tabular-nums">
                          {row.coins.toLocaleString()} Reward Coins
                        </span>
                        <span className="font-mono font-bold text-emerald-700 tabular-nums">
                          {row.rs.toLocaleString()} Rs
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TOPUP_PACKS.map((pack) => (
                  <div
                    key={pack.total}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FC] px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-mono font-bold text-[#0B1E4B] text-base tabular-nums">
                        {pack.total} Bonus Coins
                      </div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        {pack.base} + {pack.bonus} Bonus
                      </div>
                    </div>
                    <div className="font-mono font-bold text-sm text-white bg-[#1D4ED8] px-3 py-1.5 rounded-lg tabular-nums shrink-0">
                      Rs. {pack.rs}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
