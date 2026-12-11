import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LoginScreen from './components/LoginScreen';
import StoreScreen from './components/StoreScreen';
import PaymentScreen from './components/PaymentScreen';
import ReceiptScreen from './components/ReceiptScreen';
import { CoinPack, CreditCardDetails } from './types';

export default function App() {
  const [storeUsername, setStoreUsername] = useState<string | null>(null);
  const [tiktokUsername, setTiktokUsername] = useState<string>('');
  const [selectedPack, setSelectedPack] = useState<CoinPack | null>(null);
  const [cardDetails, setCardDetails] = useState<CreditCardDetails | null>(null);
  const [currentStep, setCurrentStep] = useState<'login' | 'store' | 'payment' | 'receipt'>('login');

  const handleLoginSuccess = (username: string) => {
    setStoreUsername(username);
    setCurrentStep('store');
  };

  const handleLogout = () => {
    setStoreUsername(null);
    setTiktokUsername('');
    setSelectedPack(null);
    setCardDetails(null);
    setCurrentStep('login');
  };

  const handlePackSelect = (username: string, pack: CoinPack) => {
    setTiktokUsername(username);
    setSelectedPack(pack);
    setCurrentStep('payment');
  };

  const handlePaymentSuccess = (details: CreditCardDetails) => {
    setCardDetails(details);
    setCurrentStep('receipt');
  };

  const handleRestart = () => {
    setSelectedPack(null);
    setCardDetails(null);
    setCurrentStep('store');
  };

  return (
    <div className="min-h-screen bg-[#06040a] text-[#f5f3ff] selection:bg-[#7c3aed]/40 selection:text-[#e9d5ff]">
      <AnimatePresence mode="wait">
        {currentStep === 'login' && (
          <motion.div
            key="login-step"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        )}

        {currentStep === 'store' && storeUsername && (
          <motion.div
            key="store-step"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <StoreScreen
              storeUsername={storeUsername}
              onLogout={handleLogout}
              onPackSelect={handlePackSelect}
            />
          </motion.div>
        )}

        {currentStep === 'payment' && selectedPack && (
          <motion.div
            key="payment-step"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PaymentScreen
              tiktokUsername={tiktokUsername}
              selectedPack={selectedPack}
              onBack={() => setCurrentStep('store')}
              onPaymentSuccess={handlePaymentSuccess}
            />
          </motion.div>
        )}

        {currentStep === 'receipt' && selectedPack && cardDetails && storeUsername && (
          <motion.div
            key="receipt-step"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ReceiptScreen
              storeUsername={storeUsername}
              tiktokUsername={tiktokUsername}
              selectedPack={selectedPack}
              cardDetails={cardDetails}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

