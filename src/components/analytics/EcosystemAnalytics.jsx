import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  Coins, 
  Layers, 
  Flame, 
  Globe, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Sparkles
} from 'lucide-react';
import { 
  AreaChart, Area, 
  BarChart, Bar, 
  LineChart, Line, 
  XAxis, YAxis, 
  Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function EcosystemAnalytics() {
  const { currentNetwork } = useWeb3();
  const { lang } = useLanguage();

  const [timeRange, setTimeRange] = useState('7d'); // 24h, 7d, 30d, 1y

  const tvlHistoryData = [
    { date: 'Mon', tvl: 142.5, volume: 18.2 },
    { date: 'Tue', tvl: 148.0, volume: 22.4 },
    { date: 'Wed', tvl: 154.2, volume: 28.6 },
    { date: 'Thu', tvl: 151.8, volume: 24.1 },
    { date: 'Fri', tvl: 168.4, volume: 34.8 },
    { date: 'Sat', tvl: 174.9, volume: 38.2 },
    { date: 'Sun', tvl: 182.5, volume: 42.6 }
  ];

  const chainShareData = [
    { name: 'Ethereum', value: 45, color: '#627eea' },
    { name: 'BNB Chain', value: 25, color: '#f0b90b' },
    { name: 'Solana', value: 18, color: '#14f195' },
    { name: 'Arbitrum', value: 7, color: '#28a0f0' },
    { name: 'Base', value: 5, color: '#0052ff' }
  ];

  const topDeployers = [
    { rank: 1, name: 'Aether Protocol Core', address: '0x71C8360d84411122a276Ff8a6A75276D3800392A', contracts: 48, volume: '$14.2M', chain: 'Ethereum' },
    { rank: 2, name: 'SolMatrix AI Labs', address: '7XqB...98ZK', contracts: 32, volume: '$8.9M', chain: 'Solana' },
    { rank: 3, name: 'CyberPay Reserve DAO', address: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c', contracts: 26, volume: '$6.5M', chain: 'BSC' },
    { rank: 4, name: 'Quantum NFT Studio', address: '0x384a92c81923485ab89c92134567890abcdef123', contracts: 19, volume: '$3.4M', chain: 'Base' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-cyan/20 text-cyber-cyan text-[10px] font-mono font-bold border border-cyber-cyan/30">
              Ecosystem Radar
            </span>
            <span className="text-xs text-gray-400">Cross-Chain Metrics & On-Chain Liquidity</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {lang === 'ar' ? 'التحليلات والمؤشرات البيئية الشاملة' : 'Universal Web3 Ecosystem Analytics'}
          </h2>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'متابعة حية للسيولة المقفلة (TVL)، أحجام التداول اليومية، وتصنيف أنشط المطورين عبر 8 شبكات.' : 'Real-time multi-chain TVL, 24h DEX trading volumes, and top contract deployers.'}
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="flex p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-semibold">
          {['24h', '7d', '30d', '1y'].map(tr => (
            <button
              key={tr}
              onClick={() => setTimeRange(tr)}
              className={`px-3 py-1.5 rounded-xl transition-colors ${
                timeRange === tr ? 'bg-cyber-cyan text-black font-bold shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tr}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-1">
          <span className="text-gray-400 text-xs font-mono">Total Value Locked (TVL)</span>
          <div className="text-2xl font-black font-mono text-white">$182,540,290</div>
          <div className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.8% ({timeRange})</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-1">
          <span className="text-gray-400 text-xs font-mono">24h Multi-Chain Volume</span>
          <div className="text-2xl font-black font-mono text-cyber-cyan">$42,610,800</div>
          <div className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+24.5% vs yesterday</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-1">
          <span className="text-gray-400 text-xs font-mono">Active Smart Contracts</span>
          <div className="text-2xl font-black font-mono text-purple-400">8,924</div>
          <div className="text-xs text-purple-300 font-mono">Across 8 EVM & SVM Chains</div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-1">
          <span className="text-gray-400 text-xs font-mono">Cumulative Gas Saved</span>
          <div className="text-2xl font-black font-mono text-emerald-400">$3,420,180</div>
          <div className="text-xs text-emerald-300 font-mono">via Batch Disperse & ERC-721A</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* TVL Growth Area Chart (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyber-cyan" />
              <span>{lang === 'ar' ? 'نمو السيولة المقفلة وحجم التداول (TVL & Volume Trend)' : 'TVL & Daily Volume Growth'}</span>
            </h3>
            <span className="text-xs text-gray-400 font-mono">USD Millions</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tvlHistoryData}>
                <defs>
                  <linearGradient id="tvlColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00f2fe" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="tvl" stroke="#00f2fe" fillOpacity={1} fill="url(#tvlColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chain Liquidity Share Pie Chart (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-purple-400" />
            <span>{lang === 'ar' ? 'توزيع السيولة حسب الشبكة' : 'Liquidity Share by Chain'}</span>
          </h3>

          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chainShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chainShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            {chainShareData.map((c, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-gray-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span>{c.name}</span>
                </span>
                <span className="font-bold text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Contract Deployers Table */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>{lang === 'ar' ? 'قائمة أنشط المطورين والمشاريع على المنظومة' : 'Top Web3 Contract Deployers & Projects'}</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start font-mono">
            <thead>
              <tr className="border-b border-white/[0.08] text-gray-400">
                <th className="pb-3 text-start">Rank</th>
                <th className="pb-3 text-start">Entity / Developer</th>
                <th className="pb-3 text-start">Primary Chain</th>
                <th className="pb-3 text-start">Contracts Deployed</th>
                <th className="pb-3 text-start">Total Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {topDeployers.map((d) => (
                <tr key={d.rank} className="hover:bg-white/[0.02]">
                  <td className="py-3 text-cyber-cyan font-bold">#{d.rank}</td>
                  <td className="py-3">
                    <div className="font-bold text-white">{d.name}</div>
                    <div className="text-[10px] text-gray-500">{d.address}</div>
                  </td>
                  <td className="py-3 text-gray-300">{d.chain}</td>
                  <td className="py-3 text-white font-bold">{d.contracts} Contracts</td>
                  <td className="py-3 text-emerald-400 font-bold">{d.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
