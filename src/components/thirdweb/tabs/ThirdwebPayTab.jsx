import React, { useState } from 'react';
import { 
  CreditCard, 
  ArrowRightLeft, 
  Zap, 
  CheckCircle2, 
  DollarSign, 
  Layers, 
  RefreshCw, 
  ArrowRight, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function ThirdwebPayTab() {
  const { currentNetwork, addNotification, triggerCelebration } = useWeb3();
  const { lang } = useLanguage();

  const [payMode, setPayMode] = useState('card'); // card, bridge
  
  // Card Form State
  const [fiatAmount, setFiatAmount] = useState('100');
  const [fiatCurrency, setFiatCurrency] = useState('USD');
  const [targetCrypto, setTargetCrypto] = useState('ETH');
  const [isProcessingPay, setIsProcessingPay] = useState(false);

  // Bridge / Swap Form State
  const [fromChain, setFromChain] = useState('Arbitrum One');
  const [toChain, setToChain] = useState('Polygon');
  const [swapAmount, setSwapAmount] = useState('0.5');

  const handleCardPurchase = () => {
    setIsProcessingPay(true);
    setTimeout(() => {
      setIsProcessingPay(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: 'Thirdweb Pay: Card Payment Successful!',
        message: `Purchased $${fiatAmount} ${fiatCurrency} worth of ${targetCrypto} delivered directly to wallet.`,
        txHash: mockTx,
        type: 'success'
      });
    }, 1800);
  };

  const handleCrossChainSwap = () => {
    setIsProcessingPay(true);
    setTimeout(() => {
      setIsProcessingPay(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: 'Cross-Chain Swap Finalized!',
        message: `Swapped ${swapAmount} ETH on ${fromChain} to ${toChain} in 1 seamless click.`,
        txHash: mockTx,
        type: 'success'
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
            Thirdweb Pay Gateway
          </span>
          <span className="text-xs text-gray-400">Credit Card On-Ramp & Cross-Chain Swaps</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'بوابة الدفع بالبطاقات البنكية والتجسير (Thirdweb Pay)' : 'Fiat On-Ramp & Cross-Chain Checkout'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'تمكين المستخدمين من الشراء بالفيزا والماستركارد، والتجسير التلقائي بين الشبكات بضغطة واحدة.' : 'Allow mainstream users to buy tokens and NFTs with credit cards or pay with crypto from any other chain.'}
        </p>
      </div>

      {/* Pay Mode Switcher */}
      <div className="flex p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-bold max-w-md">
        <button
          onClick={() => setPayMode('card')}
          className={`flex-1 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 ${
            payMode === 'card' ? 'bg-gradient-to-r from-emerald-500 to-cyan-400 text-black shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Credit Card (Fiat On-Ramp)</span>
        </button>
        <button
          onClick={() => setPayMode('bridge')}
          className={`flex-1 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 ${
            payMode === 'bridge' ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          <ArrowRightLeft className="w-4 h-4" />
          <span>Cross-Chain Bridge</span>
        </button>
      </div>

      {/* Mode 1: Credit Card */}
      {payMode === 'card' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-emerald-500/30 space-y-5 shadow-2xl">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              <span>Buy Crypto with Visa / Mastercard / Apple Pay</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">You Pay (Fiat Amount)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={fiatAmount}
                    onChange={(e) => setFiatAmount(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono text-base font-bold outline-none"
                  />
                  <select
                    value={fiatCurrency}
                    onChange={(e) => setFiatCurrency(e.target.value)}
                    className="w-24 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono font-bold"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="AED">AED (د.إ)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">You Receive</label>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between font-mono">
                  <span className="text-white text-base font-bold">
                    ~{(Number(fiatAmount || 0) / 2850).toFixed(4)} {targetCrypto}
                  </span>
                  <span className="text-xs text-gray-400">on {currentNetwork.name}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1 text-[11px] font-mono text-gray-400">
                <div className="flex justify-between">
                  <span>Exchange Rate:</span>
                  <span className="text-white">1 ETH = $2,850.00 USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Network Gas + Fee:</span>
                  <span className="text-emerald-400 font-bold">$1.20 (0.0% Thirdweb fee promo)</span>
                </div>
              </div>

              <button
                onClick={handleCardPurchase}
                disabled={isProcessingPay}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-emerald-950/50"
              >
                {isProcessingPay ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <CreditCard className="w-4 h-4 text-black" />}
                <span>Pay with Card via Stripe & Deliver Crypto ⚡</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Cross-Chain Bridge & Swap */}
      {payMode === 'bridge' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-cyan-500/30 space-y-5 shadow-2xl">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-cyan-400" />
              <span>Cross-Chain Route Optimizer</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 block mb-1">From Network</label>
                  <select
                    value={fromChain}
                    onChange={(e) => setFromChain(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                  >
                    <option value="Arbitrum One">Arbitrum One</option>
                    <option value="Optimism">Optimism</option>
                    <option value="Base">Base L2</option>
                    <option value="Ethereum">Ethereum</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">To Destination Network</label>
                  <select
                    value={toChain}
                    onChange={(e) => setToChain(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                  >
                    <option value="Polygon">Polygon</option>
                    <option value="BNB Chain">BNB Chain</option>
                    <option value="zkSync Era">zkSync Era</option>
                    <option value="Avalanche">Avalanche</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Amount to Swap</label>
                <input
                  type="number"
                  value={swapAmount}
                  onChange={(e) => setSwapAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono text-base font-bold outline-none"
                />
              </div>

              <button
                onClick={handleCrossChainSwap}
                disabled={isProcessingPay}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-cyan-950/50"
              >
                {isProcessingPay ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <ArrowRightLeft className="w-4 h-4 text-black" />}
                <span>Execute Cross-Chain Bridge in 1 Click</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
