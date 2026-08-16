import React, { useState, useEffect } from 'react';
import { 
  Waves, 
  Play, 
  Pause, 
  Coins, 
  Clock, 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  Plus, 
  Zap, 
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function TokenStreamer() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [streamAmount, setStreamAmount] = useState(1248.421950);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Stream State
  const [recipient, setRecipient] = useState('0x384a92c81923485ab89c92134567890abcdef123');
  const [totalDeposit, setTotalDeposit] = useState('5000');
  const [durationDays, setDurationDays] = useState('30');

  // Real-time ticking stream simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setStreamAmount(prev => prev + 0.0001928);
    }, 200);
    return () => clearInterval(timer);
  }, []);

  const handleWithdraw = () => {
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      triggerCelebration();
      const withdrawn = streamAmount.toFixed(4);
      setStreamAmount(0);
      addNotification({
        title: 'Streamed Funds Withdrawn!',
        message: `Withdrew ${withdrawn} USDC directly to your wallet.`,
        type: 'success'
      });
    }, 1200);
  };

  const handleCreateStream = () => {
    setIsModalOpen(false);
    triggerCelebration();
    addNotification({
      title: 'Real-Time Stream Initialized!',
      message: `Started streaming ${totalDeposit} USDC to ${recipient.substring(0, 8)}... over ${durationDays} days.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-2">
            <Waves className="w-3.5 h-3.5 animate-pulse" />
            <span>{lang === 'ar' ? 'البث المالي اللحظي المستمر (Sablier & Superfluid Style)' : 'Continuous Real-Time Money & Token Streaming'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'البث والتدفق المالي المستمر (Token Streaming)' : 'Real-Time Token Streaming'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'دفع الرواتب والمكافآت والمنح ثانية بثانية بدون انتظار نهاية الشهر مع إمكانية السحب في أي لحظة.' : 'Stream salaries, grants, and vesting second-by-second with continuous on-chain withdrawal.'}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyber-cyan text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all"
        >
          <Plus className="w-3.5 h-3.5 text-black" />
          <span>{lang === 'ar' ? 'إنشاء بث مالي جديد' : 'Create Stream'}</span>
        </button>
      </div>

      {/* Live Stream Active Card */}
      <div className="p-8 rounded-3xl glass-panel border border-blue-500/30 bg-gradient-to-br from-blue-950/30 via-[#090d16] to-[#04060a] space-y-6 text-center shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-mono font-bold flex items-center gap-1.5 border border-blue-500/30">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            <span>STREAMING LIVE (0.001928 USDC / sec)</span>
          </span>
          <span className="text-xs text-gray-400 font-mono">Stream #10492</span>
        </div>

        {/* Ticking Balance Display */}
        <div className="space-y-2">
          <div className="text-xs text-gray-400 uppercase tracking-widest font-mono">Available Unclaimed Balance</div>
          <div className="text-4xl lg:text-6xl font-black font-mono cyber-gradient-text tracking-tight">
            ${streamAmount.toFixed(6)}
          </div>
          <div className="text-xs text-emerald-400 font-mono font-semibold">
            Streaming from Core Treasury → {address.substring(0, 10)}...
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 max-w-xl mx-auto">
          <div className="flex justify-between text-xs font-mono text-gray-300">
            <span>Streamed: 24.9% ($1,248 / $5,000 USDC)</span>
            <span>22 Days Remaining</span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/[0.08] overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 via-cyber-cyan to-emerald-400 rounded-full" style={{ width: '24.9%' }} />
          </div>
        </div>

        {/* Withdraw CTA */}
        <button
          onClick={handleWithdraw}
          disabled={isWithdrawing || streamAmount === 0}
          className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 via-cyber-cyan to-emerald-400 text-black font-bold text-xs flex items-center justify-center gap-2 mx-auto hover:opacity-95 shadow-xl shadow-blue-500/20 transition-all"
        >
          {isWithdrawing ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
          <span>{lang === 'ar' ? 'سحب المبلغ المتدفق إلى محفظتك الآن' : 'Withdraw Available Streamed USDC'}</span>
        </button>
      </div>

      {/* Create Stream Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-4 animate-fadeUp">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">{lang === 'ar' ? 'إنشاء تدفق مالي مستمر' : 'Create Real-Time Stream'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Recipient Address</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Total Amount (USDC)</label>
                <input
                  type="number"
                  value={totalDeposit}
                  onChange={(e) => setTotalDeposit(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Duration (Days)</label>
                <input
                  type="number"
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <button
                onClick={handleCreateStream}
                className="w-full py-3.5 rounded-xl bg-blue-500 text-black font-bold text-xs mt-2 hover:opacity-90"
              >
                Start Continuous Money Stream 🌊
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
