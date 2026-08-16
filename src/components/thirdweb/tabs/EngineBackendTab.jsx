import React, { useState } from 'react';
import { 
  Server, 
  Key, 
  Activity, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Plus, 
  Zap, 
  ShieldCheck, 
  Sliders 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function EngineBackendTab() {
  const { currentNetwork, addNotification, triggerCelebration } = useWeb3();
  const { lang } = useLanguage();

  const [backendWallets, setBackendWallets] = useState([
    { id: 'bw-1', label: 'Primary Relayer Admin', address: '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0', balance: '4.82 ETH', type: 'Local Signer' },
    { id: 'bw-2', label: 'AWS KMS Backend Signer', address: '0x71C8360d84411122a276Ff8a6A75276D3800392A', balance: '12.50 ETH', type: 'AWS KMS Key' }
  ]);

  const [transactionQueue, setTransactionQueue] = useState([
    { queueId: 'q-9021', functionName: 'mintTo(0xUser, 1)', status: 'Mined', gasPrice: '24 Gwei', duration: '1.4s', txHash: '0x9948...102a' },
    { queueId: 'q-9022', functionName: 'transferBatch(0xRecipients)', status: 'Mined', gasPrice: '22 Gwei', duration: '2.1s', txHash: '0x384a...920b' },
    { queueId: 'q-9023', functionName: 'claimRewards()', status: 'Queued', gasPrice: '26 Gwei', duration: 'Pending', txHash: '0xbb4c...441c' }
  ]);

  const handleCreateBackendWallet = () => {
    triggerCelebration();
    const newAddr = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newW = {
      id: `bw-${Date.now()}`,
      label: `Automated Signer #${backendWallets.length + 1}`,
      address: newAddr,
      balance: '1.00 ETH',
      type: 'Managed Server Key'
    };
    setBackendWallets([...backendWallets, newW]);
    addNotification({ title: 'Backend Wallet Created', message: 'Ready for automated HTTP API transactions.', type: 'success' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-mono font-bold border border-teal-500/30">
              Thirdweb Engine
            </span>
            <span className="text-xs text-gray-400">High-Throughput Backend Transaction Relayer</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {lang === 'ar' ? 'محرك معاملات السيرفر (Thirdweb Engine)' : 'Backend Transaction Relayer & Nonce Engine'}
          </h2>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'إدارة محافظ السيرفر، تسريع المعاملات تلقائياً، ومعالجة آلاف الحركات في الثانية بدون توقف.' : 'Enterprise-grade transaction relayer that handles nonce queuing, gas spikes, and private keys.'}
          </p>
        </div>

        <button
          onClick={handleCreateBackendWallet}
          className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-teal-950/40"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Create Backend Signer</span>
        </button>
      </div>

      {/* Backend Wallets & Queue Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Signers (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-teal-400" />
              <span>Backend Signer Wallets</span>
            </h3>

            <div className="space-y-2.5">
              {backendWallets.map((w) => (
                <div key={w.id} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1 text-xs font-mono">
                  <div className="flex items-center justify-between text-white font-bold">
                    <span>{w.label}</span>
                    <span className="text-teal-300">{w.balance}</span>
                  </div>
                  <div className="text-[10px] text-gray-400 truncate">{w.address}</div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/[0.04] text-gray-400 inline-block mt-1">
                    {w.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transaction Nonce Queue (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyber-cyan" />
              <span>Live Engine Nonce Queue & Relayer</span>
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {transactionQueue.map((q) => (
                <div key={q.queueId} className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white text-[11px]">{q.functionName}</div>
                    <div className="text-[10px] text-gray-400">Queue ID: {q.queueId} • Gas: {q.gasPrice}</div>
                  </div>

                  <div className="text-end">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      q.status === 'Mined' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400 animate-pulse'
                    }`}>
                      {q.status}
                    </span>
                    <span className="text-[10px] text-gray-500 block mt-0.5">{q.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
