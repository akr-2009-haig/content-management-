import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  RefreshCw, 
  Code2 
} from 'lucide-react';

export function DocGenPanel({ activeFileName, activeContractCode }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const docMetadata = {
    title: 'Standard Enterprise Token (ERC20)',
    author: 'Aether Web3 Development Core Team',
    notice: 'Production-ready fungible token implementation with minting, burning, and pausable mechanisms.',
    dev: 'Complies with EIP-20 and OpenZeppelin v5.0 security guidelines.',
    functions: [
      {
        name: 'transfer(address to, uint256 amount)',
        notice: 'Transfers amount tokens from the caller account to recipient.',
        params: [
          { name: 'to', desc: 'Recipient wallet address.' },
          { name: 'amount', desc: 'Number of token units to transfer.' }
        ],
        returns: 'bool: Returns true if operation succeeded.'
      },
      {
        name: 'mint(address to, uint256 amount)',
        notice: 'Mints new tokens and adds them to total circulating supply.',
        params: [
          { name: 'to', desc: 'Beneficiary wallet address.' },
          { name: 'amount', desc: 'Number of tokens to mint.' }
        ],
        returns: 'void'
      },
      {
        name: 'pause()',
        notice: 'Freezes all transfers during emergency security situations.',
        params: [],
        returns: 'void'
      }
    ],
    events: [
      { name: 'Transfer(address indexed from, address indexed to, uint256 value)', desc: 'Emitted when tokens are transferred.' },
      { name: 'Approval(address indexed owner, address indexed spender, uint256 value)', desc: 'Emitted when allowance is granted.' }
    ]
  };

  const handleCopyMarkdown = () => {
    const md = `# ${docMetadata.title}\n\n**Author:** ${docMetadata.author}\n\n## Overview\n${docMetadata.notice}\n\n*${docMetadata.dev}*\n\n## Functions\n\n${docMetadata.functions.map(f => `### \`${f.name}\`\n${f.notice}\n\n**Parameters:**\n${f.params.map(p => `- \`${p.name}\`: ${p.desc}`).join('\n')}\n\n**Returns:** ${f.returns}\n`).join('\n')}`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
        <span>NATSPEC DOC-GEN & VIEWER</span>
        <span className="text-[10px] text-cyber-cyan font-mono">apps/doc-gen</span>
      </div>

      {/* Target File & Generate Action */}
      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-gray-400">Target Contract:</span>
          <span className="text-white font-bold">{activeFileName}</span>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={handleCopyMarkdown}
            className="flex-1 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-cyber-cyan font-bold text-xs flex items-center justify-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Markdown' : 'Copy Markdown'}</span>
          </button>
        </div>
      </div>

      {/* Generated Documentation Preview */}
      <div className="space-y-3 font-sans max-h-[500px] overflow-y-auto pr-0.5">
        <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-3">
          <div>
            <h3 className="font-bold text-sm text-white">{docMetadata.title}</h3>
            <span className="text-[10px] text-gray-400 font-mono">Author: {docMetadata.author}</span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed bg-black/40 p-2.5 rounded-xl border border-white/[0.04]">
            {docMetadata.notice}
          </p>

          {/* Functions Spec */}
          <div className="space-y-2.5 pt-2">
            <span className="text-[11px] font-bold text-cyber-cyan uppercase font-mono block">Documented Functions</span>

            {docMetadata.functions.map((fn, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1.5 font-mono text-xs">
                <div className="font-bold text-white text-[11px] text-purple-300">{fn.name}</div>
                <p className="text-gray-400 text-[11px] font-sans">{fn.notice}</p>

                {fn.params.length > 0 && (
                  <div className="text-[10px] space-y-0.5 pt-1 text-gray-400">
                    <span className="text-gray-500 font-bold block">Params:</span>
                    {fn.params.map((p, i) => (
                      <div key={i}>• <span className="text-cyber-cyan">{p.name}</span>: {p.desc}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Events Spec */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
            <span className="text-[11px] font-bold text-amber-400 uppercase font-mono block">Events</span>
            {docMetadata.events.map((ev, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-white/[0.02] font-mono text-[10px] space-y-0.5">
                <div className="font-bold text-white">{ev.name}</div>
                <div className="text-gray-400 font-sans">{ev.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
