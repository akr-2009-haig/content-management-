import React from 'react';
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
  Users, 
  DollarSign, 
  Activity,
  Layers,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { NETWORKS, MOCK_LAUNCHPADS, MOCK_LOCKS } from '../../data/mockData';

export function OverviewHub() {
  const { setActiveTab, currentNetwork, gasPrice, isConnected } = useWeb3();
  const { lang, t } = useLanguage();

  const featureCards = [
    {
      id: 'token-creator',
      title: lang === 'ar' ? 'صانع التوكنات (No-Code)' : 'No-Code Token Creator',
      subtitle: lang === 'ar' ? 'إنشاء فوري لتوكنات ERC20, BEP20, SPL, TRC20 مع ميزات متقدمة كالحرق والضرائب وحماية الحيتان.' : 'Instant token generator with burn, tax, reflection, blacklist, and anti-whale protection.',
      icon: Coins,
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30 text-cyan-400',
      actionText: lang === 'ar' ? 'إنشاء توكن جديد ←' : 'Create Token Now →',
      badge: 'Multi-Chain'
    },
    {
      id: 'ide',
      title: lang === 'ar' ? 'محرر ومترجم العقود (IDE)' : 'Smart Contract Cloud IDE',
      subtitle: lang === 'ar' ? 'بيئة تطوير سحابية شاملة (Remix Style) لكتابة وتجميع وفحص ونشر عقود Solidity و Rust.' : 'Full web IDE to write, compile, lint, test, and deploy Solidity & Rust smart contracts.',
      icon: Code2,
      color: 'from-purple-500/20 to-indigo-600/20 border-purple-500/30 text-purple-400',
      actionText: lang === 'ar' ? 'فتح المحرر السحابي ←' : 'Open Web IDE →',
      badge: 'Solidity 0.8.x'
    },
    {
      id: 'templates',
      title: lang === 'ar' ? 'مكتبة المعايير (OpenZeppelin)' : 'Standard Contract Library',
      subtitle: lang === 'ar' ? 'قوالب جاهزة ومؤمنة: عملات مستقرة، NFT Drops، أحواض التخزين (Staking)، والحوكمة (DAOs).' : 'Battle-tested contracts for Stablecoins, Generative NFTs, Staking pools, and DAOs.',
      icon: Layers,
      color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-400',
      actionText: lang === 'ar' ? 'استعراض القوالب ←' : 'Browse Templates →',
      badge: 'Audited'
    },
    {
      id: 'launchpad',
      title: lang === 'ar' ? 'منصة الإطلاق والاكتتاب (PinkSale)' : 'Decentralized Launchpad',
      subtitle: lang === 'ar' ? 'إطلاق الاكتتابات العامة، جولات Fair Launch، وربط السيولة التلقائي مع Uniswap و PancakeSwap.' : 'Launch presales, fair launches, and bonding curves with auto DEX liquidity locking.',
      icon: Rocket,
      color: 'from-pink-500/20 to-rose-600/20 border-pink-500/30 text-pink-400',
      actionText: lang === 'ar' ? 'استكشاف الاكتتابات ←' : 'Explore Presales →',
      badge: 'Fair Launch'
    },
    {
      id: 'liquidity',
      title: lang === 'ar' ? 'قفل السيولة وخزائن Multi-Sig' : 'Liquidity Lock & Safe Multi-Sig',
      subtitle: lang === 'ar' ? 'قفل توكنات السيولة LP، جداول الاستحقاق (Vesting)، وخزائن Gnosis Safe متعددة التوقيع.' : 'Lock LP tokens, schedule token vesting, and manage multi-signature treasury vaults.',
      icon: Lock,
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-400',
      actionText: lang === 'ar' ? 'إدارة الخزائن والأقفال ←' : 'Manage Locks & Safe →',
      badge: 'Gnosis Safe'
    },
    {
      id: 'explorer',
      title: lang === 'ar' ? 'مستكشف العقود والتحقق (Explorer)' : 'Contract Explorer & Verifier',
      subtitle: lang === 'ar' ? 'التحقق من الكود المصدري للعقود الذكية، وتفاعل مباشر مع دوال القراءة والكتابة (Read/Write).' : 'Verify source code, inspect bytecode, and interact with Read/Write contract methods.',
      icon: SearchCode,
      color: 'from-indigo-500/20 to-violet-600/20 border-indigo-500/30 text-indigo-400',
      actionText: lang === 'ar' ? 'التحقق والتفاعل ←' : 'Verify & Interact →',
      badge: 'Etherscan Style'
    },
    {
      id: 'nodes',
      title: lang === 'ar' ? 'بنية النود ومفاتيح RPC' : 'RPC & Node Infrastructure',
      subtitle: lang === 'ar' ? 'نقاط اتصال فائقة السرعة لـ 10+ شبكات بلوكشين، إدارة مفاتيح API، ورسوم بيانية للأداء.' : 'High-throughput RPC endpoints for 10+ chains, API keys, and real-time latency analytics.',
      icon: Server,
      color: 'from-teal-500/20 to-emerald-600/20 border-teal-500/30 text-teal-400',
      actionText: lang === 'ar' ? 'إدارة نقاط الـ RPC ←' : 'Manage Endpoints →',
      badge: 'Alchemy Style'
    },
    {
      id: 'batch-sender',
      title: lang === 'ar' ? 'التوزيع الجماعي (Disperse Airdrop)' : 'Batch Multi-Sender Tool',
      subtitle: lang === 'ar' ? 'إرسال التوكنات والعملات إلى مئات المحافظ في معاملة واحدة لتوفير حتى 70% من الغاز.' : 'Distribute tokens & native coins to hundreds of wallets in a single transaction.',
      icon: Send,
      color: 'from-rose-500/20 to-red-600/20 border-rose-500/30 text-rose-400',
      actionText: lang === 'ar' ? 'بدء التوزيع الجماعي ←' : 'Start Airdrop →',
      badge: 'Save 70% Gas'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner with Futuristic Glow */}
      <div className="relative rounded-3xl glass-panel border border-white/[0.1] p-6 lg:p-10 overflow-hidden bg-gradient-to-br from-[#0c1220] via-[#090d16] to-[#120e24]">
        {/* Background ambient lighting */}
        <div className="absolute top-0 end-0 w-96 h-96 bg-cyber-cyan/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-80 h-80 bg-cyber-purple/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-semibold">
            <Sparkles className="w-4 h-4 animate-spin text-cyber-cyan" />
            <span>{lang === 'ar' ? 'الجيل القادم من منصات الويب 3 الشاملة' : 'Next-Generation All-In-One Web3 Operating System'}</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
            {lang === 'ar' ? (
              <>
                ابنِ، انشر، وأدر <span className="cyber-gradient-text">عقودك وتوكناتك</span> بدون قيود
              </>
            ) : (
              <>
                Build, Deploy & Manage <span className="cyber-gradient-text">Tokens & Smart Contracts</span>
              </>
            )}
          </h1>

          <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
            {lang === 'ar'
              ? 'المنصة المتكاملة الأولى التي تجمع بين إنشاء التوكنات الفوري (No-Code)، بيئة التطوير السحابية (IDE)، مكتبة المعايير (OpenZeppelin)، منصات الاكتتاب (Launchpads)، قفل السيولة والخزائن، ومستكشف البلوكشين في واجهة موحدة فائقة السرعة.'
              : 'A unified suite combining No-Code Token Creation, Cloud Solidity IDE, Standard Libraries, Launchpads, Liquidity Locking, Multi-Sig Safe Vaults, and Blockchain Explorer.'}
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
              onClick={() => setActiveTab('ide')}
              className="px-5 py-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.15] font-bold text-sm text-white transition-all flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-cyber-cyan" />
              <span>{lang === 'ar' ? 'فتح محرر العقود (IDE)' : 'Open Cloud IDE'}</span>
            </button>

            <button
              onClick={() => setActiveTab('launchpad')}
              className="px-5 py-3 rounded-2xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 font-bold text-sm text-pink-300 transition-all flex items-center gap-2"
            >
              <Rocket className="w-4 h-4 text-pink-400" />
              <span>{lang === 'ar' ? 'منصة الاكتتابات' : 'Explore Launchpad'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Ecosystem Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-card border border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>{lang === 'ar' ? 'إجمالي التوكنات المنشأة' : 'Total Tokens Created'}</span>
            <Coins className="w-4 h-4 text-cyber-cyan" />
          </div>
          <div className="text-2xl font-black font-mono text-white">48,920+</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% {lang === 'ar' ? 'هذا الأسبوع' : 'this week'}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-card border border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>{lang === 'ar' ? 'القيمة المقفلة (TVL)' : 'Total Value Locked (TVL)'}</span>
            <Lock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">$142.8M</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            <span>{lang === 'ar' ? 'مؤمن بالكامل' : '100% Secured'}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-card border border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>{lang === 'ar' ? 'اكتتابات ناجحة (Launchpads)' : 'Funded Presales'}</span>
            <Rocket className="w-4 h-4 text-pink-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">1,840+</div>
          <div className="text-[11px] text-cyber-cyan flex items-center gap-1 font-semibold">
            <Activity className="w-3 h-3" />
            <span>12 {lang === 'ar' ? 'مباشر الآن' : 'Live Presales'}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-card border border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>{lang === 'ar' ? 'طلبات RPC السحابية' : 'Daily RPC Requests'}</span>
            <Server className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">24.5M/d</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <span>99.99% Uptime</span>
          </div>
        </div>
      </div>

      {/* The 8 Main Feature Super-Modules Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">
              {lang === 'ar' ? 'أقسام ووحدات المنصة المتكاملة' : 'Integrated Super-Modules'}
            </h2>
            <p className="text-xs text-gray-400">
              {lang === 'ar' ? 'كل أداة تحتاجها في منظومة البلوكشين مجمعة في مكان واحد' : 'Everything you need in the Web3 lifecycle in a single dashboard'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featureCards.map((card) => {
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

      {/* Live Active Launchpads Carousel Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-pink-400" />
            <h2 className="text-lg font-bold text-white">
              {lang === 'ar' ? 'أحدث الاكتتابات المباشرة (Live Presales)' : 'Featured Live Launchpads'}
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
