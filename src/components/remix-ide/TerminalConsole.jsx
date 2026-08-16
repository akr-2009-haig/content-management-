import React, { useState } from 'react';
import { 
  Terminal, 
  Trash2, 
  Search, 
  Bug, 
  ExternalLink, 
  ChevronUp, 
  ChevronDown, 
  Play, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';

export function TerminalConsole({ 
  logs, 
  onClearLogs, 
  onDebugTx, 
  onExecuteScript,
  isMinimized,
  onToggleMinimize 
}) {
  const [terminalTab, setTerminalTab] = useState('all'); // all, txs, scripts
  const [filterQuery, setFilterQuery] = useState('');
  const [commandInput, setCommandInput] = useState('');
  const [copiedHash, setCopiedHash] = useState(null);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    onExecuteScript(commandInput.trim());
    setCommandInput('');
  };

  const handleCopyTx = (txHash) => {
    navigator.clipboard.writeText(txHash);
    setCopiedHash(txHash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const filteredLogs = logs.filter(l => {
    const text = typeof l === 'string' ? l : (l.message || l.txHash || l.type);
    return text.toLowerCase().includes(filterQuery.toLowerCase());
  });

  return (
    <div className={`border-t border-white/[0.08] bg-[#05070c] flex flex-col transition-all duration-200 ${
      isMinimized ? 'h-9' : 'h-52'
    }`}>
      {/* Terminal Top Control Bar */}
      <div className="h-9 px-3 bg-[#080b12] border-b border-white/[0.06] flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-gray-300 font-mono text-[11px]">
            <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>REMIX TERMINAL</span>
          </div>

          <div className="flex items-center p-0.5 rounded-lg bg-white/[0.04] text-[10px] font-mono">
            <button
              onClick={() => setTerminalTab('all')}
              className={`px-2 py-0.5 rounded ${terminalTab === 'all' ? 'bg-cyber-cyan/20 text-cyber-cyan font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              All Logs
            </button>
            <button
              onClick={() => setTerminalTab('txs')}
              className={`px-2 py-0.5 rounded ${terminalTab === 'txs' ? 'bg-cyber-cyan/20 text-cyber-cyan font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              Transactions
            </button>
            <button
              onClick={() => setTerminalTab('scripts')}
              className={`px-2 py-0.5 rounded ${terminalTab === 'scripts' ? 'bg-cyber-cyan/20 text-cyber-cyan font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              Script Shell
            </button>
          </div>
        </div>

        {/* Right Tools: Filter, Clear, Minimize */}
        <div className="flex items-center gap-2">
          <div className="relative w-32 sm:w-44">
            <Search className="w-3 h-3 text-gray-500 absolute start-2 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter logs..."
              className="w-full ps-6 pe-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-[10px] text-white outline-none font-mono"
            />
          </div>

          <button
            onClick={onClearLogs}
            className="p-1 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white"
            title="Clear Console"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onToggleMinimize}
            className="p-1 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white"
            title={isMinimized ? 'Expand' : 'Collapse'}
          >
            {isMinimized ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Body Logs */}
      {!isMinimized && (
        <div className="flex-1 p-2.5 overflow-y-auto font-mono text-[11px] space-y-1.5 text-gray-300">
          {filteredLogs.map((log, index) => {
            if (typeof log === 'object' && log.isTx) {
              return (
                <div key={index} className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] space-y-1 text-[10.5px]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>[vm] {log.action || 'transaction to StandardToken.transfer'}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onDebugTx(log.txHash)}
                        className="px-2 py-0.5 rounded bg-cyber-purple/25 hover:bg-cyber-purple/40 border border-cyber-purple/40 text-purple-300 font-bold flex items-center gap-1 text-[10px]"
                      >
                        <Bug className="w-3 h-3" />
                        <span>Debug</span>
                      </button>

                      <button
                        onClick={() => handleCopyTx(log.txHash)}
                        className="text-gray-400 hover:text-white p-0.5"
                      >
                        {copiedHash === log.txHash ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-gray-400 text-[10px]">
                    <div>hash: <span className="text-gray-300">{log.txHash.substring(0, 10)}...</span></div>
                    <div>from: <span className="text-gray-300">{log.from.substring(0, 8)}...</span></div>
                    <div>to: <span className="text-gray-300">{log.to?.substring(0, 8) || 'Contract Creation'}</span></div>
                    <div>gas used: <span className="text-amber-400">{log.gasUsed || '54,210'}</span></div>
                  </div>
                </div>
              );
            }

            return (
              <div key={index} className="leading-relaxed py-0.5">
                <span className="text-gray-500">[{new Date().toLocaleTimeString()}]</span> {typeof log === 'string' ? log : log.message}
              </div>
            );
          })}
        </div>
      )}

      {/* Script Execution Command Line */}
      {!isMinimized && (
        <form onSubmit={handleCommandSubmit} className="h-8 px-3 bg-[#040609] border-t border-white/[0.06] flex items-center gap-2">
          <span className="text-cyber-cyan font-bold font-mono text-xs">&gt;</span>
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Execute JS / ethers.js script (e.g. web3.eth.getBalance, remix.help)..."
            className="flex-1 bg-transparent border-none outline-none font-mono text-[11px] text-gray-200 placeholder-gray-600"
          />
          <button type="submit" className="text-gray-400 hover:text-cyber-cyan text-xs">
            ↵
          </button>
        </form>
      )}
    </div>
  );
}
