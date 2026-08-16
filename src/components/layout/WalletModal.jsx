import React from 'react';
import { X, CheckCircle, ExternalLink, ShieldCheck, Wallet, ArrowRight } from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function WalletModal() {
  const { isWalletModalOpen, setIsWalletModalOpen, isConnected, walletType, address, connectWallet, disconnectWallet, balance, currentNetwork } = useWeb3();
  const { lang } = useLanguage();

  if (!isWalletModalOpen) return null;

  const walletProviders = [
    {
      id: 'MetaMask',
      name: 'MetaMask',
      icon: '🦊',
      desc: lang === 'ar' ? 'المحفظة الأكثر شيوعاً لشبكات EVM' : 'Popular Web3 wallet for Ethereum & EVM chains',
      recommended: true,
      chains: ['Ethereum', 'BSC', 'Polygon', 'Arbitrum', 'Base']
    },
    {
      id: 'Phantom',
      name: 'Phantom',
      icon: '👻',
      desc: lang === 'ar' ? 'المحفظة الرائدة لشبكة سولانا (Solana)' : 'Leading wallet for Solana & Multi-chain',
      recommended: false,
      chains: ['Solana', 'Ethereum', 'Polygon']
    },
    {
      id: 'TronLink',
      name: 'TronLink',
      icon: '⚡',
      desc: lang === 'ar' ? 'محفظة شبكة ترون الرسمية (TRC20)' : 'Official TRON Network Web3 wallet',
      recommended: false,
      chains: ['TRON']
    },
    {
      id: 'WalletConnect',
      name: 'WalletConnect',
      icon: '📱',
      desc: lang === 'ar' ? 'مسح رمز QR للربط مع أي محفظة موبايل' : 'Scan QR code to connect mobile wallets',
      recommended: false,
      chains: ['All Chains']
    },
    {
      id: 'Coinbase',
      name: 'Coinbase Wallet',
      icon: '🔵',
      desc: lang === 'ar' ? 'محفظة كوين بيس الذاتية' : 'Self-custody crypto wallet by Coinbase',
      recommended: false,
      chains: ['EVM', 'Solana']
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-2xl glass-panel border border-white/[0.1] p-6 shadow-2xl animate-fadeUp">
        {/* Close Button */}
        <button
          onClick={() => setIsWalletModalOpen(false)}
          className="absolute top-4 end-4 p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              {isConnected 
                ? (lang === 'ar' ? 'إدارة المحفظة المتصلة' : 'Connected Wallet')
                : (lang === 'ar' ? 'ربط محفظة Web3' : 'Connect Web3 Wallet')
              }
            </h3>
            <p className="text-xs text-gray-400">
              {lang === 'ar' ? 'اختر مزود المحفظة للتفاعل مع المنصة' : 'Select your wallet provider to interact with the platform'}
            </p>
          </div>
        </div>

        {isConnected ? (
          /* Connected State Info & Disconnect */
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">{lang === 'ar' ? 'المحفظة النشطة:' : 'Active Wallet:'}</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <span>{walletType}</span>
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">{lang === 'ar' ? 'العنوان:' : 'Address:'}</span>
                <span className="font-mono text-cyber-cyan text-[11px] bg-cyber-cyan/10 px-2 py-1 rounded border border-cyber-cyan/20">
                  {address}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">{lang === 'ar' ? 'الرصيد المتاح:' : 'Available Balance:'}</span>
                <span className="font-mono font-bold text-white text-sm">
                  {balance} {currentNetwork.symbol}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">{lang === 'ar' ? 'الشبكة الحالية:' : 'Current Network:'}</span>
                <span className="font-semibold text-gray-200 flex items-center gap-1">
                  <span>{currentNetwork.icon}</span>
                  <span>{currentNetwork.name}</span>
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={disconnectWallet}
                className="flex-1 py-2.5 px-4 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 font-bold text-xs transition-colors"
              >
                {lang === 'ar' ? 'فصل المحفظة' : 'Disconnect Wallet'}
              </button>
              <button
                onClick={() => setIsWalletModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-cyber-cyan text-black font-bold text-xs hover:opacity-90 transition-opacity"
              >
                {lang === 'ar' ? 'تم' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          /* Connect Wallet List */
          <div className="space-y-2.5">
            {walletProviders.map((w) => (
              <button
                key={w.id}
                onClick={() => connectWallet(w.id)}
                className="w-full p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-cyber-cyan/40 text-start flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{w.icon}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white group-hover:text-cyber-cyan transition-colors">{w.name}</span>
                      {w.recommended && (
                        <span className="px-1.5 py-0.5 rounded bg-cyber-cyan/15 text-cyber-cyan text-[10px] font-bold border border-cyber-cyan/30">
                          {lang === 'ar' ? 'موصى به' : 'Popular'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-400 line-clamp-1">{w.desc}</p>
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 text-gray-400 group-hover:text-cyber-cyan transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            ))}

            <div className="pt-3 text-center">
              <span className="text-[11px] text-gray-500 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {lang === 'ar' ? 'اتصال آمن ومشفر بنسبة 100% عبر بروتوكولات Web3 الرسمية' : '100% End-to-end encrypted non-custodial Web3 connection'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
