import React, { useState } from 'react';
import { 
  BookOpen, 
  Code2, 
  Layers, 
  ShieldCheck, 
  Copy, 
  Check, 
  Search, 
  Terminal, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function Web3CheatSheet() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('solidity'); // solidity, erc, rpc
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (idx, text) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const soliditySnippets = [
    {
      title: 'Visibility Specifiers',
      desc: 'Controls function accessibility from outside and derived contracts.',
      code: `function funcPublic() public {}       // Callable externally and internally\nfunction funcExternal() external {}   // Callable ONLY externally (saves gas on arrays)\nfunction funcInternal() internal {}   // Callable ONLY internally and by derived contracts\nfunction funcPrivate() private {}     // Callable ONLY from this exact contract`
    },
    {
      title: 'State Mutability (pure vs view vs payable)',
      desc: 'Declares whether a function reads or modifies state storage.',
      code: `function calculateSum(uint a, uint b) external pure returns (uint) { return a + b; }\nfunction getBalance(address user) external view returns (uint) { return balances[user]; }\nfunction deposit() external payable { require(msg.value > 0); }`
    },
    {
      title: 'Global Variables & Block Properties',
      desc: 'Standard global EVM environment variables available in every call.',
      code: `msg.sender          // address: sender of the current call\nmsg.value           // uint: number of wei sent with the message\nblock.timestamp     // uint: current block timestamp (seconds since unix epoch)\nblock.number        // uint: current block number\ntx.gasprice         // uint: gas price of the transaction`
    },
    {
      title: 'Custom Errors (Gas Saver vs require strings)',
      desc: 'Solidity 0.8.4+ custom errors save significant deployment & runtime gas.',
      code: `error InsufficientBalance(uint256 available, uint256 required);\n\nfunction withdraw(uint256 amount) external {\n    if (balanceOf[msg.sender] < amount) {\n        revert InsufficientBalance(balanceOf[msg.sender], amount);\n    }\n}`
    }
  ];

  const ercStandards = [
    { standard: 'ERC-20', name: 'Fungible Token Standard', useCase: 'Currencies, governance tokens, staking rewards', gas: 'Medium (~1.2M deploy)' },
    { standard: 'ERC-721A', name: 'Consecutive Batch Mint NFT', useCase: 'Generative NFT drops (Mint 10 for price of 1)', gas: 'Ultra-Low (~0.8M deploy)' },
    { standard: 'ERC-1155', name: 'Multi-Token Standard', useCase: 'Gaming assets, semi-fungible tickets, potions', gas: 'Low (~1.4M deploy)' },
    { standard: 'ERC-2981', name: 'NFT Royalty Standard', useCase: 'Secondary sales creator royalties (e.g. 5%)', gas: 'Lightweight interface' },
    { standard: 'ERC-4337', name: 'Account Abstraction', useCase: 'Smart wallets with gasless paymaster & session keys', gas: 'UserOp bundler based' },
    { standard: 'ERC-6551', name: 'Token Bound Accounts', useCase: 'NFT owns tokens and other NFTs as an independent wallet', gas: 'Proxy registry based' }
  ];

  const rpcMethods = [
    { method: 'eth_call', desc: 'Executes a new message call immediately without creating a transaction on the blockchain.' },
    { method: 'eth_sendRawTransaction', desc: 'Submits a signed transaction serialized in hex to the network mempool.' },
    { method: 'eth_estimateGas', desc: 'Generates and returns an estimate of how much gas is necessary to allow the transaction to complete.' },
    { method: 'eth_getBalance', desc: 'Returns the balance of the account of given address in Wei.' },
    { method: 'eth_getBlockByNumber', desc: 'Returns information about a block by block number.' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-purple/20 text-purple-300 text-[10px] font-mono font-bold border border-purple-500/30">
              Developer Reference
            </span>
            <span className="text-xs text-gray-400">Solidity, ERC Standards & JSON-RPC Reference</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {lang === 'ar' ? 'دليل ومراجع المطورين ومعايير الويب 3' : 'Web3 Developer Cheat Sheet & Standards'}
          </h2>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'مرجع شامل ومختصر لقواعد لغة Solidity، معايير الـ ERC، ودوال الـ RPC الأساسية.' : 'Quick reference guide for Solidity syntax, ERC standard specifications, and JSON-RPC methods.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'solidity', label: 'Solidity 0.8.x', icon: Code2 },
            { id: 'erc', label: 'ERC Standards', icon: Layers },
            { id: 'rpc', label: 'JSON-RPC Core', icon: Terminal }
          ].map(tb => {
            const Icon = tb.icon;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id)}
                className={`px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors ${
                  activeTab === tb.id ? 'bg-cyber-purple text-white font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SOLIDITY SNIPPETS */}
      {activeTab === 'solidity' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {soliditySnippets.map((s, idx) => (
            <div key={idx} className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">{s.title}</h3>
                  <button
                    onClick={() => handleCopy(idx, s.code)}
                    className="p-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-cyber-cyan"
                  >
                    {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-400">{s.desc}</p>
              </div>

              <pre className="p-3.5 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-[11px] text-purple-300 overflow-x-auto leading-relaxed">
                <code>{s.code}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: ERC STANDARDS */}
      {activeTab === 'erc' && (
        <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start font-mono">
              <thead>
                <tr className="border-b border-white/[0.08] text-gray-400">
                  <th className="pb-3 text-start">Standard</th>
                  <th className="pb-3 text-start">Specification Name</th>
                  <th className="pb-3 text-start">Primary Use Case</th>
                  <th className="pb-3 text-start">Gas Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {ercStandards.map((e, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <td className="py-3 text-cyber-cyan font-bold">{e.standard}</td>
                    <td className="py-3 text-white font-semibold">{e.name}</td>
                    <td className="py-3 text-gray-300">{e.useCase}</td>
                    <td className="py-3 text-emerald-400 font-bold">{e.gas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: JSON-RPC METHODS */}
      {activeTab === 'rpc' && (
        <div className="space-y-3">
          {rpcMethods.map((r, idx) => (
            <div key={idx} className="p-4 rounded-2xl glass-card border border-white/[0.08] flex items-start justify-between gap-4 font-mono text-xs">
              <div>
                <div className="font-bold text-cyber-cyan text-sm">{r.method}()</div>
                <p className="text-gray-300 font-sans text-xs mt-1">{r.desc}</p>
              </div>

              <button
                onClick={() => handleCopy(`rpc-${idx}`, r.method)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-400 hover:text-white"
              >
                {copiedIndex === `rpc-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
