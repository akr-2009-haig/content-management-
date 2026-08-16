import React, { useState } from 'react';
import { 
  Flame, 
  TrendingUp, 
  Crown, 
  Sparkles, 
  Rocket, 
  Coins, 
  DollarSign, 
  ExternalLink, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  MessageSquare,
  Zap,
  CheckCircle2,
  RefreshCw,
  Send
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function BondingCurvePump() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeMemeTab, setActiveMemeTab] = useState('board'); // board, trade, launch
  const [selectedMeme, setSelectedMeme] = useState({
    id: 'meme-01',
    name: 'Pepe Neural Agent',
    symbol: 'PEPAI',
    marketCap: '$61,420',
    targetCap: '$69,000',
    progress: 89.0,
    createdAgo: '14m ago',
    creator: '0x889...0112',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=160&auto=format&fit=crop&q=80',
    description: 'The first autonomous AI frog living on the blockchain executing zero-knowledge trades.',
    price: '0.0000614 SOL',
    replies: 48,
    chartData: [
      { t: '12:00', price: 0.000010 },
      { t: '12:05', price: 0.000022 },
      { t: '12:10', price: 0.000045 },
      { t: '12:15', price: 0.000038 },
      { t: '12:20', price: 0.000055 },
      { t: '12:25', price: 0.0000614 }
    ],
    trades: [
      { type: 'buy', amount: '2.5 SOL', tokens: '40,710,000', user: '7XqB...98ZK', time: '10s ago' },
      { type: 'buy', amount: '1.2 SOL', tokens: '19,540,000', user: '32A...890B', time: '45s ago' },
      { type: 'sell', amount: '0.8 SOL', tokens: '13,020,000', user: '99B...441C', time: '2m ago' },
      { type: 'buy', amount: '5.0 SOL', tokens: '81,420,000', user: '0x71...392A', time: '3m ago' }
    ]
  });

  // Trade Box State
  const [tradeMode, setTradeMode] = useState('buy'); // buy, sell
  const [tradeAmount, setTradeAmount] = useState('1.0');
  const [isTrading, setIsTrading] = useState(false);

  // New Meme Launch Form State
  const [launchName, setLaunchName] = useState('Doge Matrix Quantum');
  const [launchSymbol, setLaunchSymbol] = useState('DMQ');
  const [launchDesc, setLaunchDesc] = useState('AI powered decentralized Doge protocol with instant bonding curve.');
  const [isLaunching, setIsLaunching] = useState(false);

  const handleExecuteTrade = () => {
    setIsTrading(true);
    setTimeout(() => {
      setIsTrading(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      
      const newTrade = {
        type: tradeMode,
        amount: `${tradeAmount} SOL`,
        tokens: `${(Number(tradeAmount) * 16200000).toLocaleString()}`,
        user: `${address.substring(0, 6)}...`,
        time: 'Just now'
      };

      setSelectedMeme(prev => ({
        ...prev,
        progress: Math.min(100, prev.progress + (tradeMode === 'buy' ? 2.5 : -1.5)),
        trades: [newTrade, ...prev.trades]
      }));

      addNotification({
        title: `${tradeMode.toUpperCase()} Order Filled!`,
        message: `Executed ${tradeMode} of ${tradeAmount} SOL on bonding curve`,
        txHash: mockTx,
        type: 'success'
      });
    }, 1200);
  };

  const handleLaunchMeme = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      triggerCelebration();
      
      const newMemeObj = {
        id: `meme-${Date.now()}`,
        name: launchName,
        symbol: launchSymbol,
        marketCap: '$5,000',
        targetCap: '$69,000',
        progress: 7.2,
        createdAgo: 'Just now',
        creator: address.substring(0, 8),
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=160&auto=format&fit=crop&q=80',
        description: launchDesc,
        price: '0.000005 SOL',
        replies: 1,
        chartData: [
          { t: '12:00', price: 0.000005 }
        ],
        trades: [
          { type: 'buy', amount: '0.5 SOL', tokens: '100,000,000', user: `${address.substring(0, 6)}...`, time: 'Just now' }
        ]
      };

      setSelectedMeme(newMemeObj);
      setActiveMemeTab('trade');

      addNotification({
        title: 'Meme Coin Launched on Bonding Curve!',
        message: `${launchName} (${launchSymbol}) is now live for instant trading!`,
        type: 'success'
      });
    }, 1800);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 text-xs font-semibold mb-2">
            <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>{lang === 'ar' ? 'منصة إطلاق الميمات والمنحنى السعري (Pump.fun Style)' : 'Instant Meme Fairlaunch & Bonding Curve Protocol'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'منصة إطلاق وتداول منحنى السيولة (Bonding Curve)' : 'Bonding Curve Meme Factory'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'إطلاق فوري للعملات مع 0% تخصيص للفريق و0% بيع مسبق. عند اكتمال المنحنى (69 ألف دولار) يتم حرق السيولة وإدراجها على Raydium/Uniswap.' : '100% fairlaunch bonding curve with zero presale. Once $69k cap is reached, liquidity is automatically seeded & burned on DEX.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          <button
            onClick={() => setActiveMemeTab('board')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeMemeTab === 'board' ? 'bg-pink-500 text-white font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'ملك التل (King of the Hill)' : 'King of the Hill'}
          </button>
          <button
            onClick={() => setActiveMemeTab('trade')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeMemeTab === 'trade' ? 'bg-pink-500 text-white font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'منصة التداول اللحظي' : 'Live Trade Terminal'}
          </button>
          <button
            onClick={() => setActiveMemeTab('launch')}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-cyber-purple text-white font-bold"
          >
            + {lang === 'ar' ? 'أطلق عملتك الآن' : 'Start a New Coin'}
          </button>
        </div>
      </div>

      {/* VIEW 1: KING OF THE HILL LEADERBOARD */}
      {activeMemeTab === 'board' && (
        <div className="space-y-6">
          {/* King of the Hill Hero Featured Banner */}
          <div
            onClick={() => setActiveMemeTab('trade')}
            className="relative p-6 rounded-3xl glass-panel border border-amber-500/40 bg-gradient-to-br from-amber-950/40 via-[#090d16] to-pink-950/30 cursor-pointer space-y-4 shadow-2xl group hover:border-amber-400 transition-all"
          >
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Crown className="w-4 h-4 animate-bounce text-amber-400" />
              <span>{lang === 'ar' ? '👑 ملك التل المتصدر حالياً (King of the Hill)' : '👑 Current King of the Hill'}</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img src={selectedMeme.image} alt={selectedMeme.name} className="w-16 h-16 rounded-2xl object-cover border border-amber-400/40 shadow-xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">{selectedMeme.name}</h2>
                    <span className="font-mono text-xs text-cyber-cyan font-bold">[{selectedMeme.symbol}]</span>
                  </div>
                  <p className="text-xs text-gray-300 max-w-xl line-clamp-2 mt-1">{selectedMeme.description}</p>
                </div>
              </div>

              <div className="text-start md:text-end space-y-1">
                <div className="text-xs text-gray-400 font-mono">Market Cap: <span className="font-bold text-white text-base">{selectedMeme.marketCap}</span></div>
                <div className="text-xs text-emerald-400 font-mono font-bold">Graduation Progress: {selectedMeme.progress}%</div>
              </div>
            </div>

            {/* Bonding Curve Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-gray-300">
                <span>Bonding Curve: {selectedMeme.marketCap} / $69,000 Target</span>
                <span className="text-pink-400 font-bold">Raydium Graduation at 100%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-cyber-cyan rounded-full transition-all duration-500"
                  style={{ width: `${selectedMeme.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Trending Meme Coins Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              selectedMeme,
              {
                id: 'meme-02',
                name: 'Solana Doge Quantum',
                symbol: 'SDOGE',
                marketCap: '$34,800',
                progress: 50.4,
                image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=160&auto=format&fit=crop&q=80',
                description: 'Fastest cyber doge on Solana SVM layer.',
                replies: 23
              },
              {
                id: 'meme-03',
                name: 'Cat in a Cyber World',
                symbol: 'CYCAT',
                marketCap: '$18,200',
                progress: 26.3,
                image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=160&auto=format&fit=crop&q=80',
                description: 'Decentralized meme AI cat destroying bots.',
                replies: 12
              }
            ].map(m => (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedMeme(m);
                  setActiveMemeTab('trade');
                }}
                className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-pink-500/40 cursor-pointer space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <img src={m.image} alt={m.name} className="w-12 h-12 rounded-xl object-cover border border-white/[0.1]" />
                    <div>
                      <h3 className="font-bold text-sm text-white">{m.name}</h3>
                      <div className="text-[11px] text-cyber-cyan font-mono">{m.symbol} • Cap: {m.marketCap}</div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 line-clamp-2">{m.description}</p>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-300">
                      <span>Bonding Curve:</span>
                      <span className="text-emerald-400 font-bold">{m.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-pink-500 to-cyber-cyan rounded-full" style={{ width: `${m.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-gray-400">
                  <span>💬 {m.replies} Comments</span>
                  <span className="text-pink-400 font-bold flex items-center gap-1">
                    <span>Trade Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: LIVE TRADE TERMINAL & CHART */}
      {activeMemeTab === 'trade' && (
        <div className="space-y-6">
          <button
            onClick={() => setActiveMemeTab('board')}
            className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-semibold"
          >
            ← {lang === 'ar' ? 'العودة لجميع العملات' : 'Back to Leaderboard'}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Chart & Live Feed (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Header Info */}
              <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={selectedMeme.image} alt={selectedMeme.name} className="w-14 h-14 rounded-2xl object-cover border border-pink-500" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-white">{selectedMeme.name}</h2>
                      <span className="font-mono text-xs text-pink-400 font-bold">[{selectedMeme.symbol}]</span>
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                      Current Price: <span className="text-emerald-400 font-bold">{selectedMeme.price}</span> • Cap: {selectedMeme.marketCap}
                    </div>
                  </div>
                </div>

                <div className="text-end">
                  <span className="text-xs text-gray-400 block">Graduation Progress:</span>
                  <span className="text-lg font-black font-mono text-cyber-cyan">{selectedMeme.progress}%</span>
                </div>
              </div>

              {/* Price Chart */}
              <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
                <h3 className="font-bold text-xs text-gray-300 uppercase tracking-wider">
                  Live Bonding Curve Price Chart
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={selectedMeme.chartData}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ec4899" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="t" stroke="#475569" fontSize={11} />
                      <YAxis stroke="#475569" fontSize={11} domain={['auto', 'auto']} />
                      <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.1)' }} />
                      <Area type="monotone" dataKey="price" stroke="#ec4899" fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Live Trades Stream */}
              <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyber-cyan" />
                  <span>Real-Time On-Chain Trades</span>
                </h3>

                <div className="space-y-2 max-h-56 overflow-y-auto font-mono text-xs">
                  {selectedMeme.trades?.map((tr, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          tr.type === 'buy' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {tr.type}
                        </span>
                        <span className="text-white font-bold">{tr.amount}</span>
                        <span className="text-gray-400">({tr.tokens} {selectedMeme.symbol})</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-500 text-[11px]">
                        <span>{tr.user}</span>
                        <span>{tr.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Buy / Sell Action Box (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-3xl glass-panel border border-pink-500/40 space-y-5 shadow-2xl">
                {/* Buy / Sell Tabs */}
                <div className="grid grid-cols-2 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-bold">
                  <button
                    onClick={() => setTradeMode('buy')}
                    className={`py-2 rounded-lg transition-colors ${
                      tradeMode === 'buy' ? 'bg-emerald-500 text-black' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Buy (SOL)
                  </button>
                  <button
                    onClick={() => setTradeMode('sell')}
                    className={`py-2 rounded-lg transition-colors ${
                      tradeMode === 'sell' ? 'bg-rose-500 text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Sell ({selectedMeme.symbol})
                  </button>
                </div>

                {/* Amount Input */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Amount:</span>
                    <span>Balance: 14.85 SOL</span>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      value={tradeAmount}
                      onChange={(e) => setTradeAmount(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono text-sm outline-none focus:border-pink-500"
                    />
                    <span className="absolute end-3.5 top-1/2 -translate-y-1/2 font-mono font-bold text-xs text-gray-400">
                      {tradeMode === 'buy' ? 'SOL' : selectedMeme.symbol}
                    </span>
                  </div>

                  {/* Quick Select Buttons */}
                  <div className="flex gap-2 text-xs font-mono">
                    {['0.1', '0.5', '1.0', '5.0'].map(amt => (
                      <button
                        key={amt}
                        onClick={() => setTradeAmount(amt)}
                        className="flex-1 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 border border-white/[0.06]"
                      >
                        {amt} SOL
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1 font-mono">
                    <div className="flex justify-between text-gray-400">
                      <span>You Receive:</span>
                      <span className="text-white font-bold">{(Number(tradeAmount) * 16200000).toLocaleString()} {selectedMeme.symbol}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Slippage:</span>
                      <span className="text-emerald-400 font-bold">0.5%</span>
                    </div>
                  </div>

                  <button
                    onClick={handleExecuteTrade}
                    disabled={isTrading}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xl ${
                      tradeMode === 'buy'
                        ? 'bg-gradient-to-r from-emerald-400 to-[#14f195] text-black shadow-emerald-500/20'
                        : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-rose-500/20'
                    }`}
                  >
                    {isTrading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                    <span>{tradeMode === 'buy' ? `Place Buy Order (${tradeAmount} SOL)` : `Place Sell Order`}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: LAUNCH NEW MEME COIN */}
      {activeMemeTab === 'launch' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-pink-500/30 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'إطلاق عملة ميم جديدة فوراً' : 'Start a New Coin on Bonding Curve'}</h2>
              <p className="text-xs text-gray-400">{lang === 'ar' ? 'بدون كتابة كود، وبدون رسوم إدراج، وبدون بيع مسبق.' : 'Fair launch coin with instant liquidity & anti-dump bonding curve.'}</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Coin Name</label>
                <input
                  type="text"
                  value={launchName}
                  onChange={(e) => setLaunchName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Ticker / Symbol</label>
                <input
                  type="text"
                  value={launchSymbol}
                  onChange={(e) => setLaunchSymbol(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Description</label>
                <textarea
                  value={launchDesc}
                  onChange={(e) => setLaunchDesc(e.target.value)}
                  rows={3}
                  className="w-full p-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-300">
                🚀 Cost to launch: 0.02 SOL (Includes bonding curve deployment & initial supply mint).
              </div>

              <button
                onClick={handleLaunchMeme}
                disabled={isLaunching}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-[#14f195] text-black font-bold text-xs flex items-center justify-center gap-2 shadow-xl shadow-pink-500/20"
              >
                {isLaunching ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Rocket className="w-4 h-4 text-black" />}
                <span>Launch Meme Coin Now 🚀</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
