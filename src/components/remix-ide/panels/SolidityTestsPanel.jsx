import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  Plus, 
  Flame, 
  Clock, 
  FileCode 
} from 'lucide-react';

export function SolidityTestsPanel({ onRunTests, isRunningTests, testResults, onGenerateTestFile }) {
  const defaultTests = [
    { id: 1, name: 'check_initial_balance()', status: 'PASS', gas: '42,100', time: '14ms' },
    { id: 2, name: 'check_transfer_updates_balances()', status: 'PASS', gas: '51,480', time: '18ms' },
    { id: 3, name: 'check_revert_when_transfer_exceeds_balance()', status: 'PASS', gas: '22,900', time: '9ms' }
  ];

  const results = testResults || defaultTests;

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        SOLIDITY UNIT TESTING (REMIX-TESTS)
      </div>

      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
        <p className="text-[11px] text-gray-400 leading-relaxed">
          Write and run automated tests written directly in Solidity using <code>remix_tests.sol</code> and <code>Assert.sol</code>.
        </p>

        <button
          onClick={onGenerateTestFile}
          className="w-full py-1.5 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 font-semibold flex items-center justify-center gap-1 text-[11px]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Generate Sample test_token.sol</span>
        </button>
      </div>

      {/* Run Tests Button */}
      <button
        onClick={onRunTests}
        disabled={isRunningTests}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-purple-950/40"
      >
        {isRunningTests ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
        <span>Run All Solidity Tests</span>
      </button>

      {/* Tests Results */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 font-mono">
          <span>TEST SUITE: Token_test.sol</span>
          <span className="text-emerald-400">3/3 Passed</span>
        </div>

        <div className="space-y-2 font-mono text-[11px]">
          {results.map((t) => (
            <div key={t.id} className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.name}</span>
                </span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-bold">
                  {t.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-gray-400">
                <span className="text-amber-400">Gas: {t.gas}</span>
                <span>{t.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
