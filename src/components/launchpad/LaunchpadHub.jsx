import React, { useState } from 'react';
import { 
  Rocket, 
  Search, 
  Flame, 
  Timer, 
  ShieldCheck, 
  Users, 
  Coins, 
  ExternalLink, 
  Copy, 
  Check, 
  Share2, 
  Lock, 
  AlertTriangle,
  CheckCircle2,
  Plus,
  ArrowRight,
  TrendingUp,
  Sparkles,
  RefreshCw,
  PieChart as PieIcon
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_LAUNCHPADS, NETWORKS } from '../../data/mockData';

export function LaunchpadHub() {
  const { currentNetwork, address, addNotification, triggerCelebration, isConnected } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeSubTab, setActiveSubTab] = useState('explore'); // explore, detail, create
  const [selectedLaunchpad, setSelectedLaunchpad] = useState(MOCK_LAUNCHPADS[0]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Contribution Input State
  const [buyAmount, setBuyAmount] = useState('0.5');
  const [isContributing, setIsContributing] = useState(false);
  const [affiliateCopied, setAffiliateCopied] = useState(false);

  // Create Launchpad Wizard State
  const [step, setStep] = useState(1);
  const [tokenAddress, setTokenAddress] = useState('0x71C8360d84411122a276Ff8a6A75276D3800392A');
  const [saleType, setSaleType] = useState('presale'); // presale, fairlaunch, dutch
  const [presaleRate, setPresaleRate] = useState('10000');
  const [softCap, setSoftCap] = useState('50');
  const [hardCap, setHardCap] = useState('150');
  const [liquidityPercent, setLiquidityPercent] = useState('75');
  const [lockDays, setLockDays] = useState('365');
  const [projectName, setProjectName] = useState('Aether Neural Hub');
  const [projectSymbol, setProjectSymbol] = useState('ANH');

  const filteredLaunchpads = MOCK_LAUNCHPADS.filter(lp => {
    const matchesStatus = statusFilter === 'All' || lp.status === statusFilter;
    const matchesSearch = lp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lp.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleContribute = () => {
    setIsContributing(true);
    setTimeout(() => {
      setIsContributing(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: lang === 'ar' ? 'تمت المساهمة بنجاح!' : 'Contribution Successful!',
        message: `Committed ${buyAmount} ${selectedLaunchpad.currency} to ${selectedLaunchpad.name}`,
        txHash: mockTx,
        type: 'success'
      });
    }, 1500);
  };

  const handleCreateLaunchpad = () => {
    triggerCelebration();
    const newLp = {
      id: `lp-${Date.now()}`,
      name: projectName,
      symbol: projectSymbol,
      chain: currentNetwork.id,
      status: 'Live',
      type: saleType === 'fairlaunch' ? 'FairLaunch' : 'Presale',
      badge: 'Audited',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
      banner: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
      description: 'Newly launched community decentralized protocol on Aether Launchpad.',
      softCap: Number(softCap),
      hardCap: Number(hardCap),
      raised: 0.1,
      tokenPrice: `1 ${currentNetwork.symbol} = ${presaleRate} ${projectSymbol}`,
      listingPrice: `1 ${currentNetwork.symbol} = ${Math.floor(presaleRate * 0.9)} ${projectSymbol}`,
      liquidityPercent: Number(liquidityPercent),
      lockTimeMonths: Math.floor(Number(lockDays) / 30),
      minBuy: 0.1,
      maxBuy: 5.0,
      currency: currentNetwork.symbol,
      progress: 0.5,
      contributors: 1,
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 86400000 * 4).toISOString(),
      tokenomics: [
        { name: 'Presale', value: 50, color: '#00f2fe' },
        { name: 'Liquidity DEX', value: 35, color: '#8b5cf6' },
        { name: 'Marketing & Team', value: 15, color: '#ec4899' }
      ],
      links: { website: 'https://aether.app', twitter: 'https://x.com', telegram: 'https://t.me' }
    };

    MOCK_LAUNCHPADS.unshift(newLp);
    setSelectedLaunchpad(newLp);
    setActiveSubTab('detail');
    setStep(1);

    addNotification({
      title: lang === 'ar' ? 'تم إنشاء الاكتتاب بنجاح!' : 'Launchpad Created Successfully!',
      message: `${projectName} presale is now live on ${currentNetwork.name}`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Launchpad Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 text-xs font-semibold mb-2">
            <Rocket className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'منصة الاكتتابات والإطلاق اللامركزي (PinkSale / Pump.fun Style)' : 'Decentralized Launchpad & Fair Launch Protocol'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'منصة إطلاق واكتتاب العملات' : 'Web3 Token Launchpad'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'اكتشف وشارك في أحدث مشاريع البلوكشين، أو أطلق اكتتابك الخاص مع قفل السيولة التلقائي.' : 'Participate in verified presales or launch your own token project with automated DEX liquidity.'}
          </p>
        </div>

        {/* View Switcher / Create Button */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveSubTab('explore')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeSubTab === 'explore' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40' : 'bg-white/[0.04] text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'استعراض الاكتتابات' : 'Explore Presales'}
          </button>
          <button
            onClick={() => setActiveSubTab('create')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-cyber-purple text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-pink-500/20 hover:opacity-90 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'إنشاء اكتتاب جديد' : 'Create Launchpad'}</span>
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: EXPLORE PRESALES DIRECTORY */}
      {activeSubTab === 'explore' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Live', 'Upcoming', 'Filled'].map(st => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                      : 'bg-white/[0.03] text-gray-400 hover:text-white'
                  }`}
                >
                  {st === 'All' ? (lang === 'ar' ? 'الكل' : 'All') : st}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث باسم المشروع أو الرمز...' : 'Search token or project...'}
                className="w-full ps-9 pe-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none"
              />
            </div>
          </div>

          {/* Presales Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLaunchpads.map((lp) => (
              <div
                key={lp.id}
                onClick={() => {
                  setSelectedLaunchpad(lp);
                  setActiveSubTab('detail');
                }}
                className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-pink-500/40 cursor-pointer space-y-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={lp.logo} alt={lp.name} className="w-12 h-12 rounded-xl object-cover border border-white/[0.1]" />
                      <div>
                        <h3 className="font-bold text-sm text-white">{lp.name}</h3>
                        <div className="text-[11px] text-gray-400 font-mono">
                          {lp.symbol} • <span className="uppercase text-cyber-cyan">{lp.chain}</span>
                        </div>
                      </div>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono border ${
                      lp.status === 'Live' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' :
                      lp.status === 'Filled' ? 'bg-purple-500/15 text-purple-400 border-purple-500/30' :
                      'bg-amber-500/15 text-amber-400 border-amber-500/30'
                    }`}>
                      {lp.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {lp.description}
                  </p>

                  {/* Soft / Hard Cap Info */}
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">{lang === 'ar' ? 'الهدف الأقصى (HardCap):' : 'HardCap:'}</span>
                      <span className="font-mono font-bold text-white">{lp.hardCap} {lp.currency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">{lang === 'ar' ? 'سعر الاكتتاب:' : 'Rate:'}</span>
                      <span className="font-mono text-pink-400 font-semibold">{lp.tokenPrice}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-gray-400">{lang === 'ar' ? 'تم جمع:' : 'Progress:'}</span>
                      <span className="text-cyber-cyan font-bold">{lp.raised} / {lp.hardCap} {lp.currency} ({lp.progress}%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyber-cyan transition-all duration-500"
                        style={{ width: `${lp.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Users className="w-3.5 h-3.5" />
                    <span>{lp.contributors} {lang === 'ar' ? 'مشارك' : 'Contributors'}</span>
                  </div>
                  <span className="text-pink-400 font-bold flex items-center gap-1">
                    <span>{lang === 'ar' ? 'تفاصيل الاكتتاب' : 'View Sale'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: DETAILED PRESALE PAGE */}
      {activeSubTab === 'detail' && selectedLaunchpad && (
        <div className="space-y-6">
          <button
            onClick={() => setActiveSubTab('explore')}
            className="text-xs text-gray-400 hover:text-white flex items-center gap-1.5 font-semibold"
          >
            <span>← {lang === 'ar' ? 'العودة لجميع الاكتتابات' : 'Back to all presales'}</span>
          </button>

          {/* Banner & Hero Profile */}
          <div className="relative rounded-3xl glass-panel border border-white/[0.1] overflow-hidden">
            <img src={selectedLaunchpad.banner} alt="Banner" className="w-full h-48 object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/70 to-transparent" />

            <div className="relative -mt-16 p-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex items-center gap-4">
                <img src={selectedLaunchpad.logo} alt={selectedLaunchpad.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-pink-500 shadow-2xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-black text-white">{selectedLaunchpad.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-400 text-xs font-bold font-mono border border-pink-500/30">
                      {selectedLaunchpad.badge}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 font-mono mt-1">
                    {selectedLaunchpad.symbol} • Chain: <span className="uppercase text-cyber-cyan">{selectedLaunchpad.chain}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a href={selectedLaunchpad.links?.website} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-300">
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a href={selectedLaunchpad.links?.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-300">
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Presale Grid: Left Info & Tokenomics vs Right Contribution Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Col (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Description */}
              <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
                <h3 className="font-bold text-sm text-white">{lang === 'ar' ? 'نبذة عن المشروع' : 'Project Summary'}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{selectedLaunchpad.description}</p>
              </div>

              {/* Tokenomics Pie Chart */}
              <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <PieIcon className="w-4 h-4 text-pink-400" />
                    <span>{lang === 'ar' ? 'توزيع التوكنات (Tokenomics)' : 'Token Allocation'}</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={selectedLaunchpad.tokenomics}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={70}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {selectedLaunchpad.tokenomics.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2 text-xs">
                    {selectedLaunchpad.tokenomics.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-gray-300">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                          <span>{item.name}</span>
                        </span>
                        <span className="font-mono font-bold text-white">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Metrics Table */}
              <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
                <h3 className="font-bold text-sm text-white">{lang === 'ar' ? 'بيانات وعقود الاكتتاب' : 'Launchpad Parameters'}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-gray-400 block mb-0.5">Presale Rate</span>
                    <span className="font-mono font-bold text-white">{selectedLaunchpad.tokenPrice}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-gray-400 block mb-0.5">Listing Rate</span>
                    <span className="font-mono font-bold text-white">{selectedLaunchpad.listingPrice}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-gray-400 block mb-0.5">Liquidity Locked %</span>
                    <span className="font-mono font-bold text-emerald-400">{selectedLaunchpad.liquidityPercent}%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-gray-400 block mb-0.5">LP Lockup Time</span>
                    <span className="font-mono font-bold text-cyber-cyan">{selectedLaunchpad.lockTimeMonths} Months</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Interactive Buy Box & Affiliate Link (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-5 rounded-2xl glass-panel border border-pink-500/30 space-y-5 shadow-2xl">
                {/* Live Countdown Clock */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-pink-500/15 to-purple-500/15 border border-pink-500/30 text-center space-y-1">
                  <div className="text-[11px] text-pink-300 uppercase font-mono tracking-wider font-semibold">
                    {lang === 'ar' ? 'الوقت المتبقي لانتهاء الاكتتاب' : 'Presale Ends In'}
                  </div>
                  <div className="text-2xl font-black font-mono text-white tracking-widest">
                    03d : 14h : 28m : 45s
                  </div>
                </div>

                {/* Progress Stats */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">{lang === 'ar' ? 'تم جمع:' : 'Raised:'}</span>
                    <span className="text-white font-bold">{selectedLaunchpad.raised} {selectedLaunchpad.currency} ({selectedLaunchpad.progress}%)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pink-500 to-cyber-cyan"
                      style={{ width: `${selectedLaunchpad.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                    <span>Soft: {selectedLaunchpad.softCap} {selectedLaunchpad.currency}</span>
                    <span>Hard: {selectedLaunchpad.hardCap} {selectedLaunchpad.currency}</span>
                  </div>
                </div>

                {/* Contribution Input */}
                <div className="space-y-3 pt-2 border-t border-white/[0.08]">
                  <label className="text-xs font-bold text-gray-300 block">
                    {lang === 'ar' ? 'المبلغ المراد استثماره:' : 'Amount to Contribute:'}
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      value={buyAmount}
                      onChange={(e) => setBuyAmount(e.target.value)}
                      min={selectedLaunchpad.minBuy}
                      max={selectedLaunchpad.maxBuy}
                      step="0.1"
                      className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono text-sm outline-none focus:border-pink-500"
                    />
                    <span className="absolute end-3.5 top-1/2 -translate-y-1/2 font-mono font-bold text-xs text-gray-400">
                      {selectedLaunchpad.currency}
                    </span>
                  </div>

                  <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                    <span>Tokens to receive:</span>
                    <span className="text-pink-300 font-bold">{Number(buyAmount || 0) * 10000} {selectedLaunchpad.symbol}</span>
                  </div>

                  <button
                    onClick={handleContribute}
                    disabled={isContributing}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-cyber-purple text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-pink-500/20"
                  >
                    {isContributing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                    <span>{lang === 'ar' ? 'شراء والمساهمة في الاكتتاب' : 'Buy Tokens in Presale'}</span>
                  </button>
                </div>

                {/* Affiliate Referral Program */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-300">
                    <span>{lang === 'ar' ? 'برنامج الإحالة (5% عمولة)' : 'Affiliate Link (5% Bonus)'}</span>
                    <button
                      onClick={() => {
                        setAffiliateCopied(true);
                        setTimeout(() => setAffiliateCopied(false), 2000);
                        addNotification({ title: 'Affiliate Link Copied', message: 'Share link with friends to earn 5% bonus', type: 'info' });
                      }}
                      className="text-[10px] text-cyber-cyan flex items-center gap-1"
                    >
                      {affiliateCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{affiliateCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="font-mono text-[10px] text-gray-400 truncate bg-black/40 p-2 rounded-lg">
                    https://aether.app/launchpad/{selectedLaunchpad.id}?ref={address.substring(0, 8)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: CREATE LAUNCHPAD WIZARD */}
      {activeSubTab === 'create' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.1] space-y-6">
            {/* Step Indicators */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              {[
                { s: 1, name: lang === 'ar' ? 'التحقق من التوكن' : 'Verify Token' },
                { s: 2, name: lang === 'ar' ? 'معايير الاكتتاب' : 'Presale Parameters' },
                { s: 3, name: lang === 'ar' ? 'بيانات المشروع' : 'Project Details' }
              ].map(st => (
                <div key={st.s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= st.s ? 'bg-pink-500 text-white' : 'bg-white/[0.05] text-gray-400'
                  }`}>
                    {st.s}
                  </div>
                  <span className="text-xs font-semibold text-gray-300 hidden sm:inline">{st.name}</span>
                </div>
              ))}
            </div>

            {/* Step 1: Token Address & Sale Type */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">
                    {lang === 'ar' ? 'عنوان عقد التوكن (Token Contract Address)' : 'Token Contract Address'}
                  </label>
                  <input
                    type="text"
                    value={tokenAddress}
                    onChange={(e) => setTokenAddress(e.target.value)}
                    placeholder="0x..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 block">
                    {lang === 'ar' ? 'نوع جولة الإطلاق' : 'Launch Style'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSaleType('presale')}
                      className={`p-3 rounded-xl border text-start ${
                        saleType === 'presale' ? 'bg-pink-500/20 border-pink-500 text-white' : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                      }`}
                    >
                      <div className="font-bold text-xs text-white">Standard Presale</div>
                      <div className="text-[11px] text-gray-400">Fixed rate with Soft/Hard Caps</div>
                    </button>
                    <button
                      onClick={() => setSaleType('fairlaunch')}
                      className={`p-3 rounded-xl border text-start ${
                        saleType === 'fairlaunch' ? 'bg-pink-500/20 border-pink-500 text-white' : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                      }`}
                    >
                      <div className="font-bold text-xs text-white">Fair Launch (Bonding Curve)</div>
                      <div className="text-[11px] text-gray-400">Dynamic price based on demand</div>
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs transition-colors"
                >
                  {lang === 'ar' ? 'التالي: معايير الاكتتاب ←' : 'Next: Presale Params →'}
                </button>
              </div>
            )}

            {/* Step 2: Presale Parameters */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1">Presale Rate (Tokens per {currentNetwork.symbol})</label>
                    <input
                      type="number"
                      value={presaleRate}
                      onChange={(e) => setPresaleRate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Liquidity % for DEX</label>
                    <input
                      type="number"
                      value={liquidityPercent}
                      onChange={(e) => setLiquidityPercent(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">SoftCap ({currentNetwork.symbol})</label>
                    <input
                      type="number"
                      value={softCap}
                      onChange={(e) => setSoftCap(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">HardCap ({currentNetwork.symbol})</label>
                    <input
                      type="number"
                      value={hardCap}
                      onChange={(e) => setHardCap(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl bg-white/[0.05] text-white font-bold text-xs"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs"
                  >
                    Next: Project Info →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Project Info & Final Submit */}
            {step === 3 && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 block mb-1">Project Name</label>
                    <input
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Symbol</label>
                    <input
                      type="text"
                      value={projectSymbol}
                      onChange={(e) => setProjectSymbol(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono uppercase"
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300">
                  ⚡ Factory Fee: 0.5 {currentNetwork.symbol} + 2% Raised Amount for DEX Liquidity Locking
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 rounded-xl bg-white/[0.05] text-white font-bold text-xs"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCreateLaunchpad}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-cyber-purple text-white font-bold text-xs shadow-xl shadow-pink-500/20"
                  >
                    Launch Presale Now 🚀
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
