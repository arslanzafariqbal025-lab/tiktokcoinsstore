import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  Check,
  Send,
  Lock,
  UserCheck,
} from 'lucide-react';
import { CardNetwork, CoinPack, CreditCardDetails } from '../types';
import { PRESET_CARDS } from '../data';
import { CardBrandLogo } from './CardBrandLogos';

interface PaymentScreenProps {
  tiktokUsername: string;
  selectedPack: CoinPack;
  onBack: () => void;
  onPaymentSuccess: (cardDetails: CreditCardDetails) => void;
}

const CARD_ORDER: CardNetwork[] = ['visa', 'mastercard', 'amex', 'discover'];

export default function PaymentScreen({
  tiktokUsername,
  selectedPack,
  onBack,
  onPaymentSuccess,
}: PaymentScreenProps) {
  const [cardType, setCardType] = useState<CardNetwork | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const [processStageIndex, setProcessStageIndex] = useState(0);
  const [sentCoinsCount, setSentCoinsCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleCardTypeSelect = (type: CardNetwork) => {
    const preset = PRESET_CARDS[type];
    setCardType(type);
    setCardNumber(preset.number);
    setCardName(preset.holderName);
    setError(null);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length > 0 ? parts.join(' ') : v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      setCardNumber(formatted);
      if (formatted.startsWith('4')) {
        setCardType('visa');
      } else if (formatted.startsWith('5')) {
        setCardType('mastercard');
      } else if (formatted.startsWith('3')) {
        setCardType('amex');
      } else if (formatted.startsWith('6')) {
        setCardType('discover');
      }
    }
  };

  useEffect(() => {
    if (!isProcessing) return;

    const totalDuration = 3800;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const ratio = Math.min(elapsed / totalDuration, 1);
      const pct = Math.round(ratio * 100);
      setProcessProgress(pct);

      if (ratio < 0.25) {
        setProcessStageIndex(0);
      } else if (ratio < 0.5) {
        setProcessStageIndex(1);
      } else if (ratio < 0.85) {
        setProcessStageIndex(2);
      } else {
        setProcessStageIndex(3);
      }

      // Coin sending count accelerates smoothly between 30% and 90%
      if (ratio >= 0.25) {
        const coinRatio = Math.min((ratio - 0.25) / 0.65, 1);
        setSentCoinsCount(Math.round(selectedPack.coins * coinRatio));
      }

      if (ratio >= 1) {
        clearInterval(interval);
      }
    }, 45);

    const activeNetwork: CardNetwork = cardType || 'mastercard';
    const fallbackPreset = PRESET_CARDS[activeNetwork];

    const doneTimer = setTimeout(() => {
      onPaymentSuccess({
        number: cardNumber || fallbackPreset.number,
        name: cardName || fallbackPreset.holderName,
        type: activeNetwork,
      });
    }, totalDuration + 250);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
    };
  }, [isProcessing, cardType, cardNumber, cardName, selectedPack.coins, onPaymentSuccess]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!cardType) {
      setError('Please select one of the four cards (Visa, Mastercard, American Express, or Discover) first.');
      return;
    }

    if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length < 12) {
      setError('Please enter a valid card number.');
      return;
    }

    if (!cardName.trim()) {
      setError('Please enter the cardholder name.');
      return;
    }

    setProcessProgress(0);
    setProcessStageIndex(0);
    setSentCoinsCount(0);
    setIsProcessing(true);
  };

  const activePreset = cardType ? PRESET_CARDS[cardType] : null;
  const lastFourDigits = cardNumber.replace(/\s/g, '').slice(-4) || '••••';

  const processingStages = [
    `Authorizing ${activePreset?.label || 'Card'} ending in ${lastFourDigits}...`,
    'Encrypting secure payment session...',
    `Sending ${selectedPack.coins.toLocaleString()} Coins to @${tiktokUsername}...`,
    'Confirming deposit & generating receipt...',
  ];

  return (
    <div id="payment-container" className="min-h-screen bg-[#050308] text-[#f5f3ff] py-8 px-4 relative overflow-hidden">
      {/* Ambient Purple Glow */}
      <motion.div
        animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.07, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 left-1/3 w-[480px] h-[480px] rounded-full bg-[#7c3aed]/20 blur-[150px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          disabled={isProcessing}
          className="flex items-center gap-2 text-[#a594c7] hover:text-white text-sm mb-6 font-medium transition-colors cursor-pointer disabled:opacity-40"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Coin Packs</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Checkout Details Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0e0917] border border-[#291b42] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
              <div className="mb-6">
                <h2 className="text-xl font-bold font-display text-white">Secure Checkout</h2>
                <p className="text-xs text-[#9c8bbd] mt-1">
                  Select a card network below to authorize your coin transfer.
                </p>
              </div>

              {error && (
                <div className="mb-5 p-3.5 bg-[#2a0f22] border border-[#a855f7]/40 text-[#f3d1ff] text-xs rounded-xl flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#d8b4fe]" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* 4 Card Network Selector (Visa, Mastercard, Amex, Discover) */}
                <div>
                  <label className="block text-xs font-medium text-[#bbaed4] mb-2.5">
                    Select Payment Card
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CARD_ORDER.map((type) => {
                      const card = PRESET_CARDS[type];
                      const isSelected = cardType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handleCardTypeSelect(type)}
                          className={`py-3 px-2.5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#1a1030] border-[#a855f7] text-white shadow-[0_0_24px_rgba(168,85,247,0.25)] ring-1 ring-[#a855f7]/60'
                              : 'bg-[#090610] border-[#26193d] text-[#9b8ab8] hover:border-[#6d28d9] hover:text-white'
                          }`}
                        >
                          <CardBrandLogo type={type} className="h-8 w-auto" />
                          <span className="text-[11px] font-semibold whitespace-nowrap">
                            {card.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Card Number */}
                <div>
                  <label htmlFor="card-number-input" className="block text-xs font-medium text-[#bbaed4] mb-1.5">
                    Card Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7e6d9e]">
                      <CreditCard className="w-4 h-4" />
                    </span>
                    <input
                      id="card-number-input"
                      type="text"
                      required
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="Select a card above to auto-fill"
                      className="w-full pl-10 pr-4 py-3 bg-[#07050c] border border-[#2a1d42] focus:border-[#9333ea] rounded-xl text-sm text-white placeholder-[#5c4e77] focus:outline-none transition-colors font-mono tabular-nums"
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div>
                  <label htmlFor="card-name-input" className="block text-xs font-medium text-[#bbaed4] mb-1.5">
                    Cardholder Name
                  </label>
                  <input
                    id="card-name-input"
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    placeholder="Select a card above"
                    className="w-full px-4 py-3 bg-[#07050c] border border-[#2a1d42] focus:border-[#9333ea] rounded-xl text-sm text-white placeholder-[#5c4e77] focus:outline-none transition-colors font-sans tracking-wide"
                  />
                </div>

                {/* Recurring Authorization */}
                <div className="bg-[#120c21] border border-[#2b1d45] rounded-2xl p-4">
                  <div className="flex items-start gap-3">
                    <input
                      id="recurring-checkbox"
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-1 accent-[#9333ea] w-4 h-4 rounded focus:ring-0 cursor-pointer"
                    />
                    <div>
                      <h4 className="text-xs font-semibold text-white">
                        Authorize Instant Coin Transfer
                      </h4>
                      <p className="text-xs text-[#9c8bbd] mt-1 leading-relaxed">
                        Confirm charge of{' '}
                        <span className="text-[#d8b4fe] font-semibold font-mono tabular-nums">
                          ${selectedPack.price.toFixed(2)}
                        </span>{' '}
                        to send{' '}
                        <span className="text-amber-400 font-semibold font-mono tabular-nums">
                          {selectedPack.coins.toLocaleString()} Coins
                        </span>{' '}
                        to{' '}
                        <span className="font-mono text-white">@{tiktokUsername}</span>.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  id="pay-submit-btn"
                  type="submit"
                  disabled={isProcessing}
                  className="w-full mt-2 py-4 px-5 bg-gradient-to-r from-[#7c3aed] to-[#9333ea] hover:from-[#8b5cf6] hover:to-[#a855f7] text-white font-semibold text-sm rounded-xl transition-all shadow-[0_10px_30px_rgba(124,58,237,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>Purchase (${selectedPack.price.toFixed(2)})</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: 3D Card Preview & Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            {/* 3D Glass Card Simulator (No CVV or Expiry shown) */}
            <motion.div
              initial={{ rotateY: -10, rotateX: 4 }}
              animate={{ rotateY: 0, rotateX: 0 }}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.25 }}
              onClick={() => {
                if (!cardType) handleCardTypeSelect('mastercard');
              }}
              className={`w-full aspect-[1.586/1] rounded-2xl p-6 relative overflow-hidden shadow-2xl flex flex-col justify-between border cursor-pointer transition-all bg-gradient-to-br ${
                activePreset
                  ? `${activePreset.gradientClass} border-[#a855f7]/60 shadow-[0_16px_44px_rgba(124,58,237,0.22)]`
                  : 'from-[#110c1c] via-[#0b0812] to-[#06040a] border-[#2c1e45]'
              }`}
            >
              {/* Subtle metallic reflection */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#a855f7]/10 rounded-full blur-2xl pointer-events-none" />

              {/* Top Row */}
              <div className="flex items-start justify-between gap-2 relative z-10">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-[#b5a4d6] font-mono">
                    TikTok Coins Store
                  </span>
                  <span className="text-xs font-semibold text-[#d8b4fe] mt-0.5">
                    {activePreset ? `${activePreset.label} Linked` : 'Choose Card Network'}
                  </span>
                </div>
                {cardType ? (
                  <CardBrandLogo type={cardType} className="h-8 w-auto shrink-0" />
                ) : (
                  <span className="text-xs font-mono text-[#7e6d9e] border border-[#2d1e4a] px-2.5 py-1 rounded-lg">
                    CARD
                  </span>
                )}
              </div>

              {/* EMV Chip & Selection Indicator */}
              <div className="flex items-center justify-between my-1 relative z-10">
                <div className="w-10 h-7 rounded-md bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-600 border border-amber-200/30 flex flex-col justify-around p-1">
                  <div className="h-[1px] bg-amber-900/35" />
                  <div className="h-[1px] bg-amber-900/35" />
                </div>

                {cardType ? (
                  <div className="bg-[#7c3aed]/25 border border-[#a855f7]/50 text-[#e9d5ff] font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#c084fc] stroke-[3]" />
                    <span>Selected</span>
                  </div>
                ) : (
                  <div className="bg-[#181029] border border-[#342357] text-[#bbaed4] font-mono text-[10px] px-2.5 py-1 rounded-lg">
                    Select card option
                  </div>
                )}
              </div>

              {/* Masked Card Number */}
              <div className="text-lg md:text-xl font-bold font-mono tabular-nums text-white tracking-widest leading-none my-1 select-none text-center relative z-10">
                {cardNumber
                  ? `**** **** **** ${cardNumber.replace(/\s/g, '').slice(-4)}`
                  : '**** **** **** ****'}
              </div>

              {/* Cardholder Name Only (No Expiry / No CVV) */}
              <div className="flex items-end justify-between mt-1 relative z-10">
                <div className="flex flex-col min-w-0">
                  <span className="text-[9px] uppercase tracking-widest text-[#8d7cae]">
                    Cardholder
                  </span>
                  <span className="text-xs font-semibold tracking-wider font-mono text-white truncate mt-0.5">
                    {cardName || '••••••••••••'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#a594c7]">
                  Verified Source
                </span>
              </div>
            </motion.div>

            {/* Order Summary */}
            <div className="bg-[#0e0917] border border-[#291b42] rounded-3xl p-6 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white font-display">Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#9c8bbd]">Recipient Account</span>
                  <span className="font-mono font-bold text-white">@{tiktokUsername}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9c8bbd]">Coin Package</span>
                  <span className="font-bold text-amber-400 font-mono tabular-nums">
                    {selectedPack.coins.toLocaleString()} Coins
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9c8bbd]">Payment Method</span>
                  <span className="font-mono text-xs text-[#d8b4fe]">
                    {activePreset ? `${activePreset.label} · •••• ${lastFourDigits}` : 'Not selected'}
                  </span>
                </div>

                <hr className="border-[#24183a] my-2" />

                <div className="flex justify-between text-base">
                  <span className="font-semibold text-white">Total Charge</span>
                  <span className="font-mono tabular-nums font-bold text-[#d8b4fe]">
                    ${selectedPack.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="text-xs text-[#8d7cae] flex items-center justify-center gap-1.5 pt-3 border-t border-[#24183a]">
                <ShieldCheck className="w-4 h-4 text-[#a855f7]" />
                <span>Encrypted Payment Verification Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Heavy Sending & Processing Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            key="sending-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050308]/92 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-lg bg-[#0e0918] border border-[#4c2889] rounded-3xl p-7 sm:p-8 shadow-[0_24px_90px_rgba(124,58,237,0.35)] space-y-7"
            >
              {/* Header */}
              <div className="text-center space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#c084fc]">
                  <Send className="w-3.5 h-3.5 animate-pulse" />
                  <span>TRANSMITTING COINS</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                  Sending {selectedPack.coins.toLocaleString()} Coins
                </h3>
                <p className="text-xs text-[#9c8bbd]">
                  Transferring directly to <span className="font-mono text-white">@{tiktokUsername}</span>
                </p>
              </div>

              {/* Animated Transfer Pipeline: Card -> Flying Coins -> Account */}
              <div className="bg-[#08050f] border border-[#2a1c44] rounded-2xl p-5 flex items-center justify-between gap-3 relative overflow-hidden">
                {/* Left: Selected Card */}
                <div className="flex flex-col items-center gap-1.5 z-10 shrink-0">
                  <div className="w-16 h-12 rounded-xl bg-[#150f24] border border-[#3c2763] flex items-center justify-center p-1.5">
                    <CardBrandLogo type={cardType || 'mastercard'} className="h-6 w-auto" />
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#b5a4d6]">
                    •••• {lastFourDigits}
                  </span>
                </div>

                {/* Middle: Animated Coin Stream */}
                <div className="flex-1 relative h-12 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-x-0 h-[2px] bg-[#2a1c44] rounded-full" />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: processProgress / 100 }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#c084fc] to-amber-400 rounded-full"
                  />

                  {[0, 1, 2].map((idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: -60, opacity: 0, scale: 0.7 }}
                      animate={{
                        x: [-60, 0, 60],
                        opacity: [0, 1, 0],
                        scale: [0.75, 1.05, 0.75],
                      }}
                      transition={{
                        duration: 1.35,
                        repeat: Infinity,
                        delay: idx * 0.42,
                        ease: 'easeInOut',
                      }}
                      className="absolute w-7 h-7 rounded-full bg-[#06040a] border border-amber-400/60 flex items-center justify-center shadow-[0_0_12px_rgba(251,191,36,0.4)]"
                    >
                      <img
                        src="/assets/aistudio/tiktk-coins_228aedb5.webp"
                        alt="Sending coin"
                        referrerPolicy="no-referrer"
                        className="w-5 h-5 object-contain mix-blend-lighten"
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Right: Target Account */}
                <div className="flex flex-col items-center gap-1.5 z-10 shrink-0">
                  <div className="w-16 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] border border-[#a855f7]/60 flex items-center justify-center text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-[#e9d5ff] max-w-[96px] truncate">
                    @{tiktokUsername}
                  </span>
                </div>
              </div>

              {/* Live Coin Counter & Progress Bar */}
              <div className="space-y-3">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[11px] text-[#8d7cae] uppercase tracking-wider font-mono">
                      Coins Transferred
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums text-amber-400">
                      {sentCoinsCount.toLocaleString()} / {selectedPack.coins.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#d8b4fe]">
                    {processProgress}%
                  </div>
                </div>

                <div className="h-2.5 w-full bg-[#08050f] border border-[#2a1c44] rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${processProgress}%` }}
                    transition={{ ease: 'linear', duration: 0.08 }}
                    className="h-full bg-gradient-to-r from-[#6d28d9] via-[#a855f7] to-amber-400 rounded-full"
                  />
                </div>
              </div>

              {/* Multi-step checklist */}
              <div className="space-y-2 pt-1">
                {processingStages.map((stageLabel, idx) => {
                  const isDone = idx < processStageIndex || processProgress >= 100;
                  const isActive = idx === processStageIndex && processProgress < 100;
                  return (
                    <div
                      key={stageLabel}
                      className={`flex items-center gap-2.5 text-xs transition-colors ${
                        isDone
                          ? 'text-[#d8b4fe]'
                          : isActive
                          ? 'text-white font-medium'
                          : 'text-[#5b4d75]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                          isDone
                            ? 'bg-[#7c3aed] border-[#a855f7] text-white'
                            : isActive
                            ? 'border-[#a855f7] text-[#c084fc]'
                            : 'border-[#2d1e4a]'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        ) : isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc] animate-ping" />
                        ) : null}
                      </span>
                      <span>{stageLabel}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
