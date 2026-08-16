import React, { useState } from 'react';
import { 
  Terminal, 
  Copy, 
  Check, 
  Play, 
  Code2, 
  Sparkles, 
  ExternalLink,
  Layers
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export function ThirdwebCliTab() {
  const { lang } = useLanguage();
  const [selectedFramework, setSelectedFramework] = useState('nextjs');
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [copied, setCopied] = useState(false);

  const cliCommands = [
    { cmd: `npx thirdweb create --template ${selectedFramework}-starter`, desc: 'Creates a fully configured Web3 dApp with React & ConnectButton.' },
    { cmd: 'npx thirdweb deploy', desc: 'Compiles contract with Hardhat/Foundry and opens zero-config deployment dashboard.' },
    { cmd: 'npx thirdweb publish', desc: 'Publishes smart contract to the global on-chain Thirdweb Registry.' },
    { cmd: 'npx thirdweb generate', desc: 'Generates strict TypeScript bindings & TypeChain interfaces from ABI.' }
  ];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/30">
            Developer CLI
          </span>
          <span className="text-xs text-gray-400">Command Line Interface & Code Generator</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'أوامر سطر الأوامر ومولد الأكواد (Thirdweb CLI Generator)' : 'Thirdweb CLI & SDK Code Generator'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'إنشاء المشاريع ونشر العقود وتوليد أكواد TypeScript المكتوبة بأنواع صارمة (TypeChain) بأمر واحد.' : 'Scaffold Next.js/React apps, deploy contracts without private keys, and generate typed SDKs.'}
        </p>
      </div>

      {/* CLI Snippets Grid */}
      <div className="space-y-3">
        {cliCommands.map((c, idx) => (
          <div key={idx} className="p-5 rounded-2xl glass-card border border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-gray-300">{c.desc}</span>
              <button
                onClick={() => handleCopy(c.cmd)}
                className="px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-cyber-cyan text-xs font-mono flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy</span>
              </button>
            </div>

            <pre className="p-3 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-xs text-cyber-cyan overflow-x-auto">
              <code>$ {c.cmd}</code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
