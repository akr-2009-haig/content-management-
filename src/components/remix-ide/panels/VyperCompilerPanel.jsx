import React, { useState } from 'react';
import { 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileCode, 
  Zap 
} from 'lucide-react';

export function VyperCompilerPanel({ onCompileVyper }) {
  const [vyperVersion, setVyperVersion] = useState('0.3.10');
  const [isCompiling, setIsCompiling] = useState(false);
  const [vyperResult, setVyperResult] = useState(null);

  const handleCompile = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setVyperResult({
        contractName: 'VyperToken',
        bytecode: '0x6004600c60003960046000f3fe600035...',
        abi: [
          { name: 'name', type: 'function', inputs: [], outputs: [{ type: 'String[32]' }] },
          { name: 'transfer', type: 'function', inputs: [{ name: '_to', type: 'address' }, { name: '_val', type: 'uint256' }], outputs: [{ type: 'bool' }] }
        ]
      });
    }, 1100);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
        <span>VYPER COMPILER</span>
        <span className="text-[10px] text-emerald-400 font-mono">apps/vyper</span>
      </div>

      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">VYPER VERSION</label>
        <select
          value={vyperVersion}
          onChange={(e) => setVyperVersion(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        >
          <option value="0.3.10" className="bg-[#090d16]">0.3.10 (Latest Stable)</option>
          <option value="0.3.9" className="bg-[#090d16]">0.3.9</option>
          <option value="0.3.7" className="bg-[#090d16]">0.3.7</option>
          <option value="0.4.0-beta" className="bg-[#090d16]">0.4.0 (Beta)</option>
        </select>
      </div>

      <button
        onClick={handleCompile}
        disabled={isCompiling}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-emerald-950/40"
      >
        {isCompiling ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
        <span>Compile Vyper Contract (.vy)</span>
      </button>

      {vyperResult && (
        <div className="p-3 rounded-2xl bg-white/[0.02] border border-emerald-500/30 space-y-2 animate-fadeUp font-mono text-xs">
          <div className="flex items-center justify-between text-emerald-400 font-bold">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Vyper Bytecode Generated</span>
            </span>
          </div>

          <div className="p-2 rounded bg-black/40 text-[10px] text-gray-300 break-all">
            {vyperResult.bytecode}
          </div>
        </div>
      )}
    </div>
  );
}
