import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, AlertCircle, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { VALID_CREDENTIALS } from '../data';

interface LoginScreenProps {
  onLoginSuccess: (username: string) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    setLoadingStage('Verifying credentials...');

    setTimeout(() => {
      setLoadingStage('Unlocking store portal...');
    }, 650);

    setTimeout(() => {
      const trimmedUsername = username.trim().toLowerCase();
      const expectedUsername = VALID_CREDENTIALS.username.toLowerCase();

      if (trimmedUsername === expectedUsername && password === VALID_CREDENTIALS.password) {
        onLoginSuccess(username.trim());
      } else {
        setError('Invalid username or password. Please check your credentials.');
        setIsLoading(false);
        setLoadingStage('');
      }
    }, 1350);
  };

  return (
    <div id="login-container" className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden bg-[#050308]">
      {/* Animated deep purple & black ambient glows */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 -left-36 w-[520px] h-[520px] rounded-full bg-[#7c3aed]/25 blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-36 -right-36 w-[520px] h-[520px] rounded-full bg-[#9333ea]/20 blur-[150px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        id="login-card"
        className="w-full max-w-md bg-[#0d0816]/95 backdrop-blur-2xl border border-[#2f1e4d] rounded-3xl p-7 sm:p-9 shadow-[0_28px_90px_rgba(0,0,0,0.9),0_0_50px_rgba(124,58,237,0.12)] relative z-10 overflow-hidden"
      >
        {/* Top subtle purple highlight line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#a855f7] to-transparent opacity-80" />

        {/* Brand Logo Header */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-20 h-20 rounded-2xl bg-[#050308] border border-[#342254] flex items-center justify-center mb-4 overflow-hidden shadow-[0_0_30px_rgba(124,58,237,0.2)]"
          >
            <img
              src="/assets/aistudio/tiktk-coins_228aedb5.webp"
              alt="TikTok Coins Store"
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-contain mix-blend-lighten"
            />
          </motion.div>

          <h1 className="text-2xl font-bold tracking-tight text-center font-display text-white">
            TikTok Coins Store
          </h1>
          <p className="text-xs text-[#a594c7] mt-1.5">
            Sign in to continue to coin packs &amp; checkout
          </p>
        </div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="auth-error"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              id="error-banner"
              className="mb-5 bg-[#2a0e22] border border-[#a855f7]/45 text-[#f5d0fe] text-xs p-3.5 rounded-xl flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-[#e879f9] shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-username" className="block text-xs font-medium text-[#bbaed4] mb-1.5 ml-0.5">
              Username
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7e6d9e]">
                <User className="w-4 h-4" />
              </span>
              <input
                id="login-username"
                type="text"
                required
                disabled={isLoading}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full pl-10 pr-4 py-3.5 bg-[#07050c] border border-[#2c1d47] focus:border-[#a855f7] rounded-xl text-sm text-white placeholder-[#5a4c75] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-[#bbaed4] mb-1.5 ml-0.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7e6d9e]">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                disabled={isLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-11 py-3.5 bg-[#07050c] border border-[#2c1d47] focus:border-[#a855f7] rounded-xl text-sm text-white placeholder-[#5a4c75] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7e6d9e] hover:text-[#d8b4fe] transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full mt-3 py-3.5 px-5 bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#a855f7] hover:brightness-110 text-white font-semibold text-sm rounded-xl transition-all shadow-[0_10px_32px_rgba(124,58,237,0.4)] active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>{loadingStage || 'Signing In...'}</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-7 text-center text-xs text-[#6f608f] border-t border-[#1e1530] pt-5">
          TikTok Coins Store &middot; Encrypted Session
        </div>
      </motion.div>
    </div>
  );
}
