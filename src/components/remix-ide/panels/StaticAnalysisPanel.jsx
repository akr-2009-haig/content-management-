import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Play, 
  RefreshCw, 
  Info, 
  Flame, 
  Sliders,
  ExternalLink
} from 'lucide-react';

export function StaticAnalysisPanel({ onRunAnalysis, isAnalyzing, analysisResults }) {
  const [secChecked, setSecChecked] = useState(true);
  const [gasChecked, setGasChecked] = useState(true);
  const [ercChecked, setErcChecked] = useState(true);

  const defaultResults = [
    { id: '1', cat: 'Security', title: 'Checks-Effects-Interactions Pattern', severity: 'pass', desc: 'Contract methods protect against reentrancy vulnerabilities.', file: 'Token.sol:34' },
    { id: '2', cat: 'Security', title: 'No tx.origin Authentication Found', severity: 'pass', desc: 'Authentication properly relies on msg.sender.', file: 'Token.sol:18' },
    { id: '3', cat: 'Gas', title: 'Immutable State Variables Optimization', severity: 'low', desc: '_decimals can be marked as immutable to save SLOAD gas.', file: 'Token.sol:12' },
    { id: '4', cat: 'ERC', title: 'ERC20 Compliance Verified', severity: 'pass', desc: 'All required events (Transfer, Approval) and view functions conform to EIP-20.', file: 'Token.sol:1' }
  ];

  const results = analysisResults || defaultResults;

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        SOLIDITY STATIC ANALYSIS (AST WALKER)
      </div>

      {/* Categories Toggle */}
      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
        <div className="text-[11px] font-bold text-gray-300">Rules Categories</div>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">Security & Vulnerabilities</span>
          <input
            type="checkbox"
            checked={secChecked}
            onChange={(e) => setSecChecked(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">Gas & Efficiency Optimizations</span>
          <input
            type="checkbox"
            checked={gasChecked}
            onChange={(e) => setGasChecked(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">ERC Standards & Conventions</span>
          <input
            type="checkbox"
            checked={ercChecked}
            onChange={(e) => setErcChecked(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>
      </div>

      {/* Run Button */}
      <button
        onClick={onRunAnalysis}
        disabled={isAnalyzing}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-emerald-950/40"
      >
        {isAnalyzing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
        <span>Run Static Analysis</span>
      </button>

      {/* Results List */}
      <div className="space-y-2.5 pt-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400">
          <span>FINDINGS ({results.length})</span>
          <span className="text-emerald-400 font-mono">0 Critical</span>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {results.map((r) => (
            <div
              key={r.id}
              className={`p-3 rounded-xl border text-xs space-y-1 ${
                r.severity === 'pass'
                  ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
                  : 'bg-amber-950/20 border-amber-500/20 text-amber-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-1.5">
                  {r.severity === 'pass' ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{r.title}</span>
                </span>
                <span className="text-[10px] font-mono text-gray-400">{r.file}</span>
              </div>
              <p className="text-gray-400 text-[11px] leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
