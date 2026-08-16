import React, { useState } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Flame, 
  Plus, 
  ExternalLink, 
  Copy, 
  Check, 
  RefreshCw, 
  Coins, 
  AlertTriangle, 
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function SolanaSmithiiHub() {
  const { addNotification, triggerCelebration, address } = useWeb3();
  const { lang } = useLanguage();

  const [activeSubTab, setActiveSubTab] = useState('authorities'); // authorities, openbook, raydium, multisend
  const [tokenAddress, setTokenAddress] = useState('So11111111111111111111111111111111111111112');
  
  // Revoke States
  const [mintRevoked, setMintRevoked] = useState(false);
  const [freezeRevoked, setFreezeRevoked] = useState(false);
  const [metaRevoked, setMetaRevoked] = useState(false);
  const [isRevoking, setIsRevoking] = useState(false);

  // OpenBook State
  const [baseMint, setBaseMint] = useState('So11111111111111111111111111111111111111112');
  const [quoteMint, setQuoteMint] = useState('WSOL (So11111111111111111111111111111111111111112)');
  const [minOrderSize, setMinOrderSize] = useState('1');
  const [minPriceTick, setMinPriceTick] = useState('0.00001');
  const [marketLengthMode, setMarketLengthMode] = useState('micro'); // micro (0.29 SOL), standard (2.8 SOL)
  const [createdMarketId, setCreatedMarketId] = useState(null);
  const [isCreatingMarket, setIsCreatingMarket] = useState(false);

  // Raydium Pool State
  const [poolBaseAmount, setPoolBaseAmount] = useState('800000000');
  const [poolSolAmount, setPoolSolAmount] = useState('25');
  const [isCreatingPool, setIsCreatingPool] = useState(false);

  const handleRevokeAuthority = (type) => {
    setIsRevoking(true);
    setTimeout(() => {
      setIsRevoking(false);
      triggerCelebration();
      if (type === 'mint') setMintRevoked(true);
      if (type === 'freeze') setFreezeRevoked(true);
      if (type === 'metadata') setMetaRevoked(true);

      addNotification({
        title: 'Solana Authority Revoked!',
        message: `Successfully revoked ${type.toUpperCase()} authority on Solana Mainnet.`,
        type: 'success'
      });
    }, 1200);
  };

  const handleCreateOpenBookMarket = () => {
    setIsCreatingMarket(true);
    setTimeout(() => {
      setIsCreatingMarket(false);
      triggerCelebration();
      const mockMarketId = 'Market' + Array.from({ length: 38 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setCreatedMarketId(mockMarketId);

      addNotification({
        title: 'OpenBook Market ID Created!',
        message: `Generated Solana OpenBook Market ID: ${mockMarketId.substring(0, 10)}... (Cost: ${marketLengthMode === 'micro' ? '0.29' : '2.8'} SOL)`,
        type: 'success'
      });
    }, 1800);
  };

  const handleCreateRaydiumPool = () => {
    setIsCreatingPool(true);
    setTimeout(() => {
      setIsCreatingPool(false);
      triggerCelebration();
      addNotification({
        title: 'Raydium AMM Pool Live!',
        message: `Created Raydium V4 pool with ${poolSolAmount} SOL + ${poolBaseAmount} tokens.`,
        type: 'success'
      });
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'حزمة أدوات سولانا الاحترافية (Smithii & SolGenerator)' : 'Solana SPL Token Power Suite (Smithii / SolGenerator Style)'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'أدوات إدارة وإطلاق توكنات سولانا' : 'Solana SPL Ecosystem Suite'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'إسقاط صلاحيات التوكن (Revoke Authorities)، إنشاء OpenBook Market ID بتكلفة مخفضة، وإطلاق حوض السيولة على Raydium.' : 'Revoke authorities, generate micro OpenBook market IDs, and deploy Raydium liquidity pools.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'authorities', label: lang === 'ar' ? 'إسقاط الصلاحيات (Revoke)' : 'Revoke Authorities' },
            { id: 'openbook', label: lang === 'ar' ? 'سوق OpenBook Market' : 'OpenBook Market ID' },
            { id: 'raydium', label: lang === 'ar' ? 'حوض Raydium LP' : 'Raydium LP Creator' }
          ].map(tb => (
            <button
              key={tb.id}
              onClick={() => setActiveSubTab(tb.id)}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                activeSubTab === tb.id ? 'bg-[#14f195] text-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: REVOKE AUTHORITIES (MINT, FREEZE, METADATA) */}
      {activeSubTab === 'authorities' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">
                {lang === 'ar' ? 'إسقاط وتثبيت صلاحيات التوكن (Solana Authority Manager)' : 'Solana SPL Token Authority Revoker'}
              </h2>
              <p className="text-xs text-gray-400">
                {lang === 'ar' ? 'خطوة إلزامية لبناء ثقة المستثمرين والحصول على شارات الأمان في DexScreener و Birdeye.' : 'Essential for investor trust & getting green security badges on DexScreener & Birdeye.'}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-gray-400 block mb-1">SPL Token Mint Address</label>
              <input
                type="text"
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none focus:border-[#14f195]"
              />
            </div>

            {/* 3 Authorities Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* 1. Revoke Mint */}
              <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">1. Revoke Mint</span>
                    {mintRevoked ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                        Revoked ✓
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {lang === 'ar' ? 'يجعل المعروض الكلي ثابتاً 100% ويمنع صك أي توكن إضافي.' : 'Locks total supply forever. No more tokens can ever be minted.'}
                  </p>
                </div>

                <button
                  onClick={() => handleRevokeAuthority('mint')}
                  disabled={mintRevoked || isRevoking}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 ${
                    mintRevoked
                      ? 'bg-white/[0.05] text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-[#14f195] text-black hover:opacity-95'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{mintRevoked ? 'Mint Authority Revoked' : 'Revoke Mint Authority'}</span>
                </button>
              </div>

              {/* 2. Revoke Freeze */}
              <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">2. Revoke Freeze</span>
                    {freezeRevoked ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                        Revoked ✓
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {lang === 'ar' ? 'يزيل القدرة على تجميد محافظ حاملي التوكن، ويزيل تحذير الخطر في المنصات.' : 'Prevents freezing user token accounts. Removes blacklist risk badge.'}
                  </p>
                </div>

                <button
                  onClick={() => handleRevokeAuthority('freeze')}
                  disabled={freezeRevoked || isRevoking}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 ${
                    freezeRevoked
                      ? 'bg-white/[0.05] text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-[#14f195] text-black hover:opacity-95'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{freezeRevoked ? 'Freeze Authority Revoked' : 'Revoke Freeze Authority'}</span>
                </button>
              </div>

              {/* 3. Revoke Metadata */}
              <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">3. Make Immutable</span>
                    {metaRevoked ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                        Immutable ✓
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold">
                        Mutable
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {lang === 'ar' ? 'تثبيت الاسم والشعار والوصف على شبكة Arweave/IPFS بشكل غير قابل للتعديل.' : 'Permanently locks token name, symbol & logo metadata on-chain.'}
                  </p>
                </div>

                <button
                  onClick={() => handleRevokeAuthority('metadata')}
                  disabled={metaRevoked || isRevoking}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 ${
                    metaRevoked
                      ? 'bg-white/[0.05] text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-[#14f195] text-black hover:opacity-95'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{metaRevoked ? 'Metadata Immutable' : 'Revoke Metadata Update'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: OPENBOOK MARKET ID CREATOR */}
      {activeSubTab === 'openbook' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">
                {lang === 'ar' ? 'إنشاء سوق OpenBook Market ID' : 'Solana OpenBook Market ID Creator'}
              </h2>
              <p className="text-xs text-gray-400">
                {lang === 'ar' ? 'مطلب إلزامي قبل إنشاء حوض سيولة Raydium على سولانا. نوفر خيار Micro Market لتوفير أكثر من 85% من رسوم SOL.' : 'Prerequisite to create a Raydium LP pool. Our micro-queue optimizer saves ~2.5 SOL in account rent!'}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Base Token Mint (Your Token)</label>
                <input
                  type="text"
                  value={baseMint}
                  onChange={(e) => setBaseMint(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Quote Token Mint</label>
                <input
                  type="text"
                  value={quoteMint}
                  disabled
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono text-gray-400"
                />
              </div>

              {/* Market Size Optimization Selector */}
              <div className="space-y-2">
                <label className="text-gray-400 block">Queue Length & Rent Cost</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setMarketLengthMode('micro')}
                    className={`p-3.5 rounded-xl border text-start ${
                      marketLengthMode === 'micro'
                        ? 'bg-[#14f195]/20 border-[#14f195] text-white shadow-lg shadow-[#14f195]/10'
                        : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">Micro Market (0.29 SOL)</div>
                    <div className="text-[10px] text-emerald-400">🔥 Recommended for Meme & Community Coins (Save 2.5 SOL)</div>
                  </button>

                  <button
                    onClick={() => setMarketLengthMode('standard')}
                    className={`p-3.5 rounded-xl border text-start ${
                      marketLengthMode === 'standard'
                        ? 'bg-purple-500/20 border-purple-500 text-white'
                        : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">Standard Market (2.8 SOL)</div>
                    <div className="text-[10px] text-gray-400">High TPS institutional grade</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 block mb-1">Min Order Size</label>
                  <input
                    type="text"
                    value={minOrderSize}
                    onChange={(e) => setMinOrderSize(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Min Price Tick</label>
                  <input
                    type="text"
                    value={minPriceTick}
                    onChange={(e) => setMinPriceTick(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                  />
                </div>
              </div>

              <button
                onClick={handleCreateOpenBookMarket}
                disabled={isCreatingMarket}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-[#14f195] text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-[#14f195]/20"
              >
                {isCreatingMarket ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
                <span>Generate OpenBook Market ID (0.29 SOL)</span>
              </button>

              {createdMarketId && (
                <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/30 space-y-2 animate-fadeUp">
                  <span className="text-[10px] text-gray-400 uppercase font-mono block">Your OpenBook Market ID:</span>
                  <div className="font-mono text-emerald-300 text-xs break-all">{createdMarketId}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: RAYDIUM LP POOL CREATOR */}
      {activeSubTab === 'raydium' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">
                {lang === 'ar' ? 'إنشاء حوض سيولة Raydium AMM V4' : 'Raydium Liquidity Pool Creator'}
              </h2>
              <p className="text-xs text-gray-400">
                {lang === 'ar' ? 'ربط التوكن مع SOL وبدء التداول الفوري على شبكة سولانا.' : 'Initialize Raydium V4 AMM pool and add liquidity for public trading.'}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 block mb-1">Base Token Amount (e.g. 80%)</label>
                  <input
                    type="text"
                    value={poolBaseAmount}
                    onChange={(e) => setPoolBaseAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Quote SOL Amount</label>
                  <input
                    type="text"
                    value={poolSolAmount}
                    onChange={(e) => setPoolSolAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-400">Initial Price:</span>
                <span className="font-mono font-bold text-[#14f195]">
                  1 SOL = {(Number(poolBaseAmount) / Number(poolSolAmount)).toLocaleString()} Tokens
                </span>
              </div>

              <button
                onClick={handleCreateRaydiumPool}
                disabled={isCreatingPool}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 via-[#14f195] to-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl"
              >
                {isCreatingPool ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Rocket className="w-4 h-4 text-black" />}
                <span>Create Raydium Pool & Launch Trading 🚀</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
