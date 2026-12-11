import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, CheckCircle, RefreshCw, Clipboard, ShieldCheck } from 'lucide-react';
import html2canvas from 'html2canvas';
import { CoinPack, CreditCardDetails, Transaction } from '../types';
import { PRESET_CARDS } from '../data';
import { CardBrandLogo } from './CardBrandLogos';

interface ReceiptScreenProps {
  storeUsername: string;
  tiktokUsername: string;
  selectedPack: CoinPack;
  cardDetails: CreditCardDetails;
  onRestart: () => void;
}

export default function ReceiptScreen({
  storeUsername,
  tiktokUsername,
  selectedPack,
  cardDetails,
  onRestart,
}: ReceiptScreenProps) {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [previousCoins, setPreviousCoins] = useState<number>(0);
  const [isCapturing, setIsCapturing] = useState(false);
  const [captureProgress, setCaptureProgress] = useState(0);
  const [captureStep, setCaptureStep] = useState<string>('');
  const [copiedTxn, setCopiedTxn] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);

  useEffect(() => {
    const randomTxId = `TXN-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-TKT`;
    const nowStr = new Date().toLocaleString();
    const cleanedDigits = cardDetails.number.replace(/\s/g, '');
    const lastFour = cleanedDigits.slice(-4) || PRESET_CARDS[cardDetails.type].number.slice(-4);
    const masked = `•••• •••• •••• ${lastFour}`;

    setPreviousCoins(Math.floor(1200 + Math.random() * 4800));
    setTransaction({
      id: randomTxId,
      tiktokUsername,
      storeUsername,
      coins: selectedPack.coins,
      amount: selectedPack.price,
      timestamp: nowStr,
      status: 'success',
      cardMasked: masked,
      cardType: cardDetails.type,
      cardHolderName: cardDetails.name,
    });
  }, [storeUsername, tiktokUsername, selectedPack, cardDetails]);

  const handleCopyId = () => {
    if (!transaction) return;
    navigator.clipboard.writeText(transaction.id);
    setCopiedTxn(true);
    setTimeout(() => setCopiedTxn(false), 2000);
  };

  const handleSaveScreenshot = async () => {
    if (!receiptRef.current || !transaction) return;
    setIsCapturing(true);
    setSavedSuccess(false);
    setCaptureError(null);
    setCaptureProgress(8);

    try {
      setCaptureStep('Preparing high-DPI receipt canvas...');
      setCaptureProgress(24);
      await new Promise((resolve) => setTimeout(resolve, 850));

      setCaptureStep('Compiling vector card badges & typography...');
      setCaptureProgress(54);
      await new Promise((resolve) => setTimeout(resolve, 900));

      setCaptureStep('Supersampling receipt graphics (3x PNG)...');
      setCaptureProgress(82);
      await new Promise((resolve) => setTimeout(resolve, 900));

      const canvas = await html2canvas(receiptRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#06040a',
        logging: false,
        onclone: (clonedDocument) => {
          const clonedEl = clonedDocument.getElementById('receipt-ticket');
          if (clonedEl) {
            clonedEl.style.boxShadow = 'none';
          }
        },
      });

      setCaptureStep('Finalizing screenshot download...');
      setCaptureProgress(100);
      await new Promise((resolve) => setTimeout(resolve, 450));

      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `TikTokCoinsStore_Receipt_${transaction.id}.png`;
      link.href = image;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4500);
    } catch (err) {
      console.error('Error rendering transaction screenshot:', err);
      setCaptureError('Could not generate screenshot. Please try again.');
    } finally {
      setIsCapturing(false);
      setCaptureStep('');
      setCaptureProgress(0);
    }
  };

  if (!transaction) {
    return (
      <div className="min-h-screen bg-[#06040a] flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-[#a855f7]" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  const totalBalance = previousCoins + transaction.coins;
  const cardNetworkLabel = PRESET_CARDS[transaction.cardType]?.label || 'Card';

  return (
    <div id="receipt-container" className="min-h-screen bg-[#06040a] text-[#f5f3ff] py-10 px-4 relative overflow-hidden">
      {/* Subtle purple ambient backdrop */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#7c3aed]/12 blur-[140px] pointer-events-none" />

      <div className="max-w-2xl mx-auto space-y-7 relative z-10">
        {/* Upper Success Header */}
        <div className="text-center space-y-2.5">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 16 }}
            className="w-16 h-16 bg-gradient-to-br from-[#7c3aed] to-[#a855f7] rounded-full flex items-center justify-center mx-auto shadow-[0_10px_32px_rgba(124,58,237,0.4)] mb-3"
          >
            <CheckCircle className="w-8 h-8 text-white stroke-[2.5]" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-display text-white">
            Coins Delivered Successfully
          </h2>
          <p className="text-sm text-[#a594c7] max-w-md mx-auto">
            Your payment was completed and{' '}
            <span className="font-mono font-semibold text-amber-400 tabular-nums">
              {transaction.coins.toLocaleString()} Coins
            </span>{' '}
            were sent to <span className="font-mono text-white">@{transaction.tiktokUsername}</span>.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            id="save-screenshot-btn"
            type="button"
            onClick={handleSaveScreenshot}
            disabled={isCapturing}
            className="w-full sm:w-auto py-3.5 px-6 bg-gradient-to-r from-[#7c3aed] to-[#9333ea] hover:from-[#8b5cf6] hover:to-[#a855f7] text-white font-semibold text-sm rounded-xl transition-all shadow-[0_8px_28px_rgba(124,58,237,0.35)] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            {isCapturing ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>{captureStep || 'Preparing Screenshot...'}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Receipt Screenshot</span>
              </>
            )}
          </button>

          <button
            id="restart-btn"
            type="button"
            onClick={onRestart}
            disabled={isCapturing}
            className="w-full sm:w-auto py-3.5 px-6 bg-[#110c1c] border border-[#2d1e4a] hover:bg-[#1a112b] text-[#e9d5ff] font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <RefreshCw className="w-4 h-4" />
            <span>New Top-up</span>
          </button>
        </div>

        {/* Heavy Screenshot Progress Bar */}
        <AnimatePresence>
          {isCapturing && (
            <motion.div
              key="capture-progress"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="bg-[#0e0917] border border-[#3a2561] rounded-2xl p-4 space-y-2.5 max-w-md mx-auto"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#e9d5ff] font-medium">{captureStep}</span>
                <span className="font-mono tabular-nums text-[#c084fc] font-bold">
                  {captureProgress}%
                </span>
              </div>
              <div className="h-2 w-full bg-[#07050c] rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${captureProgress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#7c3aed] to-[#c084fc] rounded-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {savedSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#150f26] border border-[#7c3aed]/50 text-[#e9d5ff] text-xs text-center p-3.5 rounded-xl max-w-md mx-auto"
          >
            High-resolution receipt PNG downloaded successfully.
          </motion.div>
        )}

        {captureError && (
          <div className="bg-[#2a0f22] border border-[#a855f7]/40 text-[#f3d1ff] text-xs text-center p-3.5 rounded-xl max-w-md mx-auto">
            {captureError}
          </div>
        )}

        {/* --- CAPTURED RECEIPT TICKET (Pure HEX / RGBA colors for 100% html2canvas reliability) --- */}
        <div
          ref={receiptRef}
          id="receipt-ticket"
          className="rounded-3xl p-6 md:p-8 relative overflow-hidden w-full font-sans"
          style={{
            backgroundColor: '#0c0815',
            border: '1.5px solid #2e1f4a',
            color: '#f5f3ff',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.75)',
            transform: 'translateZ(0)',
          }}
        >
          {/* Top Accent Bar */}
          <div
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{
              background: 'linear-gradient(90deg, #7c3aed 0%, #c084fc 50%, #fbbf24 100%)',
            }}
          />

          {/* Top Header */}
          <div
            className="text-center pt-3 pb-6"
            style={{ borderBottom: '1px dashed #2e1f4a' }}
          >
            <div className="flex justify-center mb-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: 'rgba(124, 58, 237, 0.16)',
                  border: '2px solid #a855f7',
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="#c084fc" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <h1
              className="text-xl font-extrabold tracking-tight font-display uppercase"
              style={{ color: '#ffffff' }}
            >
              TikTok Coins Store
            </h1>
            <span
              className="text-[11px] font-mono tracking-wider uppercase block mt-1"
              style={{ color: '#c084fc' }}
            >
              Official Purchase Receipt &middot; Completed
            </span>
          </div>

          {/* Receipt Line Items */}
          <div className="py-6 space-y-4">
            <div className="flex justify-between items-center text-sm gap-4">
              <span style={{ color: '#a594c7' }}>Recipient TikTok ID</span>
              <span className="font-bold font-mono text-right" style={{ color: '#d8b4fe' }}>
                @{transaction.tiktokUsername}
              </span>
            </div>

            <div className="flex justify-between items-center text-sm gap-4">
              <span style={{ color: '#a594c7' }}>Transaction ID</span>
              <div className="flex items-center gap-2 justify-end">
                <span
                  className="font-mono font-semibold text-xs py-1 px-2.5 rounded-lg"
                  style={{
                    color: '#ffffff',
                    backgroundColor: '#140e24',
                    border: '1px solid #2e1f4a',
                  }}
                >
                  {transaction.id}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="transition-colors cursor-pointer"
                  style={{ color: '#9b8ab8' }}
                  title="Copy Transaction ID"
                >
                  <Clipboard className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm gap-4">
              <span style={{ color: '#a594c7' }}>Payment Source</span>
              <div
                className="flex items-center gap-2.5 py-1 px-2.5 rounded-lg"
                style={{
                  backgroundColor: '#140e24',
                  border: '1px solid #2e1f4a',
                }}
              >
                <CardBrandLogo type={transaction.cardType} className="h-4 w-auto" />
                <span className="font-semibold font-mono text-xs tabular-nums" style={{ color: '#ffffff' }}>
                  {cardNetworkLabel} {transaction.cardMasked}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm gap-4">
              <span style={{ color: '#a594c7' }}>Cardholder</span>
              <span className="font-mono text-xs font-semibold" style={{ color: '#e9d5ff' }}>
                {transaction.cardHolderName}
              </span>
            </div>

            <div className="flex justify-between items-center text-sm gap-4">
              <span style={{ color: '#a594c7' }}>Date &amp; Time</span>
              <span className="font-mono text-xs tabular-nums" style={{ color: '#b5a4d6' }}>
                {transaction.timestamp}
              </span>
            </div>

            {copiedTxn && (
              <div className="text-right text-[11px] font-mono" style={{ color: '#c084fc' }}>
                Copied Transaction ID to clipboard
              </div>
            )}

            {/* Coins & Amount Summary Box */}
            <div
              className="rounded-2xl p-5 space-y-4 mt-2"
              style={{
                backgroundColor: '#120c20',
                border: '1px solid #322152',
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div
                    className="text-[11px] font-semibold uppercase tracking-wider font-mono"
                    style={{ color: '#9c8bbd' }}
                  >
                    Coins Delivered
                  </div>
                  <div
                    className="text-2xl font-bold font-display font-mono tabular-nums mt-1 flex items-center gap-2"
                    style={{ color: '#fbbf24' }}
                  >
                    <span>{transaction.coins.toLocaleString()}</span>
                    <span
                      className="text-[11px] font-sans font-semibold uppercase px-2 py-0.5 rounded"
                      style={{
                        color: '#fcd34d',
                        backgroundColor: 'rgba(251, 191, 36, 0.12)',
                        border: '1px solid rgba(251, 191, 36, 0.25)',
                      }}
                    >
                      Coins
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className="text-[11px] font-semibold uppercase tracking-wider font-mono"
                    style={{ color: '#9c8bbd' }}
                  >
                    Total Paid
                  </div>
                  <div
                    className="text-2xl font-bold font-display font-mono tabular-nums mt-1"
                    style={{ color: '#d8b4fe' }}
                  >
                    ${transaction.amount.toFixed(2)}
                  </div>
                </div>
              </div>

              <div
                className="pt-3.5 flex items-center justify-between gap-4"
                style={{ borderTop: '1px solid #281b42' }}
              >
                <div>
                  <div
                    className="text-[10px] font-semibold uppercase tracking-wider font-mono"
                    style={{ color: '#7e6d9e' }}
                  >
                    Previous Balance
                  </div>
                  <div className="text-sm font-semibold font-mono tabular-nums mt-0.5" style={{ color: '#b5a4d6' }}>
                    {previousCoins.toLocaleString()} Coins
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className="text-[10px] font-semibold uppercase tracking-wider font-mono"
                    style={{ color: '#7e6d9e' }}
                  >
                    New Balance
                  </div>
                  <div className="text-sm font-bold font-mono tabular-nums mt-0.5" style={{ color: '#c084fc' }}>
                    {totalBalance.toLocaleString()} Coins
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Barcode & Verification Seal */}
          <div
            className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderTop: '1px dashed #2e1f4a' }}
          >
            <div className="space-y-1">
              <div className="flex gap-[1.5px] items-stretch h-8 p-1 rounded" style={{ backgroundColor: '#ffffff' }}>
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[3px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[4px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[3px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[4px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[3px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[4px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[2px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[1px]" style={{ backgroundColor: '#000000' }} />
                <div className="w-[3px]" style={{ backgroundColor: '#000000' }} />
              </div>
              <div className="text-[9px] font-mono text-center tracking-widest" style={{ color: '#8d7cae' }}>
                *TKT-{transaction.coins}-{transaction.id.replace('TXN-', '').substring(0, 4)}*
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium" style={{ color: '#c084fc' }}>
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Payment Receipt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
