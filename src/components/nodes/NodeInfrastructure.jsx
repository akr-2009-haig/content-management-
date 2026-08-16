import React, { useState } from 'react';
import { 
  Server, 
  Key, 
  Activity, 
  Droplet, 
  Copy, 
  Check, 
  ExternalLink, 
  Zap, 
  ShieldCheck, 
  RefreshCw, 
  TrendingUp, 
  Plus, 
  Trash2,
  Clock,
  Sparkles,
  BarChart2
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { NETWORKS, MOCK_RPC_STATS } from '../../data/mockData';

export function NodeInfrastructure() {
  const { currentNetwork, address, setBalance, balance, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('endpoints'); // endpoints, analytics, apikeys, faucet
  const [copiedKey, setCopiedKey] = useState(null);

  // API Keys List State
  const [apiKeys, setApiKeys] = useState([
    {
      id: 'key-01',
      name: 'Production dApp Mainnet',
      key: 'aeth_live_89f4b1029c48ea920b',
      created: '2026-08-01',
      requests24h: '1,420,890',
      allowedDomains: '*.aether.app, localhost:3000'
    },
    {
      id: 'key-02',
      name: 'Staging & Dev Environment',
      key: 'aeth_test_33a82910cbe4491028',
      created: '2026-08-10',
      requests24h: '240,110',
      allowedDomains: '*'
    }
  ]);

  // Faucet State
  const [faucetRecipient, setFaucetRecipient] = useState(address);
  const [isClaimingFaucet, setIsClaimingFaucet] = useState(false);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
    addNotification({ title: 'Copied!', message: 'Endpoint URL copied to clipboard', type: 'info' });
  };

  const handleCreateApiKey = () => {
    const newKey = {
      id: `key-${Date.now()}`,
      name: `API Key ${apiKeys.length + 1}`,
      key: 'aeth_live_' + Array.from({ length: 18 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      created: new Date().toISOString().split('T')[0],
      requests24h: '0',
      allowedDomains: '*'
    };
    setApiKeys([...apiKeys, newKey]);
    addNotification({ title: 'New API Key Created', message: 'API key generated successfully.', type: 'success' });
  };

  const handleClaimFaucet = () => {
    setIsClaimingFaucet(true);
    setTimeout(() => {
      setIsClaimingFaucet(false);
      triggerCelebration();
      const added = 2.5;
      setBalance((parseFloat(balance) + added).toFixed(2));
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: lang === 'ar' ? 'تم إرسال الرصيد الاختباري بنجاح!' : 'Faucet Tokens Transferred!',
        message: `Sent 2.5 ${currentNetwork.symbol} to ${faucetRecipient.substring(0, 8)}...`,
        txHash: mockTx,
        type: 'success'
      });
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-400 text-xs font-semibold mb-2">
            <Server className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'بنية النود ومحطة نقاط الـ RPC السحابية (Infura & Alchemy)' : 'Multi-Chain Web3 RPC & Node Infrastructure'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'بنية النود والـ RPC ومفاتيح الـ API' : 'Node Infrastructure & RPC Hub'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'نقاط اتصال فائقة السرعة مع زمن استجابة منخفض، تحليلات مباشرة، وصنبور (Faucet) للعملات الاختبارية.' : 'High-speed dedicated RPC endpoints with low latency, rate-limiting rules, and testnet faucets.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'endpoints', label: lang === 'ar' ? 'نقاط الاتصال (RPCs)' : 'RPC Endpoints' },
            { id: 'analytics', label: lang === 'ar' ? 'التحليلات والأداء' : 'Traffic Analytics' },
            { id: 'apikeys', label: lang === 'ar' ? 'مفاتيح API' : 'API Keys' },
            { id: 'faucet', label: lang === 'ar' ? 'صنبور العملات (Faucet)' : 'Testnet Faucet' }
          ].map(tb => (
            <button
              key={tb.id}
              onClick={() => setActiveTab(tb.id)}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                activeTab === tb.id ? 'bg-teal-500 text-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: RPC ENDPOINTS */}
      {activeTab === 'endpoints' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {NETWORKS.map((net) => (
              <div
                key={net.id}
                className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-teal-500/40 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{net.icon}</span>
                      <div>
                        <h3 className="font-bold text-sm text-white">{net.name}</h3>
                        <div className="text-[11px] text-gray-400 font-mono">Chain ID: {net.chainId} • {net.type}</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{net.status}</span>
                    </span>
                  </div>

                  {/* HTTPS Endpoint */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                      <span>HTTPS RPC Endpoint:</span>
                      <button
                        onClick={() => handleCopy(`https-${net.id}`, net.rpc)}
                        className="text-cyber-cyan flex items-center gap-1 hover:text-white"
                      >
                        {copiedKey === `https-${net.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === `https-${net.id}` ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="font-mono text-[11px] text-gray-200 truncate">{net.rpc}</div>
                  </div>

                  {/* WSS WebSocket Endpoint */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                      <span>WebSocket (WSS) Stream:</span>
                      <button
                        onClick={() => handleCopy(`wss-${net.id}`, net.rpc.replace('https://', 'wss://'))}
                        className="text-cyber-cyan flex items-center gap-1 hover:text-white"
                      >
                        {copiedKey === `wss-${net.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === `wss-${net.id}` ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="font-mono text-[11px] text-gray-200 truncate">{net.rpc.replace('https://', 'wss://')}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Gas: {net.gasPrice}</span>
                  <span className="text-teal-300 font-semibold">Latency: ~22ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TRAFFIC ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Top Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-1">
              <span className="text-gray-400 text-xs">{lang === 'ar' ? 'إجمالي الطلبات (24 ساعة)' : 'Total Requests (24h)'}</span>
              <div className="text-2xl font-black font-mono text-white">{MOCK_RPC_STATS.totalRequests24h}</div>
              <span className="text-[11px] text-emerald-400">+18.5% today</span>
            </div>

            <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-1">
              <span className="text-gray-400 text-xs">{lang === 'ar' ? 'نسبة النجاح' : 'Success Rate'}</span>
              <div className="text-2xl font-black font-mono text-emerald-400">{MOCK_RPC_STATS.successRate}</div>
              <span className="text-[11px] text-gray-400">0.02% error rate</span>
            </div>

            <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-1">
              <span className="text-gray-400 text-xs">{lang === 'ar' ? 'متوسط سرعة الاستجابة' : 'Avg Latency'}</span>
              <div className="text-2xl font-black font-mono text-cyber-cyan">{MOCK_RPC_STATS.avgLatency}</div>
              <span className="text-[11px] text-emerald-400">Ultra-low latency</span>
            </div>

            <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-1">
              <span className="text-gray-400 text-xs">{lang === 'ar' ? 'نقاط الاتصال النشطة' : 'Active Nodes'}</span>
              <div className="text-2xl font-black font-mono text-teal-400">{MOCK_RPC_STATS.activeEndpoints} Chains</div>
              <span className="text-[11px] text-teal-300">Global edge sync</span>
            </div>
          </div>

          {/* Area Chart */}
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-400" />
              <span>{lang === 'ar' ? 'حركة وحجم طلبات الـ RPC على مدار اليوم' : 'Live Request Volume & Latency (24h)'}</span>
            </h3>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_RPC_STATS.chartData}>
                  <defs>
                    <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#475569" fontSize={11} />
                  <YAxis stroke="#475569" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: 'rgba(255,255,255,0.1)' }} />
                  <Area type="monotone" dataKey="requests" stroke="#14b8a6" fillOpacity={1} fill="url(#colorReq)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: API KEYS */}
      {activeTab === 'apikeys' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'مفاتيح الـ API وقواعد الحماية' : 'API Keys & Access Control'}</h2>
            <button
              onClick={handleCreateApiKey}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-teal-500/20"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إنشاء مفتاح جديد' : 'Generate New Key'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {apiKeys.map((k) => (
              <div key={k.id} className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Key className="w-4 h-4 text-teal-400" />
                    <span className="font-bold text-sm text-white">{k.name}</span>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">Created: {k.created}</span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                  <span className="font-mono text-xs text-cyber-cyan">{k.key}</span>
                  <button
                    onClick={() => handleCopy(k.id, k.key)}
                    className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                  >
                    {copiedKey === k.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === k.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>Domain Restrictions: <span className="font-mono text-gray-200">{k.allowedDomains}</span></span>
                  <span className="font-mono text-teal-300 font-bold">{k.requests24h} reqs / 24h</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TESTNET FAUCET */}
      {activeTab === 'faucet' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-teal-500/30 space-y-5 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center mx-auto text-teal-400">
              <Droplet className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-xl font-black text-white">
                {lang === 'ar' ? `صنبور العملات الاختبارية (${currentNetwork.name})` : `${currentNetwork.name} Testnet Faucet`}
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                {lang === 'ar' ? 'احصل على رصيد تجريبي مجاني لتجربة العقود والتوكنات على الشبكات الاختبارية.' : 'Get free testnet tokens to develop and test your smart contracts.'}
              </p>
            </div>

            <div className="space-y-3 text-start text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Target Wallet Address</label>
                <input
                  type="text"
                  value={faucetRecipient}
                  onChange={(e) => setFaucetRecipient(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none focus:border-teal-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-400">Drip Amount:</span>
                <span className="font-mono font-bold text-teal-300 text-sm">2.5 {currentNetwork.symbol}</span>
              </div>

              <button
                onClick={handleClaimFaucet}
                disabled={isClaimingFaucet}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-400 to-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-teal-500/20"
              >
                {isClaimingFaucet ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
                <span>{lang === 'ar' ? 'طلب الرصيد التجريبي فورياً' : 'Request Testnet Tokens'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
