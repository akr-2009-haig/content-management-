import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  CheckCircle2, 
  Plus, 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  Code2, 
  Radio, 
  ExternalLink 
} from 'lucide-react';

export function PluginManagerPanel({ onTogglePlugin }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [pluginsList, setPluginsList] = useState([
    { id: 'solidity', name: 'Solidity Compiler', desc: 'Compile Solidity and Yul smart contracts', active: true, author: 'Remix Team', version: '0.8.24' },
    { id: 'udebugger', name: 'Remix Debugger', desc: 'Step-by-step EVM transaction opcode tracer', active: true, author: 'Remix Team', version: '0.2.1' },
    { id: 'staticanalysis', name: 'Solidity Static Analysis', desc: 'AST Walker based security & gas analyzer', active: true, author: 'Remix Team', version: '0.3.4' },
    { id: 'tests', name: 'Solidity Unit Testing', desc: 'Run automated Solidity unit tests with Assert.sol', active: true, author: 'Remix Team', version: '0.1.8' },
    { id: 'etherscan', name: 'Etherscan Contract Verifier', desc: 'Verify and publish contracts directly to Etherscan & BscScan', active: true, author: 'Etherscan', version: '1.2.0' },
    { id: 'circom', name: 'Circom ZK Circuit Compiler', desc: 'Compile zero-knowledge circuits using SnarkJS & Circom', active: false, author: 'ZKVerify', version: '0.4.0' },
    { id: 'noir', name: 'Noir Aztec ZK Compiler', desc: 'Compile Noir Zero-Knowledge programs', active: false, author: 'Aztec Network', version: '0.2.0' },
    { id: 'vyper', name: 'Vyper Compiler', desc: 'Compile pythonic Vyper smart contracts', active: false, author: 'Vyper Team', version: '0.3.10' },
    { id: 'tenderly', name: 'Tenderly Transaction Simulator', desc: 'Simulate transactions in staging forks before mainnet', active: false, author: 'Tenderly', version: '2.0.1' },
    { id: 'starknet', name: 'Starknet Cairo Compiler', desc: 'Compile and deploy Cairo contracts to Starknet L2', active: false, author: 'StarkWare', version: '0.9.0' }
  ]);

  const togglePluginState = (id) => {
    setPluginsList(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
    if (onTogglePlugin) onTogglePlugin(id);
  };

  const filtered = pluginsList.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        PLUGIN MANAGER & EXTENSIONS
      </div>

      {/* Search Plugin */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search plugins..."
          className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none"
        />
      </div>

      {/* Plugins Directory */}
      <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-0.5">
        {filtered.map((p) => (
          <div key={p.id} className="p-3 rounded-2xl glass-card border border-white/[0.08] space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-bold text-white text-xs">{p.name}</div>
                <div className="text-[10px] text-gray-400">{p.desc}</div>
              </div>

              <button
                onClick={() => togglePluginState(p.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                  p.active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-gray-400'
                }`}
              >
                {p.active ? 'Active ✓' : 'Activate'}
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono pt-1 border-t border-white/[0.04]">
              <span>by {p.author}</span>
              <span>v{p.version}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
