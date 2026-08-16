import React, { useState } from 'react';
import { 
  Search, 
  X, 
  Coins, 
  Code2, 
  Rocket, 
  Lock, 
  SearchCode, 
  Server, 
  Send, 
  Zap, 
  Flame, 
  ShieldCheck, 
  Sliders, 
  Terminal, 
  Waves, 
  Radio, 
  Sparkles,
  ArrowRight 
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function QuickSearchModal() {
  const { isSearchModalOpen, setIsSearchModalOpen, setActiveTab } = useWeb3();
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');

  if (!isSearchModalOpen) return null;

  const allItems = [
    { title: 'No-Code Token Creator', titleAr: 'صانع التوكنات بدون كود (ERC20/BEP20/SPL/TRC20)', tab: 'token-creator', icon: Coins, category: 'Token Creator' },
    { title: 'Thirdweb Full-Stack Suite', titleAr: 'منظومة Thirdweb الكاملة (NFT Drop, AA, Pay, Engine)', tab: 'thirdweb', icon: Sparkles, category: 'Thirdweb' },
    { title: 'Solana SPL Suite (Smithii)', titleAr: 'أدوات سولانا وإسقاط الصلاحيات و OpenBook Market', tab: 'solana-tools', icon: Zap, category: 'Solana' },
    { title: 'Bonding Curve Meme (Pump.fun)', titleAr: 'منصة إطلاق الميمات والمنحنى السعري', tab: 'meme-bonding', icon: Flame, category: 'Meme Launch' },
    { title: 'Smart Contract IDE & Compiler', titleAr: 'محرر ومترجم العقود الذكية (Remix Style)', tab: 'ide', icon: Code2, category: 'IDE' },
    { title: 'Foundry & Hardhat Test Suite', titleAr: 'مشغل اختبارات العقود وتخطيط الذاكرة (Foundry)', tab: 'foundry', icon: Terminal, category: 'Testing' },
    { title: 'OpenZeppelin Contract Library', titleAr: 'مكتبة العقود والمعايير الجاهزة والمؤمنة', tab: 'templates', icon: Code2, category: 'Templates' },
    { title: 'Decentralized Launchpad & Presale', titleAr: 'منصة الاكتتابات والإطلاق (PinkSale/Pump.fun)', tab: 'launchpad', icon: Rocket, category: 'Launchpad' },
    { title: 'Liquidity Lock & Multi-Sig Vaults', titleAr: 'قفل السيولة وخزائن Gnosis Safe متعددة التوقيع', tab: 'liquidity', icon: Lock, category: 'Liquidity' },
    { title: 'Real-Time Token Streaming (Sablier)', titleAr: 'البث والتدفق المالي اللحظي للرواتب والمنح', tab: 'streaming', icon: Waves, category: 'DeFi' },
    { title: 'Security Scanner & Honeypot Detector', titleAr: 'الفاحص الأمني وتدقيق العقود وكاشف الهوني بوت', tab: 'security-audit', icon: ShieldCheck, category: 'Security' },
    { title: 'Contract Explorer & Verification', titleAr: 'مستكشف البلوكشين وأداة التحقق من العقود', tab: 'explorer', icon: SearchCode, category: 'Explorer' },
    { title: 'RPC Endpoints & Node Infrastructure', titleAr: 'بنية النود والـ RPC ومفاتيح API (Infura/Alchemy)', tab: 'nodes', icon: Server, category: 'Infrastructure' },
    { title: 'Webhooks, IPFS & Flashbots MEV', titleAr: 'أحداث الويب هوكس وتخزين IPFS وحماية MEV', tab: 'webhooks', icon: Radio, category: 'Infrastructure' },
    { title: 'Batch Disperse / Multi-Sender', titleAr: 'أداة التوزيع والإرسال الجماعي (Disperse Airdrop)', tab: 'batch-sender', icon: Send, category: 'Tools' },
    { title: 'Web3 Multi-Toolbox (Vanity/Revoke)', titleAr: 'صندوق أدوات المحافظ وتوليد العناوين وإلغاء الصلاحيات', tab: 'toolbox', icon: Sliders, category: 'Tools' }
  ];

  const filtered = allItems.filter(item => {
    const text = (item.title + ' ' + item.titleAr + ' ' + item.category).toLowerCase();
    return text.includes(query.toLowerCase());
  });

  const handleSelect = (tab) => {
    setActiveTab(tab);
    setIsSearchModalOpen(false);
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-2xl glass-panel border border-white/[0.12] p-4 shadow-2xl animate-fadeUp">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] mb-4">
          <Search className="w-5 h-5 text-cyber-cyan" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث عن أي أداة، معيار، أو شبكة...' : 'Search any tool, standard, or network...'}
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 font-sans"
            autoFocus
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-1 rounded-lg hover:bg-white/[0.1] text-gray-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="space-y-1 max-h-96 overflow-y-auto">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(item.tab)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.02] hover:bg-cyber-cyan/10 hover:border-cyber-cyan/30 border border-transparent text-start flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/[0.05] text-cyber-cyan group-hover:bg-cyber-cyan group-hover:text-black transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-white group-hover:text-cyber-cyan transition-colors">
                        {lang === 'ar' ? item.titleAr : item.title}
                      </div>
                      <div className="text-[10px] text-gray-400">{item.category}</div>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 text-gray-500 group-hover:text-cyber-cyan ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-gray-500 text-xs">
              {lang === 'ar' ? 'لم يتم العثور على نتائج مطابقة' : 'No matching tools found'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
