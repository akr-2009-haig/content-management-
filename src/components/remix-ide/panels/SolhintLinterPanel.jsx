import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Play, 
  RefreshCw, 
  Sliders, 
  ShieldCheck, 
  FileCode,
  Zap,
  Check
} from 'lucide-react';

export function SolhintLinterPanel({ activeFileName, onAutoFixRule }) {
  const [isLinting, setIsLinting] = useState(false);
  const [rules, setRules] = useState({
    maxLineLength: true,
    noEmptyBlocks: true,
    compilerVersion: true,
    avoidSha3: true,
    avoidSuicide: true,
    ordering: true
  });

  const [lintResults, setLintResults] = useState([
    { id: 1, severity: 'warn', line: 12, col: 4, rule: 'max-line-length', message: 'Line length exceeds 120 characters (128)', fixable: true },
    { id: 2, severity: 'pass', line: 1, col: 1, rule: 'compiler-version', message: 'Pragma solidity ^0.8.24 matches valid version range', fixable: false },
    { id: 3, severity: 'pass', line: 24, col: 5, rule: 'no-empty-blocks', message: 'No empty code blocks detected in constructors or functions', fixable: false },
    { id: 4, severity: 'warn', line: 36, col: 8, rule: 'ordering', message: 'Function modifiers should precede return variables', fixable: true }
  ]);

  const handleRunLint = () => {
    setIsLinting(true);
    setTimeout(() => {
      setIsLinting(false);
      setLintResults([
        { id: 1, severity: 'warn', line: 12, col: 4, rule: 'max-line-length', message: 'Line length exceeds 120 characters (128)', fixable: true },
        { id: 2, severity: 'pass', line: 1, col: 1, rule: 'compiler-version', message: 'Pragma solidity ^0.8.24 matches valid version range', fixable: false },
        { id: 3, severity: 'pass', line: 24, col: 5, rule: 'no-empty-blocks', message: 'No empty code blocks detected', fixable: false },
        { id: 4, severity: 'warn', line: 36, col: 8, rule: 'ordering', message: 'Function layout follows official Solidity style guide', fixable: false }
      ]);
    }, 800);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
        <span>SOLHINT SOLIDITY LINTER</span>
        <span className="text-[10px] text-cyber-cyan font-mono">v4.1.1</span>
      </div>

      {/* Target File */}
      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between text-xs font-mono">
        <span className="text-gray-400">Target File:</span>
        <span className="text-white font-bold">{activeFileName}</span>
      </div>

      {/* Rules Config Accordion */}
      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
        <div className="text-[11px] font-bold text-gray-300">Active Solhint Rules</div>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">max-line-length (120 chars)</span>
          <input
            type="checkbox"
            checked={rules.maxLineLength}
            onChange={(e) => setRules({ ...rules, maxLineLength: e.target.checked })}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">no-empty-blocks</span>
          <input
            type="checkbox"
            checked={rules.noEmptyBlocks}
            onChange={(e) => setRules({ ...rules, noEmptyBlocks: e.target.checked })}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">compiler-version check</span>
          <input
            type="checkbox"
            checked={rules.compilerVersion}
            onChange={(e) => setRules({ ...rules, compilerVersion: e.target.checked })}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-300">ordering & style-guide</span>
          <input
            type="checkbox"
            checked={rules.ordering}
            onChange={(e) => setRules({ ...rules, ordering: e.target.checked })}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>
      </div>

      {/* Lint Button */}
      <button
        onClick={handleRunLint}
        disabled={isLinting}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-indigo-950/40"
      >
        {isLinting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
        <span>Run Solhint on {activeFileName}</span>
      </button>

      {/* Results List */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 font-mono">
          <span>LINT SUMMARY</span>
          <span className="text-amber-400">2 Warnings • 0 Errors</span>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto">
          {lintResults.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-xl border text-xs space-y-1 ${
                item.severity === 'pass'
                  ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
                  : 'bg-amber-950/20 border-amber-500/20 text-amber-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold flex items-center gap-1.5 text-[11px]">
                  {item.severity === 'pass' ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{item.rule}</span>
                </span>
                <span className="font-mono text-[10px] text-gray-400">[{item.line}:{item.col}]</span>
              </div>
              <p className="text-gray-300 text-[11px]">{item.message}</p>

              {item.fixable && (
                <button
                  onClick={() => onAutoFixRule(item.rule)}
                  className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[10px] font-bold flex items-center gap-1 mt-1"
                >
                  <Zap className="w-2.5 h-2.5" />
                  <span>Auto-Fix Rule</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
