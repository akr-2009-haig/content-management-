import React, { useState } from 'react';
import { 
  ArrowDown, 
  Settings, 
  Zap, 
  RefreshCw, 
  X, 
  CheckCircle2, 
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function InstantSwapModal({ isOpen, onClose }) {
  const { currentNetwork, balance, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [fromToken, setFromToken] = useState({ symbol: currentNetwork.symbol, name: currentNetwork.name, icon: currentNetwork.icon });
  const [toToken, setToToken] = useState({ symbol: 'USDT', name: 'Tether USD', icon: '💵' });
  const [fromAmount, setFromAmount] = useState('1.0');
  const [slippage, setSlippage] = useState('0.5');
  const [isSwapping, setIsSwapping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (!isOpen) return null;

  const toAmount = (parseFloat(fromAmount || 0) * 2850).toFixed(2);

  const handleSwapTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
  };

  const handleExecuteSwap = () => {
    setIsSwapping(true);
    setTimeout(() => {
      setIsSwapping(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: 'DEX Swap Completed!',
        message: `Swapped ${fromAmount} ${fromToken.symbol} for ${toAmount} ${toToken.symbol} on ${currentNetwork.name}`,
        txHash: mockTx,
        type: 'success'
      });
      onClose();
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-3xl glass-panel border border-cyber-cyan/30 p-6 shadow-2xl space-y-5 animate-fadeUp">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyber-cyan" />
            <h3 className="font-bold text-white text-base">Instant DEX Swap</h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
              title="Slippage Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slippage Settings Drawer */}
        {showSettings && (
          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs animate-fadeUp">
            <div className="text-[11px] text-gray-400">Slippage Tolerance:</div>
            <div className="flex gap-2 font-mono">
              {['0.1', '0.5', '1.0', '2.0'].map(sl => (
                <button
                  key={sl}
                  onClick={() => setSlippage(sl)}
                  className={`flex-1 py-1 rounded-lg border text-center ${
                    slippage === sl ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan font-bold' : 'bg-white/[0.04] border-white/[0.08] text-gray-300'
                  }`}
                >
                  {sl}%
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Swap Form */}
        <div className="space-y-2 text-xs">
          {/* Pay Input Box */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-gray-400 font-mono">
              <span>You Pay</span>
              <span>Balance: {balance} {fromToken.symbol}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="w-full bg-transparent text-2xl font-black font-mono text-white outline-none"
                placeholder="0.0"
              />

              <div className="px-3 py-1.5 rounded-xl bg-white/[0.08] border border-white/[0.1] flex items-center gap-1.5 text-white font-bold font-mono">
                <span>{fromToken.icon}</span>
                <span>{fromToken.symbol}</span>
              </div>
            </div>
          </div>

          {/* Switch Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={handleSwapTokens}
              className="p-2 rounded-xl bg-[#090d16] border border-white/[0.15] text-cyber-cyan hover:scale-110 transition-transform shadow-lg"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

          {/* Receive Input Box */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-gray-400 font-mono">
              <span>You Receive (Estimated)</span>
              <span>Rate: 1 ETH = 2,850 USDT</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={toAmount}
                disabled
                className="w-full bg-transparent text-2xl font-black font-mono text-emerald-400 outline-none"
              />

              <div className="px-3 py-1.5 rounded-xl bg-white/[0.08] border border-white/[0.1] flex items-center gap-1.5 text-white font-bold font-mono">
                <span>{toToken.icon}</span>
                <span>{toToken.symbol}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Route Info */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[11px] font-mono text-gray-400 space-y-1">
          <div className="flex justify-between">
            <span>Routing:</span>
            <span className="text-gray-200">{fromToken.symbol} → Uniswap V3 Pool → {toToken.symbol}</span>
          </div>
          <div className="flex justify-between">
            <span>Price Impact:</span>
            <span className="text-emerald-400 font-bold">&lt; 0.01%</span>
          </div>
          <div className="flex justify-between">
            <span>Network Fee:</span>
            <span className="text-gray-200">~$1.40 (0.00049 ETH)</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleExecuteSwap}
          disabled={isSwapping || !fromAmount}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-cyber-cyan/20 transition-all"
        >
          {isSwapping ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
          <span>Swap Tokens Now ⚡</span>
        </button>
      </div>
    </div>
  );
}
