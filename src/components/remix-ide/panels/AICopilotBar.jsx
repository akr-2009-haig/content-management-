import React, { useState } from 'react';
import { Sparkles, Send, RefreshCw, Check, Code2, X } from 'lucide-react';

export function AICopilotBar({ onInsertAICode, isGeneratingAI }) {
  const [prompt, setPrompt] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onInsertAICode(prompt);
    setPrompt('');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="px-2.5 py-1 rounded-lg bg-cyber-purple/20 hover:bg-cyber-purple/30 border border-cyber-purple/40 text-purple-200 text-[11px] font-semibold flex items-center gap-1.5 transition-colors"
      >
        <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
        <span>Remix AI Copilot</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleGenerate} className="flex items-center gap-1.5 p-1 bg-[#090d16] rounded-xl border border-cyber-purple/40 shadow-xl max-w-lg w-full">
      <Sparkles className="w-3.5 h-3.5 text-cyber-cyan ms-1.5 flex-shrink-0 animate-pulse" />
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask AI: 'Add anti-whale check', 'Explain storage', 'Fix reentrancy'..."
        className="flex-1 bg-transparent border-none outline-none text-[11px] text-white placeholder-gray-500 font-sans"
        autoFocus
      />
      <button
        type="submit"
        disabled={isGeneratingAI || !prompt.trim()}
        className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-bold text-[10px] flex items-center gap-1 hover:opacity-90"
      >
        {isGeneratingAI ? <RefreshCw className="w-3 h-3 animate-spin text-black" /> : <Send className="w-3 h-3 text-black" />}
        <span>Generate</span>
      </button>
      <button
        type="button"
        onClick={() => setIsOpen(false)}
        className="p-1 text-gray-500 hover:text-white"
      >
        <X className="w-3 h-3" />
      </button>
    </form>
  );
}
