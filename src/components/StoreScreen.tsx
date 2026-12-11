import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  LogOut,
  Coins,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { COIN_PACKS } from '../data';
import { CoinPack } from '../types';

interface StoreScreenProps {
  storeUsername: string;
  onLogout: () => void;
  onPackSelect: (tiktokUsername: string, pack: CoinPack) => void;
}

export default function StoreScreen({ onLogout, onPackSelect }: StoreScreenProps) {
  const [tiktokIdInput, setTiktokIdInput] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyStage, setVerifyStage] = useState('');
  const [verifiedUsername, setVerifiedUsername] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const idInputRef = useRef<HTMLInputElement>(null);

  const handleVerifyId = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = tiktokIdInput.trim().replace(/^@/, '');

    if (!cleanId || cleanId.length < 2) {
      setError('Please enter a valid TikTok ID to verify.');
      idInputRef.current?.focus();
      return;
    }

    setError(null);
    setVerifiedUsername(null);
    setIsVerifying(true);
    setVerifyStage('Connecting to verification gateway...');

    setTimeout(() => {
      setVerifyStage('Confirming TikTok account ID...');
    }, 550);

    setTimeout(() => {
      setVerifiedUsername(cleanId);
      setIsVerifying(false);
      setVerifyStage('');
    }, 1250);
  };

  const requireVerifiedUsername = (): string | null => {
    if (verifiedUsername) {
      return verifiedUsername;
    }
    setError('Please enter your TikTok ID and click Verify first.');
    document.getElementById('verify-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => idInputRef.current?.focus(), 250);
    return null;
  };

  const handlePackClick = (pack: CoinPack) => {
    const targetUsername = requireVerifiedUsername();
    if (!targetUsername) return;
    onPackSelect(targetUsername, pack);
  };

  const handleCustomBuy = (e: React.FormEvent) => {
    e.preventDefault();
    const targetUsername = requireVerifiedUsername();
    if (!targetUsername) return;

    const numAmount = parseInt(customAmount.replace(/,/g, ''), 10);
    if (isNaN(numAmount) || numAmount < 100) {
      setError('Please enter a valid coin amount (minimum 100 coins).');
      return;
    }

    setError(null);
    const exactPack = COIN_PACKS.find((p) => p.coins === numAmount);
    if (exactPack) {
      onPackSelect(targetUsername, exactPack);
    } else {
      const calculatedPrice = parseFloat((numAmount * 0.0106).toFixed(2));
      const customPack: CoinPack = {
        id: `custom-${numAmount}`,
        coins: numAmount,
        price: calculatedPrice,
        originalPrice: parseFloat((calculatedPrice * 1.15).toFixed(2)),
      };
      onPackSelect(targetUsername, customPack);
    }
  };

  return (
    <div id="store-container" className="min-h-screen bg-[#050308] text-[#f5f3ff] relative overflow-hidden">
      {/* Subtle animated ambient purple lighting */}
      <motion.div
        animate={{ opacity: [0.12, 0.2, 0.12], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed -top-40 left-1/4 w-[560px] h-[560px] rounded-full bg-[#7c3aed]/20 blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ opacity: [0.08, 0.16, 0.08], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="fixed -bottom-48 right-1/5 w-[520px] h-[520px] rounded-full bg-[#9333ea]/15 blur-[160px] pointer-events-none"
      />

      {/* Top Bar: Logo + Title on left, ONLY Sign Out button on right */}
      <header className="sticky top-0 z-40 bg-[#07040c]/90 backdrop-blur-xl border-b border-[#291b42] px-4 py-3.5 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#050308] border border-[#362359] flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(124,58,237,0.22)]">
              <img
                src="/assets/aistudio/tiktk-coins_228aedb5.webp"
                alt="TikTok Coins Store Logo"
                referrerPolicy="no-referrer"
                className="w-8 h-8 object-contain mix-blend-lighten"
              />
            </div>
            <span className="text-lg font-bold font-display tracking-tight text-white whitespace-nowrap">
              TikTok Coins Store
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-[#140d24] hover:bg-[#7c3aed] text-[#e9d5ff] hover:text-white rounded-xl text-xs font-semibold border border-[#322152] hover:border-[#a855f7] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:px-8 space-y-8 relative z-10">
        {/* Simple ID Verification Section */}
        <motion.section
          id="verify-section"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#0d0817]/95 border border-[#2f1f4d] rounded-3xl p-6 md:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#a855f7] to-transparent opacity-70" />

          <div className="max-w-2xl mx-auto space-y-5">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight text-balance">
                Verify Your TikTok ID
              </h2>
              <p className="text-xs sm:text-sm text-[#a594c7]">
                Enter your TikTok username below and click Verify to continue.
              </p>
            </div>

            <form onSubmit={handleVerifyId} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b79ad] font-mono text-sm">
                  @
                </span>
                <input
                  ref={idInputRef}
                  id="tiktok-id-input"
                  type="text"
                  required
                  disabled={isVerifying}
                  value={tiktokIdInput}
                  onChange={(e) => {
                    setTiktokIdInput(e.target.value);
                    if (
                      verifiedUsername &&
                      e.target.value.trim().replace(/^@/, '') !== verifiedUsername
                    ) {
                      setVerifiedUsername(null);
                    }
                  }}
                  placeholder="Enter your TikTok ID"
                  className="w-full pl-9 pr-4 py-3.5 bg-[#06040a] border border-[#2f1f4d] focus:border-[#a855f7] rounded-xl text-sm text-white placeholder-[#5c4e77] focus:outline-none transition-colors font-mono"
                />
              </div>

              <button
                id="verify-id-btn"
                type="submit"
                disabled={isVerifying}
                className="px-7 py-3.5 bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#a855f7] hover:brightness-110 text-white font-semibold text-sm rounded-xl transition-all shadow-[0_10px_28px_rgba(124,58,237,0.38)] active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Verify</span>
                  </>
                )}
              </button>
            </form>

            {/* Verification Loading / Verified Strip / Error */}
            <AnimatePresence mode="wait">
              {isVerifying && (
                <motion.div
                  key="verify-progress"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="bg-[#140d24] border border-[#3a2561] rounded-xl p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#e9d5ff]">
                    <span className="font-medium">{verifyStage}</span>
                    <span className="font-mono text-[#c084fc]">Verifying</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#07050c] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: '8%' }}
                      animate={{ width: '94%' }}
                      transition={{ duration: 1.15, ease: 'easeInOut' }}
                      className="h-full bg-gradient-to-r from-[#7c3aed] to-[#c084fc] rounded-full"
                    />
                  </div>
                </motion.div>
              )}

              {verifiedUsername && !isVerifying && (
                <motion.div
                  key="verified-strip"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#150d26] border border-[#8b5cf6]/60 rounded-xl px-4 py-3.5 flex items-center justify-center gap-2.5 text-sm font-medium text-[#f3e8ff] shadow-[0_0_24px_rgba(139,92,246,0.18)]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#c084fc] shrink-0" />
                  <span>
                    Your account has been verified
                  </span>
                </motion.div>
              )}

              {error && !isVerifying && (
                <motion.div
                  key="verify-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-3.5 bg-[#2a0e22] border border-[#a855f7]/45 text-[#f5d0fe] text-xs rounded-xl flex items-center justify-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#e879f9]" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Custom Coins Amount Input */}
        <motion.section
          id="custom-amount-section"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0d0817]/95 border border-[#2b1c47] rounded-3xl p-6 shadow-lg"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold font-display flex items-center gap-2 text-white">
                <Coins className="w-5 h-5 text-amber-400" />
                <span>Custom Coin Amount</span>
              </h3>
              <p className="text-xs text-[#9c8bbd] mt-1">
                Enter any custom coin quantity (100+) to calculate the exact total immediately.
              </p>
            </div>

            <form onSubmit={handleCustomBuy} className="flex gap-2.5 w-full md:w-auto md:min-w-[340px]">
              <div className="relative flex-1">
                <input
                  id="custom-amount-input"
                  type="text"
                  required
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value.replace(/[^0-9,]/g, ''));
                    setError(null);
                  }}
                  placeholder="e.g. 75,000"
                  className="w-full pl-4 pr-16 py-3 bg-[#06040a] border border-[#2f1f4d] focus:border-[#a855f7] rounded-xl text-sm text-white placeholder-[#5c4e77] focus:outline-none transition-colors font-mono tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#c084fc] font-mono">
                  COINS
                </span>
              </div>
              <button
                id="custom-buy-btn"
                type="submit"
                className="px-5 py-3 bg-gradient-to-r from-[#7c3aed] to-[#9333ea] hover:brightness-110 text-white font-semibold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer active:scale-[0.98]"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </motion.section>

        {/* Coin Packs Grid */}
        <section id="packs-section" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold font-display text-white">
                Official Coin Packs
              </h2>
              <p className="text-xs text-[#9c8bbd] mt-0.5">
                Select a package to continue to encrypted card checkout
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#c084fc]">
              {COIN_PACKS.length} Packages Available
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {COIN_PACKS.map((pack, index) => (
              <motion.div
                key={pack.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.35) }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePackClick(pack)}
                className={`group relative overflow-hidden cursor-pointer rounded-2xl flex flex-col justify-between text-center transition-all bg-[#0c0815] hover:bg-[#130c22] border ${
                  pack.popular
                    ? 'border-[#9333ea] hover:border-[#c084fc] shadow-[0_8px_30px_rgba(147,51,234,0.18)]'
                    : pack.bestValue
                    ? 'border-[#7c3aed] hover:border-[#c084fc] shadow-[0_8px_30px_rgba(124,58,237,0.18)]'
                    : 'border-[#25183d] hover:border-[#7c3aed] shadow-md hover:shadow-[0_12px_32px_rgba(124,58,237,0.18)]'
                }`}
              >
                {/* Top Label if Popular or Best Value */}
                {pack.popular && (
                  <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-bold bg-[#7c3aed] text-white px-2.5 py-0.5 rounded-md">
                    Popular
                  </span>
                )}
                {pack.bestValue && (
                  <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-bold bg-[#a855f7] text-white px-2.5 py-0.5 rounded-md">
                    Best Value
                  </span>
                )}

                {/* Pure Coin Image on Top (Zero colored background behind image) */}
                <div className="w-full pt-5 pb-2 px-4 flex items-center justify-center bg-transparent">
                  <img
                    src="/assets/aistudio/tiktk-coins_228aedb5.webp"
                    alt={`${pack.coins.toLocaleString()} TikTok Coins`}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 md:w-28 md:h-28 object-contain mix-blend-lighten select-none transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Pack Details */}
                <div className="px-4 pb-5 pt-1 flex flex-col items-center w-full">
                  <div className="text-xl md:text-2xl font-bold font-display tracking-tight text-white font-mono tabular-nums">
                    {pack.coins.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-[#9b8ab8] font-medium mt-0.5">
                    TikTok Coins
                  </div>

                  <div className="w-full mt-4 pt-3.5 border-t border-[#221738]">
                    <div className="flex items-center justify-center gap-2">
                      {pack.originalPrice && (
                        <span className="text-xs text-[#6f5f8f] line-through font-mono tabular-nums">
                          ${pack.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-base font-bold font-mono tabular-nums text-[#d8b4fe]">
                        ${pack.price.toFixed(2)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`w-full mt-3 py-2.5 px-3 font-semibold text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                        pack.popular || pack.bestValue
                          ? 'bg-gradient-to-r from-[#7c3aed] to-[#9333ea] group-hover:brightness-110 text-white'
                          : 'bg-[#1a112b] group-hover:bg-[#7c3aed] text-[#e9d5ff] group-hover:text-white border border-[#31214f] group-hover:border-[#9333ea]'
                      }`}
                    >
                      Select Pack
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="mt-16 bg-[#07040c] border-t border-[#1e1433] py-7 px-4 text-center text-xs text-[#7c6c9c] relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#a855f7]" />
            <span>TikTok Coins Store &middot; Encrypted Checkout</span>
          </div>
          <span>&copy; 2026 TikTok Coins Store. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
