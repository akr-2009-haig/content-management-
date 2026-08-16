import React, { useState } from 'react';
import { 
  Coins, 
  Code2, 
  Rocket, 
  Lock, 
  SearchCode, 
  Server, 
  Send, 
  ShieldCheck, 
  Zap, 
  Flame, 
  ArrowUpRight, 
  TrendingUp, 
  Activity, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  Terminal, 
  Waves, 
  Radio, 
  CreditCard,
  BarChart3,
  BookOpen,
  Filter
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_LAUNCHPADS } from '../../data/mockData';

// Sub-Views
import { EcosystemAnalytics } from '../analytics/EcosystemAnalytics';
import { Web3CheatSheet } from '../docs/Web3CheatSheet';

export function OverviewHub() {
  const { setActiveTab } = useWeb3();
  const { lang, t } = useLanguage();

  const [dashboardTab, setDashboardTab] = useState('modules'); // modules, analytics, docs
  const [selectedModuleCategory, setSelectedModuleCategory] = useState('All');

  const marketTickers = [
    { symbol: 'ETH', name: 'Ethereum', price: '$2,854.20', change: '+4.8%', up: true },
    { symbol: 'SOL', name: 'Solana', price: '$148.50', change: '+9.2%', up: true },
    { symbol: 'BNB', name: 'BNB Chain', price: '$582.10', change: '+2.1%', up: true },
    { symbol: 'BASE', name: 'Base L2', price: '$2,854.20', change: '+6.4%', up: true },
    { symbol: 'ARB', name: 'Arbitrum', price: '$1.08', change: '-0.8%', up: false },
    { symbol: 'POL', name: 'Polygon', price: '$0.48', change: '+1.5%', up: true }
  ];

  const featureCards = [
    {
      id: 'token-creator',
      category: 'Tokens',
      title: lang === 'ar' ? 'صانع التوكنات (No-Code)' : 'No-Code Token Creator',
      subtitle: lang === 'ar' ? 'إنشاء توكنات ERC20, BEP20, SPL, TRC20 مع ميزات متقدمة كالحرق والضرائب وحماية الحيتان.' : 'Instant token generator with burn, tax, reflection, blacklist, and anti-whale protection.',
      icon: Coins,
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30 text-cyan-400',
      actionText: lang === 'ar' ? 'إنشاء توكن جديد ←' : 'Create Token →',
      badge: 'Multi-Chain'
    },
    {
      id: 'thirdweb',
      category: 'Contracts',
      title: lang === 'ar' ? 'منظومة Thirdweb الكاملة' : 'Thirdweb Full-Stack Suite',
      subtitle: lang === 'ar' ? 'مراحل سك NFT Drops، المحافظ المدمجة بدون كلمات سر، الدفع بالفيزا، ومحرك المعاملات السحابي.' : 'NFT Drop claim phases, in-app social wallets (ERC-4337), credit card pay, and relayer engine.',
      icon: Sparkles,
      color: 'from-pink-500/20 to-purple-600/20 border-pink-500/30 text-pink-400',
      actionText: lang === 'ar' ? 'فتح Thirdweb ←' : 'Open Thirdweb →',
      badge: 'Full-Stack'
    },
    {
      id: 'solana-tools',
      category: 'Tokens',
      title: lang === 'ar' ? 'أدوات سولانا (Smithii Suite)' : 'Solana SPL Suite',
      subtitle: lang === 'ar' ? 'إسقاط صلاحيات الصك والتجميد (Revoke Authorities)، إنشاء OpenBook Market، وحوض Raydium.' : 'Revoke authorities, create micro OpenBook Market IDs, and deploy Raydium pools.',
      icon: Zap,
      color: 'from-emerald-500/20 to-[#14f195]/20 border-emerald-500/30 text-[#14f195]',
      actionText: lang === 'ar' ? 'أدوات سولانا ←' : 'Solana Tools →',
      badge: 'Raydium/SVM'
    },
    {
      id: 'meme-bonding',
      category: 'Launchpads',
      title: lang === 'ar' ? 'منحنى الميمات (Pump.fun)' : 'Bonding Curve (Pump.fun)',
      subtitle: lang === 'ar' ? 'إطلاق فوري لعملات الميم بنموذج المنحنى السعري وتخرج تلقائي للسيولة على DEX عند 69k$ كاب.' : 'Instant meme coin fairlaunch with live bonding curve chart, chat, and graduation.',
      icon: Flame,
      color: 'from-rose-500/20 to-pink-600/20 border-rose-500/30 text-rose-400',
      actionText: lang === 'ar' ? 'تداول الميمات ←' : 'Meme Trading →',
      badge: 'King of the Hill'
    },
    {
      id: 'ide',
      category: 'Contracts',
      title: lang === 'ar' ? 'محرر ومترجم العقود (Remix IDE)' : 'Smart Contract Cloud IDE',
      subtitle: lang === 'ar' ? 'بيئة تطوير سحابية متكاملة ومتوافقة 100% مع Remix لكتابة وتصحيح وتجميع عقود Solidity.' : 'Full web IDE to write, compile, debug, lint, test, and deploy Solidity smart contracts.',
      icon: Code2,
      color: 'from-purple-500/20 to-indigo-600/20 border-purple-500/30 text-purple-400',
      actionText: lang === 'ar' ? 'فتح المحرر السحابي ←' : 'Open Web IDE →',
      badge: 'Remix v0.42'
    },
    {
      id: 'foundry',
      category: 'Contracts',
      title: lang === 'ar' ? 'مشغل الاختبارات (Foundry)' : 'Foundry Test Suite',
      subtitle: lang === 'ar' ? 'تشغيل اختبارات الوحدة واختبارات العشوائية (Fuzzing) ومفتش فتحات الذاكرة EVM Storage Slots.' : 'Run unit & fuzz tests, profile gas consumption, and inspect physical EVM storage layout.',
      icon: Terminal,
      color: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30 text-indigo-400',
      actionText: lang === 'ar' ? 'تشغيل الاختبارات ←' : 'Run Tests →',
      badge: 'Forge / Fuzz'
    },
    {
      id: 'templates',
      category: 'Contracts',
      title: lang === 'ar' ? 'مكتبة المعايير (OpenZeppelin)' : 'Standard Contract Library',
      subtitle: lang === 'ar' ? 'قوالب جاهزة ومؤمنة: عملات مستقرة، NFT Drops، أحواض التخزين (Staking)، والحوكمة (DAOs).' : 'Battle-tested contracts for Stablecoins, Generative NFTs, Staking pools, and DAOs.',
      icon: Layers,
      color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-400',
      actionText: lang === 'ar' ? 'استعراض القوالب ←' : 'Browse Templates →',
      badge: 'Audited'
    },
    {
      id: 'launchpad',
      category: 'Launchpads',
      title: lang === 'ar' ? 'منصة الاكتتابات (PinkSale)' : 'Decentralized Launchpad',
      subtitle: lang === 'ar' ? 'إطلاق الاكتتابات العامة، جولات Fair Launch، وربط السيولة التلقائي مع Uniswap و PancakeSwap.' : 'Launch presales, fair launches, and bonding curves with auto DEX liquidity locking.',
      icon: Rocket,
      color: 'from-pink-500/20 to-rose-600/20 border-pink-500/30 text-pink-400',
      actionText: lang === 'ar' ? 'استكشاف الاكتتابات ←' : 'Explore Presales →',
      badge: 'Fair Launch'
    },
    {
      id: 'liquidity',
      category: 'Liquidity',
      title: lang === 'ar' ? 'قفل السيولة وخزائن Multi-Sig' : 'Liquidity Lock & Safe Multi-Sig',
      subtitle: lang === 'ar' ? 'قفل توكنات السيولة LP، شهادات رقمية موثقة، وخزائن Gnosis Safe متعددة التوقيع.' : 'Lock LP tokens, schedule token vesting, and manage multi-signature treasury vaults.',
      icon: Lock,
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-400',
      actionText: lang === 'ar' ? 'إدارة الخزائن والأقفال ←' : 'Manage Locks & Safe →',
      badge: 'Gnosis Safe'
    },
    {
      id: 'streaming',
      category: 'Liquidity',
      title: lang === 'ar' ? 'البث المالي اللحظي (Sablier)' : 'Real-Time Token Streaming',
      subtitle: lang === 'ar' ? 'دفع الرواتب والمكافآت والمنح ثانية بثانية بدون انتظار نهاية الشهر مع سحب مستمر للأموال.' : 'Stream salaries, grants, and vesting second-by-second with continuous withdrawal.',
      icon: Waves,
      color: 'from-blue-500/20 to-cyan-600/20 border-blue-500/30 text-blue-400',
      actionText: lang === 'ar' ? 'البث المالي ←' : 'Open Streaming →',
      badge: 'Superfluid'
    },
    {
      id: 'security-audit',
      category: 'Security',
      title: lang === 'ar' ? 'الفاحص الأمني وكاشف الهوني بوت' : 'Security Scanner & Honeypot',
      subtitle: lang === 'ar' ? 'كشف فوري لعقود الاحتيال والضرائب المخفية وتحليل الثغرات البرمجية والتحكم المركزي.' : 'Detect buy/sell taxes, honeypots, reentrancy vulnerabilities, and central privileges.',
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-400',
      actionText: lang === 'ar' ? 'فحص عقد الآن ←' : 'Scan Contract →',
      badge: 'Slither AI'
    },
    {
      id: 'explorer',
      category: 'Security',
      title: lang === 'ar' ? 'مستكشف العقود والتحقق (Explorer)' : 'Contract Explorer & Verifier',
      subtitle: lang === 'ar' ? 'التحقق من الكود المصدري للعقود الذكية، وتفاعل مباشر مع دوال القراءة والكتابة (Read/Write).' : 'Verify source code, inspect bytecode, and interact with Read/Write contract methods.',
      icon: SearchCode,
      color: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30 text-indigo-400',
      actionText: lang === 'ar' ? 'التحقق والتفاعل ←' : 'Verify & Interact →',
      badge: 'Etherscan Style'
    },
    {
      id: 'nodes',
      category: 'Infrastructure',
      title: lang === 'ar' ? 'بنية النود ومفاتيح RPC' : 'RPC & Node Infrastructure',
      subtitle: lang === 'ar' ? 'نقاط اتصال فائقة السرعة لـ 10+ شبكات بلوكشين، إدارة مفاتيح API، ورسوم بيانية للأداء.' : 'High-throughput RPC endpoints for 10+ chains, API keys, and real-time latency analytics.',
      icon: Server,
      color: 'from-teal-500/20 to-emerald-600/20 border-teal-500/30 text-teal-400',
      actionText: lang === 'ar' ? 'إدارة نقاط الـ RPC ←' : 'Manage Endpoints →',
      badge: 'Alchemy Style'
    },
    {
      id: 'webhooks',
      category: 'Infrastructure',
      title: lang === 'ar' ? 'الويب هوكس و IPFS وحماية MEV' : 'Webhooks, IPFS & MEV Shield',
      subtitle: lang === 'ar' ? 'استماع لحظي لأحداث العقود، تخزين دائم على IPFS و Arweave، وحماية Flashbots MEV.' : 'Real-time smart contract webhooks, decentralized IPFS pinning, and private mempool relay.',
      icon: Radio,
      color: 'from-violet-500/20 to-purple-600/20 border-violet-500/30 text-violet-400',
      actionText: lang === 'ar' ? 'إدارة الويب هوكس ←' : 'Webhooks & IPFS →',
      badge: 'Flashbots Protect'
    },
    {
      id: 'batch-sender',
      category: 'Infrastructure',
      title: lang === 'ar' ? 'التوزيع الجماعي (Disperse Airdrop)' : 'Batch Multi-Sender Tool',
      subtitle: lang === 'ar' ? 'إرسال التوكنات والعملات إلى مئات المحافظ في معاملة واحدة لتوفير حتى 75% من الغاز.' : 'Distribute tokens & native coins to hundreds of wallets in a single transaction.',
      icon: Send,
      color: 'from-rose-500/20 to-red-600/20 border-rose-500/30 text-rose-400',
      actionText: lang === 'ar' ? 'بدء التوزيع الجماعي ←' : 'Start Airdrop →',
      badge: 'Save 75% Gas'
    },
    {
      id: 'toolbox',
      category: 'Infrastructure',
      title: lang === 'ar' ? 'صندوق أدوات المحافظ و Revoke' : 'Web3 Multi-Toolbox',
      subtitle: lang === 'ar' ? 'توليد العناوين المميزة (Vanity Miner)، إلغاء الصلاحيات (Revoke.cash)، وتوليد شجرة ميركل.' : 'Vanity address mining, token approval revoker, Merkle tree root generator, and batch wallet factory.',
      icon: Sliders,
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30 text-cyan-400',
      actionText: lang === 'ar' ? 'فتح صندوق الأدوات ←' : 'Open Toolbox →',
      badge: 'Revoke / Vanity'
    }
  ];

  const filteredCards = featureCards.filter(c => 
    selectedModuleCategory === 'All' || c.category === selectedModuleCategory
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Real-time Crypto Market Ticker Bar */}
      <div className="p-2.5 rounded-2xl glass-panel border border-white/[0.08] overflow-x-auto flex items-center gap-4 scrollbar-none">
        <span className="text-[10px] uppercase font-mono font-bold text-cyber-cyan px-2 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 flex-shrink-0">
          LIVE TICKER
        </span>

        <div className="flex items-center gap-6 text-xs font-mono whitespace-nowrap">
          {marketTickers.map((t, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="font-bold text-white">{t.symbol}</span>
              <span className="text-gray-300">{t.price}</span>
              <span className={`text-[11px] font-bold ${t.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                {t.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Banner with Futuristic Glow */}
      <div className="relative rounded-3xl glass-panel border border-white/[0.1] p-6 lg:p-10 overflow-hidden bg-gradient-to-br from-[#0c1220] via-[#090d16] to-[#120e24]">
        {/* Background ambient lighting */}
        <div className="absolute top-0 end-0 w-96 h-96 bg-cyber-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-80 h-80 bg-cyber-purple/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-semibold">
            <Sparkles className="w-4 h-4 animate-spin text-cyber-cyan" />
            <span>{lang === 'ar' ? 'منصة الويب 3 الشاملة والموحدة' : 'Unified Web3 & Smart Contract Ecosystem'}</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
            {lang === 'ar' ? (
              <>
                كل أدوات <span className="cyber-gradient-text">البلوكشين والعقود والتوكنات</span> في مكان واحد
              </>
            ) : (
              <>
                Every <span className="cyber-gradient-text">Web3 Tool & Infrastructure</span> in One OS
              </>
            )}
          </h1>

          <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
            {lang === 'ar'
              ? 'تجمع منصتنا كل ما تحتاجه: صناعة التوكنات، منظومة Thirdweb الكاملة، أدوات سولانا و Raydium، محرر Remix IDE، مكتبة OpenZeppelin، منصة اكتتابات ومنحنى الميمات، قفل السيولة والخزائن، البث المالي، الفاحص الأمني، مستكشف البلوكشين، وبنية النود السحابية.'
              : 'A complete suite integrating No-Code Token Creation, Thirdweb Full-Stack Suite, Solana SPL Tools, Meme Bonding Curves, Remix IDE, Foundry Testing, OpenZeppelin, Launchpads, Liquidity Locks, Token Streaming, Honeypot Auditing, and RPC Infrastructure.'}
          </p>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('token-creator')}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyber-cyan to-cyber-purple hover:opacity-90 font-bold text-sm text-black transition-all shadow-xl shadow-cyber-cyan/20 flex items-center gap-2"
            >
              <Coins className="w-4 h-4 text-black" />
              <span>{lang === 'ar' ? 'إنشاء توكن بدون كود' : 'Create Token (No-Code)'}</span>
            </button>

            <button
              onClick={() => setActiveTab('thirdweb')}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/40 font-bold text-sm text-pink-300 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>{lang === 'ar' ? 'منظومة Thirdweb' : 'Thirdweb Suite'}</span>
            </button>

            <button
              onClick={() => setActiveTab('ide')}
              className="px-5 py-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.15] font-bold text-sm text-white transition-all flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-cyber-cyan" />
              <span>{lang === 'ar' ? 'محرر العقود (Remix IDE)' : 'Open Remix IDE'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Hub Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold max-w-xl">
        <button
          onClick={() => setDashboardTab('modules')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
            dashboardTab === 'modules' ? 'bg-cyber-cyan text-black font-bold shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'الوحدات والأدوات (16 Module)' : 'All 16 Modules'}</span>
        </button>

        <button
          onClick={() => setDashboardTab('analytics')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
            dashboardTab === 'analytics' ? 'bg-cyber-cyan text-black font-bold shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'تحليلات البلوكشين (Analytics)' : 'Ecosystem Radar'}</span>
        </button>

        <button
          onClick={() => setDashboardTab('docs')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
            dashboardTab === 'docs' ? 'bg-cyber-cyan text-black font-bold shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'دليل ومراجع المطورين' : 'Cheat Sheet'}</span>
        </button>
      </div>

      {/* TAB 1: MODULES GRID */}
      {dashboardTab === 'modules' && (
        <div className="space-y-6">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Tokens', 'Contracts', 'Launchpads', 'Liquidity', 'Security', 'Infrastructure'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedModuleCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedModuleCategory === cat
                    ? 'bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-bold shadow-md'
                    : 'bg-white/[0.03] border border-white/[0.06] text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  onClick={() => setActiveTab(card.id)}
                  className="group relative p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-cyber-cyan/40 cursor-pointer flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${card.color} border`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-gray-300 font-semibold">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-white group-hover:text-cyber-cyan transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-bold text-cyber-cyan">
                    <span>{card.actionText}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ANALYTICS RADAR */}
      {dashboardTab === 'analytics' && <EcosystemAnalytics />}

      {/* TAB 3: DEVELOPER CHEAT SHEET */}
      {dashboardTab === 'docs' && <Web3CheatSheet />}

      {/* Featured Launchpads Preview */}
      <div className="space-y-4 pt-4 border-t border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-pink-400" />
            <h2 className="text-lg font-bold text-white">
              {lang === 'ar' ? 'أحدث الاكتتابات المباشرة (Featured Presales)' : 'Featured Live Launchpads'}
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('launchpad')}
            className="text-xs font-semibold text-cyber-cyan hover:underline"
          >
            {lang === 'ar' ? 'عرض جميع الاكتتابات ←' : 'View all launchpads →'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_LAUNCHPADS.slice(0, 3).map((lp) => (
            <div
              key={lp.id}
              onClick={() => setActiveTab('launchpad')}
              className="p-4 rounded-2xl glass-card border border-white/[0.08] hover:border-pink-500/40 cursor-pointer space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={lp.logo} alt={lp.name} className="w-10 h-10 rounded-xl object-cover border border-white/[0.1]" />
                  <div>
                    <div className="font-bold text-sm text-white">{lp.name}</div>
                    <div className="text-[11px] text-gray-400 font-mono">{lp.symbol} • {lp.chain.toUpperCase()}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  {lp.status}
                </span>
              </div>

              <p className="text-xs text-gray-400 line-clamp-2">{lp.description}</p>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">{lang === 'ar' ? 'التقدم:' : 'Progress:'}</span>
                  <span className="text-cyber-cyan font-bold">{lp.raised} / {lp.hardCap} {lp.currency} ({lp.progress}%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyber-cyan transition-all duration-500"
                    style={{ width: `${lp.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                <span className="text-gray-400">{lp.contributors} {lang === 'ar' ? 'مشارك' : 'Contributors'}</span>
                <span className="text-pink-400 font-semibold">{lp.tokenPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
