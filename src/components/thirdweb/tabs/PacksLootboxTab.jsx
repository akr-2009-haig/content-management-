import React, { useState } from 'react';
import { 
  Package, 
  Sparkles, 
  CheckCircle2, 
  Coins, 
  Zap, 
  Gift, 
  RefreshCw, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function PacksLootboxTab() {
  const { triggerCelebration, addNotification } = useWeb3();
  const { lang } = useLanguage();

  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [revealedCards, setRevealedCards] = useState(null);

  const packTypes = [
    { id: 1, name: 'Cyber Genesis Alpha Pack', price: '0.05 ETH', cardsCount: 3, rarity: 'Legendary Chance 15%', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80' },
    { id: 2, name: 'Quantum Neural Booster', price: '0.02 ETH', cardsCount: 5, rarity: 'Epic Chance 35%', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&auto=format&fit=crop&q=80' }
  ];

  const handleOpenPack = (packName) => {
    setIsOpeningPack(true);
    setRevealedCards(null);
    setTimeout(() => {
      setIsOpeningPack(false);
      triggerCelebration();
      const cards = [
        { name: 'Quantum Overdrive Sentinel #001', tier: 'LEGENDARY', color: 'from-amber-400 to-orange-500 text-amber-300 border-amber-500/40', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80' },
        { name: 'Plasma Shield Generator #042', tier: 'EPIC', color: 'from-purple-500 to-pink-500 text-purple-300 border-purple-500/40', image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300&auto=format&fit=crop&q=80' },
        { name: 'Neural Data Shard #128', tier: 'RARE', color: 'from-cyan-400 to-blue-500 text-cyan-300 border-cyan-500/40', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&auto=format&fit=crop&q=80' }
      ];
      setRevealedCards(cards);
      addNotification({
        title: 'Pack Opened Successfully! 🎉',
        message: `Unlocked 3 randomized NFT cards from ${packName}.`,
        type: 'success'
      });
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-mono font-bold border border-pink-500/30">
            Pack ERC-1155 Standard
          </span>
          <span className="text-xs text-gray-400">Randomized On-Chain Lootboxes & Card Packs</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'صناديق الحظ وحزم البطاقات العشوائية (Packs & Lootboxes)' : 'Lootboxes & Randomized Card Packs'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'تغليف وتوزيع بطاقات الـ NFT والأصول الرقمية بنظام الحزم وصناديق الحظ مع أوزان ندرة قابلة للبرمجة.' : 'Bundle multiple NFTs or tokens into randomized mystery packs with provably fair on-chain odds.'}
        </p>
      </div>

      {/* Packs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {packTypes.map((p) => (
          <div key={p.id} className="p-5 rounded-3xl glass-card border border-white/[0.08] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded-2xl border border-white/[0.08]" />
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">{p.name}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                    {p.rarity}
                  </span>
                </div>
                <div className="text-xs text-gray-400 font-mono mt-1">Contains {p.cardsCount} Random Cards • Price: <span className="text-cyber-cyan font-bold">{p.price}</span></div>
              </div>
            </div>

            <button
              onClick={() => handleOpenPack(p.name)}
              disabled={isOpeningPack}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-lg shadow-pink-950/50 transition-all"
            >
              {isOpeningPack ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Gift className="w-4 h-4" />}
              <span>{isOpeningPack ? 'Unboxing on Chain...' : `Open Pack (${p.price})`}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Revealed Cards Display */}
      {revealedCards && (
        <div className="p-6 rounded-3xl glass-panel border border-amber-500/40 space-y-4 animate-fadeUp">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Unboxed Cards Received</span>
            </h3>
            <span className="text-xs text-emerald-400 font-mono font-bold">Minted to Your Wallet ✓</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {revealedCards.map((c, idx) => (
              <div key={idx} className={`p-4 rounded-2xl bg-gradient-to-b ${c.color} border space-y-2 text-center`}>
                <img src={c.image} alt={c.name} className="w-full h-32 object-cover rounded-xl border border-white/[0.1]" />
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/50 text-white uppercase inline-block">
                  {c.tier}
                </span>
                <div className="font-bold text-xs text-white truncate">{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
