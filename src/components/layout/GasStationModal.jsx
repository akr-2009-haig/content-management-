import React, { useState } from 'react';
import { 
  Flame, 
  X, 
  TrendingDown, 
  TrendingUp, 
  Zap, 
  Clock, 
  Activity, 
  Calculator, 
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function GasStationModal({ isOpen, onClose }) {
  const { currentNetwork, gasPrice } = useWeb3();
  const { lang, t } = useLanguage();

  const [selectedTxType, setSelectedTxType] = useState('swap'); // transfer, swap, nft, deploy

  if (!isOpen) return null;

  const gasTiers = [
    { name: 'Slow', gwei: gasPrice.slow, time: '~3 mins', costUSD: '$0.42', icon: '🐢', color: 'border-blue-500/30 text-blue-400 bg-blue-500/10' },
    { name: 'Standard', gwei: gasPrice.standard, time: '~30 secs', costUSD: '$0.58', icon: '⚡', color: 'border-cyber-cyan/40 text-cyber-cyan bg-cyber-cyan/10' },
    { name: 'Fast', gwei: gasPrice.fast, time: '~12 secs', costUSD: '$0.75', icon: '🚀', color: 'border-purple-500/30 text-purple-400 bg-purple-500/10' },
    { name: 'Instant', gwei: Math.round(gasPrice.fast * 1.3), time: '~3 secs', costUSD: '$0.98', icon: '🔥', color: 'border-amber-500/30 text-amber-400 bg-amber-500/10' }
  ];

  const gasEstimates = {
    transfer: { gasUnits: '21,000', ethCost: '0.00038 ETH', usdCost: '$1.08', title: 'ETH / Token Transfer' },
    swap: { gasUnits: '145,000', ethCost: '0.00261 ETH', usdCost: '$7.44', title: 'Uniswap / DEX Swap' },
    nft: { gasUnits: '120,000', ethCost: '0.00216 ETH', usdCost: '$6.15', title: 'NFT Drop Mint (ERC-721A)' },
    deploy: { gasUnits: '1,450,000', ethCost: '0.02610 ETH', usdCost: '$74.38', title: 'Smart Contract Deployment' }
  };

  const chartData = [
    { time: '00:00', gwei: 14 },
    { time: '04:00', gwei: 12 },
    { time: '08:00', gwei: 22 },
    { time: '12:00', gwei: 28 },
    { time: '16:00', gwei: 34 },
    { time: '20:00', gwei: 24 },
    { time: 'Now', gwei: gasPrice.standard }
  ];

  const currentEst = gasEstimates[selectedTxType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl rounded-3xl glass-panel border border-amber-500/30 p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto animate-fadeUp">
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">
                  {lang === 'ar' ? 'محطة تتبع وحساب أسعار الغاز (Gas Station)' : `${currentNetwork.name} Gas Tracker & Calculator`}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                  EIP-1559 Active
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {lang === 'ar' ? 'متابعة حية للرسوم الأساسية وأسعار الأولوية وحاسبة التكلفة التقديرية للمعاملات.' : 'Live Base Fee, Priority Fee, gas tiers, and accurate transaction cost estimator.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Gas Speed Tiers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {gasTiers.map((t, i) => (
            <div key={i} className={`p-4 rounded-2xl border flex flex-col justify-between space-y-2 ${t.color}`}>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <span className="text-base">{t.icon}</span>
                  <span>{t.name}</span>
                </span>
                <span className="text-[10px] opacity-75">{t.time}</span>
              </div>

              <div>
                <div className="text-xl font-black font-mono text-white">{t.gwei} Gwei</div>
                <div className="text-[11px] opacity-80 font-mono">{t.costUSD}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Gas Estimation Calculator */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-cyber-cyan" />
              <span>{lang === 'ar' ? 'حاسبة تكلفة المعاملات المتوقعة' : 'Transaction Fee Estimator'}</span>
            </h4>
          </div>

          {/* Action Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'transfer', label: 'Transfer' },
              { id: 'swap', label: 'DEX Swap' },
              { id: 'nft', label: 'NFT Mint' },
              { id: 'deploy', label: 'Deploy Contract' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedTxType(item.id)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors ${
                  selectedTxType === item.id
                    ? 'bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-bold'
                    : 'bg-white/[0.04] text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Estimated Cost Breakdown */}
          <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-gray-400">Operation:</span>
              <span className="text-white font-bold">{currentEst.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Estimated Gas Units:</span>
              <span className="text-cyber-cyan font-bold">{currentEst.gasUnits} units</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Estimated Total Cost:</span>
              <span className="text-emerald-400 font-bold text-sm">{currentEst.ethCost} ({currentEst.usdCost})</span>
            </div>
          </div>
        </div>

        {/* 24-Hour Gas Trend Chart */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
          <h4 className="font-bold text-xs text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-purple-400" />
            <span>{lang === 'ar' ? 'مؤشر تذبذب الغاز خلال 24 ساعة' : '24-Hour Gas Price Trend (Gwei)'}</span>
          </h4>

          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gasGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="gwei" stroke="#f59e0b" fillOpacity={1} fill="url(#gasGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
