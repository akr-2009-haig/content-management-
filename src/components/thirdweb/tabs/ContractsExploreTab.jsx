import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  ShoppingBag, 
  Coins, 
  Flame, 
  Zap, 
  Copy, 
  Check, 
  ExternalLink, 
  CheckCircle2, 
  Plus, 
  Sliders, 
  ShieldCheck, 
  Clock, 
  Users, 
  Code2, 
  ArrowRight 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function ContractsExploreTab() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [selectedContractType, setSelectedContractType] = useState('nft-drop'); // nft-drop, marketplace, staking, erc6551
  const [activeDeployModal, setActiveDeployModal] = useState(null);
  const [copiedSdk, setCopiedSdk] = useState(false);

  // NFT Drop State
  const [nftName, setNftName] = useState('Aether Cyber Genesis NFT');
  const [nftSymbol, setNftSymbol] = useState('ACGEN');
  const [royaltyPercent, setRoyaltyPercent] = useState('5.0');
  const [claimPhasePrice, setClaimPhasePrice] = useState('0.05');
  const [maxPerWallet, setMaxPerWallet] = useState('3');
  const [claimPhaseName, setClaimPhaseName] = useState('Public Phase');
  const [isDeploying, setIsDeploying] = useState(false);

  // Marketplace State
  const [marketFee, setMarketFee] = useState('2.5');

  const contractsList = [
    {
      id: 'nft-drop',
      title: 'NFT Drop (ERC-721A)',
      titleAr: 'مجموعة بطاقات رقمية مع مراحل سك (NFT Drop)',
      category: 'NFTs',
      badge: 'Claim Phases',
      desc: 'Gas-optimized ERC-721A collection with multiple claim phases, allowlists, and delayed reveal.',
      descAr: 'مجموعة NFT موفرة للغاز مع مراحل سك مخصصة، قوائم بيضاء، وكشف متأخر للصور.',
      icon: Sparkles,
      color: 'from-pink-500/20 to-purple-600/20 text-pink-400 border-pink-500/30'
    },
    {
      id: 'marketplace',
      title: 'Marketplace V3 (Direct & Auctions)',
      titleAr: 'سوق تداول متكامل (Marketplace V3)',
      category: 'Marketplace',
      badge: 'Direct & Auction',
      desc: 'Decentralized NFT marketplace supporting direct listings, English auctions, and platform fees.',
      descAr: 'سوق تداول لامركزي يدعم البيع المباشر والمزادات العلنية وعوائد المنصة.',
      icon: ShoppingBag,
      color: 'from-cyan-500/20 to-blue-600/20 text-cyan-400 border-cyan-500/30'
    },
    {
      id: 'staking',
      title: 'Token & NFT Staking Pool',
      titleAr: 'أحواض تجميد وتعدين العوائد (Staking Vault)',
      category: 'DeFi',
      badge: 'Dynamic APY',
      desc: 'Reward users for locking ERC-20, ERC-721, or ERC-1155 tokens with flexible reward rates per second.',
      descAr: 'توزيع مكافآت للمستخدمين عند قفل التوكنات أو الـ NFTs مع حساب الأرباح بالثانية.',
      icon: Coins,
      color: 'from-emerald-500/20 to-teal-600/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'erc6551',
      title: 'Token Bound Accounts (ERC-6551)',
      titleAr: 'حسابات ومحافظ الـ NFTs المستقلة (ERC-6551)',
      category: 'Smart Accounts',
      badge: 'NFT as Wallet',
      desc: 'Give every NFT its own independent smart contract wallet capable of holding assets and executing transactions.',
      descAr: 'تحويل كل NFT إلى محفظة ذكية مستقلة قادرة على امتلاك عملات و NFTs أخرى والتفاعل على الشبكة.',
      icon: Zap,
      color: 'from-violet-500/20 to-indigo-600/20 text-violet-400 border-violet-500/30'
    }
  ];

  const handleDeploySubmit = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      triggerCelebration();
      const mockContractAddr = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      
      addNotification({
        title: 'Thirdweb Contract Deployed!',
        message: `${activeDeployModal.title} is now live on ${currentNetwork.name}! Address: ${mockContractAddr.substring(0, 10)}...`,
        txHash: mockTx,
        type: 'success'
      });
      setActiveDeployModal(null);
    }, 1800);
  };

  const sdkReactSnippet = `// React / Next.js Thirdweb SDK Integration
import { useContract, useClaimNFT, Web3Button } from "@thirdweb-dev/react";

export function MintComponent() {
  const { contract } = useContract("0xYourDeployedContractAddress", "nft-drop");
  const { mutateAsync: claim, isLoading } = useClaimNFT(contract);

  return (
    <Web3Button
      contractAddress="0xYourDeployedContractAddress"
      action={() => claim({ quantity: 1 })}
      onSuccess={() => alert("NFT Claimed Successfully!")}
    >
      Claim NFT (${claimPhasePrice} ${currentNetwork.symbol})
    </Web3Button>
  );
}`;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-purple/20 text-purple-300 text-[10px] font-mono font-bold border border-purple-500/30">
              Thirdweb Explore
            </span>
            <span className="text-xs text-gray-400">1-Click Multi-Chain Contract Deployment</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {lang === 'ar' ? 'سوق وقوالب العقود الذكية الجاهزة' : 'Published Contract Standards'}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {lang === 'ar' ? 'انشر عقوداً ذكية موثوقة ومفحوصة أمنياً واحصل فورياً على كود الـ React SDK للربط.' : 'Deploy battle-tested smart contracts with instant frontend React & Unity integration.'}
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-end">
          <span className="text-gray-400 block text-[10px]">Target Network:</span>
          <span className="text-cyber-cyan font-bold">{currentNetwork.name} (ChainID: {currentNetwork.chainId})</span>
        </div>
      </div>

      {/* Contracts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contractsList.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-cyber-purple/50 flex flex-col justify-between space-y-4 transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${c.color} border`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-300 font-bold border border-white/[0.08]">
                    {c.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-cyber-cyan transition-colors">
                    {lang === 'ar' ? c.titleAr : c.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    {lang === 'ar' ? c.descAr : c.desc}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveDeployModal(c)}
                  className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyber-purple to-pink-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-purple-950/40"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تخصيص ونشر العقد (Deploy)' : 'Deploy Contract'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deploy & Configure Modal */}
      {activeDeployModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl glass-panel border border-cyber-purple/40 p-6 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto animate-fadeUp">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">Thirdweb Deployer</span>
                <h3 className="text-lg font-bold text-white">{activeDeployModal.title}</h3>
              </div>
              <button onClick={() => setActiveDeployModal(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            {/* Config Fields */}
            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 block mb-1">Contract Name</label>
                  <input
                    type="text"
                    value={nftName}
                    onChange={(e) => setNftName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Symbol</label>
                  <input
                    type="text"
                    value={nftSymbol}
                    onChange={(e) => setNftSymbol(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                <div className="font-bold text-gray-200 flex items-center justify-between">
                  <span>Claim Phase 1 Settings (Allowlist & Public)</span>
                  <span className="text-emerald-400 text-[11px]">Phase Active ✓</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-400 block mb-1">Price per Token ({currentNetwork.symbol})</label>
                    <input
                      type="text"
                      value={claimPhasePrice}
                      onChange={(e) => setClaimPhasePrice(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Max Claimable per Wallet</label>
                    <input
                      type="number"
                      value={maxPerWallet}
                      onChange={(e) => setMaxPerWallet(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Code Snippet Preview */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span>React / Frontend Code Snippet</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sdkReactSnippet);
                      setCopiedSdk(true);
                      setTimeout(() => setCopiedSdk(false), 2000);
                    }}
                    className="text-cyber-cyan flex items-center gap-1 hover:text-white"
                  >
                    {copiedSdk ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSdk ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-3 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-[10px] text-gray-300 max-h-32 overflow-y-auto">
                  <code>{sdkReactSnippet}</code>
                </pre>
              </div>

              <button
                onClick={handleDeploySubmit}
                disabled={isDeploying}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-purple-950/50"
              >
                {isDeploying ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
                <span>Deploy Now to {currentNetwork.name} 🚀</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
