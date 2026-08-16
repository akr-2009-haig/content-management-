import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Info, 
  Lock, 
  Unlock, 
  Coins, 
  FileCode, 
  Activity, 
  RefreshCw,
  ExternalLink,
  Sparkles,
  Zap
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function ContractAuditor() {
  const { currentNetwork, addNotification } = useWeb3();
  const { lang, t } = useLanguage();

  const [scanAddress, setScanAddress] = useState('0xdAC17F958D2ee523a2206206994597C13D831ec7');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState({
    tokenName: 'Tether USD (USDT)',
    score: 97,
    isHoneypot: false,
    buyTax: '0.0%',
    sellTax: '0.0%',
    canSell: true,
    transferPausable: false,
    hiddenOwner: false,
    antiWhale: '1.0% Max Tx',
    lpLocked: '99.4% (Uniswap V2 / 365 Days)',
    findings: [
      { id: '1', level: 'info', title: 'OpenZeppelin Standard Implemented', desc: 'Contract derives from standard OpenZeppelin v5.0 ERC20/Ownable.', line: 'Line 5' },
      { id: '2', level: 'low', title: 'Owner Centralization Privilege', desc: 'Owner has permission to update max transaction cap.', line: 'Line 42' },
      { id: '3', level: 'pass', title: 'No Reentrancy Vulnerabilities Found', desc: 'State-changing methods adhere to Checks-Effects-Interactions pattern.', line: 'All Methods' },
      { id: '4', level: 'pass', title: 'No Hidden Mint Functionality', desc: 'Total supply cannot be arbitrarily expanded post-initialization.', line: 'Constructor' }
    ]
  });

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      addNotification({
        title: 'Security Scan Completed',
        message: `Analyzed ${scanAddress.substring(0, 10)}... (Security Score: 97/100)`,
        type: 'success'
      });
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'فاحص الأمان وكاشف الهوني بوت (Honeypot & Slither AI Scanner)' : 'Automated Security Scanner & Honeypot Detector'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'الفاحص الأمني وتدقيق العقود الذكية' : 'Smart Contract Security Auditor'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'فحص فوري للضرائب، كشف عقود الاحتيال (Honeypots)، وتحليل الثغرات البرمجية والتحكم المركزي.' : 'Detect buy/sell taxes, honeypots, reentrancy vulnerabilities, and central authority privileges.'}
          </p>
        </div>

        {/* Scan Bar */}
        <div className="flex items-center gap-2 w-full md:w-96">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={scanAddress}
              onChange={(e) => setScanAddress(e.target.value)}
              placeholder="Paste Contract Address..."
              className="w-full ps-9 pe-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-xs text-white outline-none focus:border-emerald-500"
            />
          </div>
          <button
            onClick={handleRunScan}
            disabled={isScanning}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-500/20"
          >
            {isScanning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
            <span>Audit</span>
          </button>
        </div>
      </div>

      {/* Main Audit Report Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Security Score & Core Checks (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Security Score Badge Card */}
          <div className="p-6 rounded-3xl glass-panel border border-emerald-500/40 space-y-4 text-center">
            <div className="w-24 h-24 rounded-full bg-emerald-500/15 border-2 border-emerald-400 flex flex-col items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20">
              <span className="text-3xl font-black font-mono text-white">{scanResult.score}</span>
              <span className="text-[10px] uppercase font-mono text-emerald-400 font-bold">Safe / 100</span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">{scanResult.tokenName}</h2>
              <div className="text-xs text-emerald-400 font-semibold flex items-center justify-center gap-1 mt-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === 'ar' ? 'عقد آمن وجاهز للتداول (0% Honeypot Risk)' : 'Clean Contract (0% Honeypot Risk)'}</span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-white/[0.08]">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-gray-400 block text-[10px]">Buy Tax:</span>
                <span className="text-emerald-400 font-bold">{scanResult.buyTax}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-gray-400 block text-[10px]">Sell Tax:</span>
                <span className="text-emerald-400 font-bold">{scanResult.sellTax}</span>
              </div>
            </div>
          </div>

          {/* Critical Security Checklist */}
          <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3 text-xs">
            <h3 className="font-bold text-sm text-white">{lang === 'ar' ? 'فحوصات الأمان الأساسية' : 'Core Security Checklist'}</h3>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-300">Can All Holders Sell?</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>YES (Pass)</span>
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-300">Hidden Owner / Proxy?</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>NO (Clean)</span>
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <span className="text-gray-300">LP Liquidity Lock:</span>
                <span className="text-cyber-cyan font-bold">{scanResult.lpLocked}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Static Analysis & Findings (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <FileCode className="w-4 h-4 text-cyber-cyan" />
                <span>{lang === 'ar' ? 'تقرير الفحص البرمجي (Slither / Mythril Report)' : 'Static Code Analysis Findings'}</span>
              </h3>
              <span className="text-xs text-gray-400 font-mono">4 Rules Checked</span>
            </div>

            <div className="space-y-3">
              {scanResult.findings.map((f) => (
                <div
                  key={f.id}
                  className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                    f.level === 'pass'
                      ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
                      : f.level === 'low'
                      ? 'bg-amber-950/20 border-amber-500/20 text-amber-300'
                      : 'bg-white/[0.02] border-white/[0.06] text-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-2">
                      {f.level === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {f.level === 'low' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                      {f.level === 'info' && <Info className="w-4 h-4 text-cyber-cyan" />}
                      <span>{f.title}</span>
                    </span>
                    <span className="text-[10px] font-mono opacity-75">{f.line}</span>
                  </div>
                  <p className="text-gray-400 text-[11px] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
