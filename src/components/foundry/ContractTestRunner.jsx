import React, { useState } from 'react';
import { 
  Play, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Layers, 
  Terminal, 
  RefreshCw, 
  Sparkles, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function ContractTestRunner() {
  const { addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState([
    { id: 1, name: 'test_standard_transfer()', status: 'PASS', gas: '51,240', duration: '12ms' },
    { id: 2, name: 'test_burn_reduces_supply()', status: 'PASS', gas: '34,120', duration: '8ms' },
    { id: 3, name: 'test_anti_whale_reverts_over_limit()', status: 'PASS', gas: '24,900', duration: '15ms' },
    { id: 4, name: 'test_unauthorized_mint_reverts()', status: 'PASS', gas: '18,400', duration: '6ms' },
    { id: 5, name: 'testFuzz_arbitrary_transfer_fuzzing(uint256 amount)', status: 'PASS (256 runs)', gas: '48,190', duration: '42ms' }
  ]);

  const storageSlots = [
    { slot: '0x00', variable: 'address private _owner', offset: '0 bytes', value: '0x71C8360d84411122a276Ff8a6A75276D3800392A' },
    { slot: '0x01', variable: 'uint256 private _totalSupply', offset: '0 bytes', value: '1,000,000,000 * 10^18' },
    { slot: '0x02', variable: 'mapping(address => uint256) private _balances', offset: 'keccak256(key . slot)', value: '[Dynamic Hash Map]' },
    { slot: '0x03', variable: 'mapping(address => mapping(address => uint256)) _allowances', offset: 'keccak256(key . slot)', value: '[Nested Hash Map]' }
  ];

  const handleRunAllTests = () => {
    setIsRunningTests(true);
    setTimeout(() => {
      setIsRunningTests(false);
      triggerCelebration();
      addNotification({
        title: 'Foundry Test Suite Passed!',
        message: '5/5 unit & fuzz tests completed with 100% code coverage.',
        type: 'success'
      });
    }, 1400);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs font-semibold mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مشغّل الاختبارات وفحص تخزين الذاكرة (Foundry & Hardhat Runner)' : 'Foundry Forge & Hardhat Test Suite'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'مشغّل الاختبارات ومفتش تخزين الذاكرة' : 'Foundry Test Runner & EVM Storage'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'تشغيل اختبارات الوحدة واختبارات العشوائية (Fuzzing) وفحص طبقات التخزين (EVM Storage Slots).' : 'Run unit & fuzz tests, profile gas consumption, and inspect physical EVM storage layout.'}
          </p>
        </div>

        <button
          onClick={handleRunAllTests}
          disabled={isRunningTests}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:opacity-90 transition-all"
        >
          {isRunningTests ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          <span>{lang === 'ar' ? 'تشغيل جميع الاختبارات (forge test)' : 'Run forge test'}</span>
        </button>
      </div>

      {/* Tests Results Panel */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-300 font-bold">Suite: StandardTokenTest (Foundry v0.2.0)</span>
          <span className="text-emerald-400 font-bold">5 Passed • 0 Failed • 100% Coverage</span>
        </div>

        <div className="space-y-2.5 font-mono text-xs">
          {testResults.map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-[#04060a] border border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  {t.status}
                </span>
                <span className="text-white">{t.name}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400 text-[11px]">
                <span className="text-amber-400">Gas: {t.gas}</span>
                <span>Time: {t.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EVM Storage Layout Inspector */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyber-cyan" />
          <span>{lang === 'ar' ? 'تخطيط فتحات الذاكرة (EVM Storage Slots Layout)' : 'EVM Storage Slot Layout'}</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start font-mono">
            <thead>
              <tr className="border-b border-white/[0.08] text-gray-400">
                <th className="pb-2 text-start">Slot</th>
                <th className="pb-2 text-start">State Variable</th>
                <th className="pb-2 text-start">Offset</th>
                <th className="pb-2 text-start">Current Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {storageSlots.map((s, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 text-cyber-cyan font-bold">{s.slot}</td>
                  <td className="py-2.5 text-white">{s.variable}</td>
                  <td className="py-2.5 text-gray-400">{s.offset}</td>
                  <td className="py-2.5 text-emerald-400 font-bold truncate max-w-xs">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
