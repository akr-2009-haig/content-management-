import React, { useState } from 'react';
import { 
  Bug, 
  Play, 
  ArrowRight, 
  ArrowLeft, 
  ArrowDown, 
  ArrowUp, 
  SkipForward, 
  SkipBack, 
  Layers, 
  Database, 
  Cpu, 
  Terminal,
  RefreshCw
} from 'lucide-react';

export function DebuggerPanel({ txHashToDebug, onStartDebugging, isDebugging }) {
  const [txHashInput, setTxHashInput] = useState(txHashToDebug || '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0');
  const [currentStep, setCurrentStep] = useState(24);
  const totalSteps = 148;

  const currentOpcode = 'JUMPI';
  const currentPc = '0x01a4';

  const localVariables = [
    { name: 'from', type: 'address', value: '0x71C8360d84411122a276Ff8a6A75276D3800392A' },
    { name: 'to', type: 'address', value: '0x384a92c81923485ab89c92134567890abcdef123' },
    { name: 'value', type: 'uint256', value: '1000000000000000000 (1 ETH)' }
  ];

  const stackItems = [
    '0x00000000000000000000000071c8360d84411122a276ff8a6a75276d3800392a',
    '0x0000000000000000000000000000000000000000000000000de0b6b3a7640000',
    '0x0000000000000000000000000000000000000000000000000000000000000001'
  ];

  const storageItems = [
    { slot: '0x0', key: 'owner', value: '0x71C8360d84411122a276Ff8a6A75276D3800392A' },
    { slot: '0x1', key: 'totalSupply', value: '1000000000000000000000000' }
  ];

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        REMIX DEBUGGER (VM TRACER)
      </div>

      {/* Tx Hash Input & Debug Action */}
      <div className="space-y-1.5">
        <label className="text-[10px] text-gray-400 block uppercase font-bold">TRANSACTION HASH</label>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={txHashInput}
            onChange={(e) => setTxHashInput(e.target.value)}
            placeholder="0xTransactionHash..."
            className="flex-1 px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-[11px] text-white outline-none"
          />
          <button
            onClick={() => onStartDebugging(txHashInput)}
            className="px-3 py-1.5 rounded-lg bg-cyber-cyan text-black font-bold text-xs hover:opacity-90 transition-all flex items-center gap-1"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Debug</span>
          </button>
        </div>
      </div>

      {/* Stepping Controls Bar */}
      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3 font-mono">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-cyber-cyan font-bold">Step {currentStep} / {totalSteps}</span>
          <span className="text-gray-400">PC: <span className="text-white">{currentPc}</span> ({currentOpcode})</span>
        </div>

        {/* Stepping Buttons */}
        <div className="flex items-center justify-between gap-1">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 10))}
            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300"
            title="Jump Back 10 Steps"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300"
            title="Step Over Back"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
            className="p-1.5 rounded-lg bg-cyber-cyan/20 hover:bg-cyber-cyan/30 text-cyber-cyan border border-cyber-cyan/30"
            title="Step Into (F11)"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300"
            title="Step Over (F10)"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 10))}
            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300"
            title="Jump Forward 10 Steps"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Step Slider */}
        <input
          type="range"
          min="0"
          max={totalSteps}
          value={currentStep}
          onChange={(e) => setCurrentStep(Number(e.target.value))}
          className="w-full accent-cyber-cyan h-1 bg-white/[0.1] rounded-lg cursor-pointer"
        />
      </div>

      {/* Solidity Local Variables Panel */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
        <div className="text-[11px] font-bold text-gray-300 uppercase flex items-center justify-between">
          <span>Solidity Locals</span>
          <span className="text-[10px] text-gray-500 font-mono">Decoded</span>
        </div>

        <div className="space-y-1 font-mono text-[11px]">
          {localVariables.map((v, i) => (
            <div key={i} className="flex items-center justify-between py-1 border-b border-white/[0.03]">
              <span className="text-cyber-cyan">{v.name} ({v.type})</span>
              <span className="text-gray-200 truncate max-w-[150px]">{v.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stack & Storage Panels */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
        <div className="text-[11px] font-bold text-gray-300 uppercase flex items-center justify-between">
          <span>EVM Stack</span>
          <span className="text-[10px] text-gray-500 font-mono">3 Items</span>
        </div>

        <div className="space-y-1 font-mono text-[10px] text-gray-300 max-h-28 overflow-y-auto">
          {stackItems.map((st, i) => (
            <div key={i} className="p-1 rounded bg-black/40 text-gray-300 truncate">
              [{i}]: {st}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
