import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Users, 
  Clock, 
  Coins, 
  ExternalLink, 
  Copy, 
  Check, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  Sparkles,
  Send,
  RefreshCw,
  Wallet
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_LOCKS, MOCK_MULTI_SIG_SAFES } from '../../data/mockData';

export function LiquidityLocker() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('locks'); // locks, vesting, multisig
  const [locksList, setLocksList] = useState(MOCK_LOCKS);
  const [safesList, setSafesList] = useState(MOCK_MULTI_SIG_SAFES);

  // New Lock Modal State
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);
  const [lockTokenAddress, setLockTokenAddress] = useState('0x384a92c81923485ab89c92134567890abcdef123');
  const [lockAmount, setLockAmount] = useState('5000');
  const [lockDurationDays, setLockDurationDays] = useState('365');
  const [lockType, setLockType] = useState('LP Token');

  // Certificate Modal State
  const [activeCertificate, setActiveCertificate] = useState(null);

  // Vesting Calculator State
  const [claimableVesting, setClaimableVesting] = useState(12500);

  const handleCreateLock = () => {
    setIsLockModalOpen(false);
    triggerCelebration();

    const newLock = {
      id: `lock-${Date.now()}`,
      tokenName: `${lockType === 'LP Token' ? 'DEX LP Pool' : 'Treasury Tokens'}`,
      tokenSymbol: lockType === 'LP Token' ? 'UNI-V2 (TOKEN/ETH)' : 'TOKEN',
      chain: currentNetwork.id,
      type: lockType,
      amount: `${lockAmount} ${lockType === 'LP Token' ? 'LP' : 'Tokens'}`,
      valueUSD: `$${(Number(lockAmount) * 24.5).toLocaleString()}`,
      lockDate: new Date().toISOString().split('T')[0],
      unlockDate: new Date(Date.now() + Number(lockDurationDays) * 86400000).toISOString().split('T')[0],
      daysRemaining: Number(lockDurationDays),
      owner: `${address.substring(0, 6)}...${address.substring(address.length - 4)}`,
      contractAddress: lockTokenAddress,
      status: 'Locked'
    };

    setLocksList([newLock, ...locksList]);

    addNotification({
      title: lang === 'ar' ? 'تم قفل السيولة بنجاح!' : 'Liquidity Locked Successfully!',
      message: `Locked ${lockAmount} for ${lockDurationDays} days on ${currentNetwork.name}`,
      type: 'success'
    });
  };

  const handleSignSafeTransaction = (safeId, txId) => {
    const updated = safesList.map(safe => {
      if (safe.id === safeId) {
        const updatedTxs = safe.pendingTransactions.map(tx => {
          if (tx.txId === txId) {
            return {
              ...tx,
              currentConfirmations: tx.currentConfirmations + 1,
              readyToExecute: tx.currentConfirmations + 1 >= tx.requiredConfirmations
            };
          }
          return tx;
        });
        return { ...safe, pendingTransactions: updatedTxs };
      }
      return safe;
    });

    setSafesList(updated);
    addNotification({
      title: 'Signature Submitted',
      message: `Confirmed transaction ${txId} with threshold authorization.`,
      type: 'success'
    });
  };

  const handleExecuteSafeTransaction = (safeId, txId) => {
    triggerCelebration();
    const updated = safesList.map(safe => {
      if (safe.id === safeId) {
        return {
          ...safe,
          pendingTransactions: safe.pendingTransactions.filter(tx => tx.txId !== txId)
        };
      }
      return safe;
    });
    setSafesList(updated);
    addNotification({
      title: 'Safe Transaction Executed!',
      message: `Transaction ${txId} was executed and finalized on Ethereum.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'قفل السيولة والخزائن متعددة التوقيع (Team Finance & Gnosis Safe)' : 'Liquidity Locker, Vesting & Multi-Sig Vaults'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'إدارة وقفل السيولة والمحافظ الآمنة' : 'Liquidity Lock & Safe Vaults'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'احمِ مستثمريك بقفل سيولة DEX، جدولة الاستحقاق للفرق، وإدارة الخزائن بمحافظ متعددة التوقيع.' : 'Lock LP tokens with cryptographic certificates, schedule linear vesting, and execute multi-sig approvals.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          <button
            onClick={() => setActiveTab('locks')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'locks' ? 'bg-amber-500 text-black font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'أقفال السيولة (LP & Token Locks)' : 'Liquidity & LP Locks'}
          </button>
          <button
            onClick={() => setActiveTab('vesting')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'vesting' ? 'bg-amber-500 text-black font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'جداول الاستحقاق (Vesting)' : 'Token Vesting'}
          </button>
          <button
            onClick={() => setActiveTab('multisig')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'multisig' ? 'bg-amber-500 text-black font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'خزائن Multi-Sig (Gnosis Safe)' : 'Multi-Sig Safe'}
          </button>
        </div>
      </div>

      {/* TAB 1: LP & TOKEN LOCKS */}
      {activeTab === 'locks' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>{lang === 'ar' ? 'الأقفال النشطة والمؤكدة' : 'Active Liquidity & Token Locks'}</span>
            </h2>

            <button
              onClick={() => setIsLockModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 hover:opacity-90 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'قفل سيولة جديد' : 'Create New Lock'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locksList.map((lock) => (
              <div
                key={lock.id}
                className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-amber-500/40 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      {lock.type}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold">
                      {lock.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-white">{lock.tokenName}</h3>
                    <div className="text-[11px] text-gray-400 font-mono">{lock.tokenSymbol}</div>
                  </div>

                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">{lang === 'ar' ? 'الكمية المقفلة:' : 'Locked Amount:'}</span>
                      <span className="font-mono font-bold text-white">{lock.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{lang === 'ar' ? 'القيمة التقديرية:' : 'Value (USD):'}</span>
                      <span className="font-mono font-bold text-emerald-400">{lock.valueUSD}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{lang === 'ar' ? 'تاريخ الفتح:' : 'Unlock Date:'}</span>
                      <span className="font-mono text-amber-300">{lock.unlockDate} ({lock.daysRemaining} days)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveCertificate(lock)}
                    className="flex-1 py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>{lang === 'ar' ? 'شهادة القفل الرقمية' : 'Lock Certificate'}</span>
                  </button>

                  <a
                    href={`${currentNetwork.explorer}/address/${lock.contractAddress}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-400 hover:text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TOKEN VESTING SCHEDULES */}
      {activeTab === 'vesting' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'جدولة استحقاق التوكنات (Linear Vesting)' : 'Linear Token Vesting Vault'}</h2>
                <p className="text-xs text-gray-400">{lang === 'ar' ? 'استحقاق خطي منتظم لتوكنات الفريق والمستشارين والمستثمرين' : 'Time-locked vesting with real-time claimable balance computation'}</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                <span className="text-gray-400 block mb-0.5">Claimable Tokens:</span>
                <span className="font-mono font-bold text-emerald-400 text-base">{claimableVesting.toLocaleString()} AQT</span>
              </div>
            </div>

            {/* Vesting Curve Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-gray-300">
                <span>Vested: 35% (35,000 / 100,000 AQT)</span>
                <span>Cliff: Completed • 8 Months Remaining</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full" style={{ width: '35%' }} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <span className="text-gray-400 block mb-1">Total Allocation</span>
                <span className="font-mono font-bold text-white text-sm">100,000 AQT</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <span className="text-gray-400 block mb-1">Cliff Period</span>
                <span className="font-mono font-bold text-white text-sm">90 Days</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <span className="text-gray-400 block mb-1">Vesting Duration</span>
                <span className="font-mono font-bold text-white text-sm">12 Months</span>
              </div>
            </div>

            <button
              onClick={() => {
                triggerCelebration();
                setClaimableVesting(0);
                addNotification({
                  title: 'Tokens Claimed Successfully!',
                  message: 'Transferred 12,500 AQT to your connected wallet.',
                  type: 'success'
                });
              }}
              disabled={claimableVesting === 0}
              className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 ${
                claimableVesting > 0
                  ? 'bg-gradient-to-r from-emerald-400 to-cyber-cyan text-black shadow-xl shadow-emerald-500/20 hover:opacity-95'
                  : 'bg-gray-800 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>{lang === 'ar' ? 'سحب التوكنات المستحقة الآن' : 'Claim Vested Tokens'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: GNOSIS SAFE MULTI-SIG */}
      {activeTab === 'multisig' && (
        <div className="space-y-6">
          {safesList.map((safe) => (
            <div key={safe.id} className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-6">
              {/* Safe Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black text-white">{safe.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyber-purple/20 text-purple-300 text-xs font-mono font-bold border border-purple-500/30">
                      Threshold: {safe.threshold} of {safe.totalOwners} Signers
                    </span>
                  </div>
                  <div className="font-mono text-xs text-cyber-cyan mt-1">
                    {safe.address}
                  </div>
                </div>

                <div className="text-end">
                  <span className="text-xs text-gray-400 block">{lang === 'ar' ? 'إجمالي رصيد الخزانة:' : 'Total Vault Balance:'}</span>
                  <span className="text-xl font-black font-mono text-white">{safe.balanceUSD}</span>
                </div>
              </div>

              {/* Assets in Safe */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {safe.assets.map((ast, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                    <span className="font-bold text-white font-mono">{ast.symbol}</span>
                    <div className="text-end">
                      <div className="font-mono font-semibold text-gray-200">{ast.amount}</div>
                      <div className="text-[10px] text-gray-400">{ast.usd}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pending Transactions Queue */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>{lang === 'ar' ? 'المعاملات المعلقة بانتظار التوقيعات' : 'Pending Multi-Sig Transactions'}</span>
                </h3>

                <div className="space-y-3">
                  {safe.pendingTransactions.map((tx) => (
                    <div key={tx.txId} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-xs text-white">{tx.title}</div>
                          <div className="font-mono text-[11px] text-gray-400">Recipient: {tx.recipient} • Amount: {tx.amount}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-amber-400 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20">
                            Confirmations: {tx.currentConfirmations} / {tx.requiredConfirmations}
                          </span>

                          {tx.readyToExecute ? (
                            <button
                              onClick={() => handleExecuteSafeTransaction(safe.id, tx.txId)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs flex items-center gap-1 shadow-lg shadow-emerald-500/20 transition-all"
                            >
                              <Send className="w-3 h-3" />
                              <span>Execute Tx</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleSignSafeTransaction(safe.id, tx.txId)}
                              className="px-3 py-1.5 rounded-xl bg-cyber-cyan hover:opacity-90 text-black font-bold text-xs flex items-center gap-1 transition-all"
                            >
                              <Check className="w-3 h-3" />
                              <span>Approve & Sign</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lock Certificate Proof Modal */}
      {activeCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl glass-panel border border-amber-500/40 p-6 shadow-2xl space-y-6 text-center animate-fadeUp">
            <button
              onClick={() => setActiveCertificate(null)}
              className="absolute top-4 end-4 p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                Aether Cryptographic Proof of Lock
              </div>
              <h2 className="text-xl font-black text-white mt-1">Official Proof of Liquidity Lock</h2>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] text-xs space-y-2 text-start">
              <div className="flex justify-between">
                <span className="text-gray-400">Token / LP:</span>
                <span className="font-bold text-white">{activeCertificate.tokenName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Locked Amount:</span>
                <span className="font-mono font-bold text-cyber-cyan">{activeCertificate.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Value:</span>
                <span className="font-mono font-bold text-emerald-400">{activeCertificate.valueUSD}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Locked Until:</span>
                <span className="font-mono font-bold text-amber-400">{activeCertificate.unlockDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Owner:</span>
                <span className="font-mono text-gray-300">{activeCertificate.owner}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveCertificate(null)}
              className="w-full py-3 rounded-xl bg-amber-500 text-black font-bold text-xs hover:opacity-90"
            >
              Close Certificate
            </button>
          </div>
        </div>
      )}

      {/* Create Lock Modal */}
      {isLockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-4 animate-fadeUp">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">{lang === 'ar' ? 'إنشاء قفل سيولة جديد' : 'Create New Lock'}</h3>
              <button onClick={() => setIsLockModalOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Lock Type</label>
                <select
                  value={lockType}
                  onChange={(e) => setLockType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white outline-none"
                >
                  <option value="LP Token" className="bg-[#090d16]">DEX Pair LP Token</option>
                  <option value="Standard Token" className="bg-[#090d16]">Standard ERC20/BEP20 Token</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Token or LP Pair Address</label>
                <input
                  type="text"
                  value={lockTokenAddress}
                  onChange={(e) => setLockTokenAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Amount to Lock</label>
                <input
                  type="number"
                  value={lockAmount}
                  onChange={(e) => setLockAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Lock Duration (Days)</label>
                <input
                  type="number"
                  value={lockDurationDays}
                  onChange={(e) => setLockDurationDays(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                />
              </div>

              <button
                onClick={handleCreateLock}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs mt-2 hover:opacity-90"
              >
                Confirm & Lock on Chain 🔒
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
