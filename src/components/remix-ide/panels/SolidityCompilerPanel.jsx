import React, { useState } from 'react';
import { 
  Play, 
  RefreshCw, 
  Sliders, 
  Copy, 
  Check, 
  FileCode, 
  CheckCircle2, 
  AlertTriangle, 
  Code2, 
  Layers, 
  ExternalLink,
  Info
} from 'lucide-react';

export function SolidityCompilerPanel({
  compilerVersion,
  setCompilerVersion,
  evmVersion,
  setEvmVersion,
  optimization,
  setOptimization,
  optimizationRuns,
  setOptimizationRuns,
  viaIR,
  setViaIR,
  autoCompile,
  setAutoCompile,
  isCompiling,
  onCompile,
  activeFileName,
  compilationResult,
  onOpenDetailsModal,
  onCopyAbi,
  onCopyBytecode
}) {
  const [abiCopied, setAbiCopied] = useState(false);
  const [bytecodeCopied, setBytecodeCopied] = useState(false);
  const [selectedContractName, setSelectedContractName] = useState('StandardToken');

  const handleCopyAbiClick = () => {
    onCopyAbi();
    setAbiCopied(true);
    setTimeout(() => setAbiCopied(false), 2000);
  };

  const handleCopyBytecodeClick = () => {
    onCopyBytecode();
    setBytecodeCopied(true);
    setTimeout(() => setBytecodeCopied(false), 2000);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        SOLIDITY COMPILER
      </div>

      {/* Compiler Version */}
      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">COMPILER</label>
        <select
          value={compilerVersion}
          onChange={(e) => setCompilerVersion(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        >
          <option value="0.8.28+commit.7893614a" className="bg-[#090d16]">0.8.28 (Latest)</option>
          <option value="0.8.24+commit.e11b9ed9" className="bg-[#090d16]">0.8.24 (Recommended)</option>
          <option value="0.8.20+commit.a1b79de6" className="bg-[#090d16]">0.8.20 (Shanghai)</option>
          <option value="0.8.19+commit.7dd6665e" className="bg-[#090d16]">0.8.19 (Paris)</option>
          <option value="0.7.6+commit.7338295f" className="bg-[#090d16]">0.7.6</option>
          <option value="0.6.12+commit.27d51765" className="bg-[#090d16]">0.6.12</option>
          <option value="0.5.17+commit.d19bba13" className="bg-[#090d16]">0.5.17</option>
          <option value="0.4.26+commit.4563c3fc" className="bg-[#090d16]">0.4.26</option>
        </select>
      </div>

      {/* Language */}
      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">LANGUAGE</label>
        <select
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none font-mono"
        >
          <option value="Solidity" className="bg-[#090d16]">Solidity</option>
          <option value="Yul" className="bg-[#090d16]">Yul (Assembly)</option>
        </select>
      </div>

      {/* EVM Version */}
      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">EVM VERSION</label>
        <select
          value={evmVersion}
          onChange={(e) => setEvmVersion(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        >
          <option value="Cancun" className="bg-[#090d16]">Cancun (Default)</option>
          <option value="Shanghai" className="bg-[#090d16]">Shanghai</option>
          <option value="Paris" className="bg-[#090d16]">Paris</option>
          <option value="London" className="bg-[#090d16]">London</option>
          <option value="Berlin" className="bg-[#090d16]">Berlin</option>
        </select>
      </div>

      {/* Advanced Configurations */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
        <div className="text-[11px] font-bold text-gray-300">Advanced Configuration</div>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-400">Auto Compile</span>
          <input
            type="checkbox"
            checked={autoCompile}
            onChange={(e) => setAutoCompile(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-400">Enable Optimization</span>
          <input
            type="checkbox"
            checked={optimization}
            onChange={(e) => setOptimization(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        {optimization && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] text-gray-500">Runs</span>
            <input
              type="number"
              value={optimizationRuns}
              onChange={(e) => setOptimizationRuns(e.target.value)}
              className="w-20 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.1] font-mono text-white text-xs"
            />
          </div>
        )}

        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] text-gray-400">viaIR (IR-based Pipeline)</span>
          <input
            type="checkbox"
            checked={viaIR}
            onChange={(e) => setViaIR(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>
      </div>

      {/* Compile Button */}
      <button
        onClick={onCompile}
        disabled={isCompiling}
        className="w-full py-2.5 rounded-xl bg-cyber-purple/25 hover:bg-cyber-purple/35 border border-cyber-purple/50 text-purple-200 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-950/40 transition-all"
      >
        {isCompiling ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-300" />
            <span>Compiling {activeFileName}...</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 text-purple-300" />
            <span>Compile {activeFileName} (Ctrl + S)</span>
          </>
        )}
      </button>

      {/* Contract & Output Details */}
      {compilationResult && (
        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5 font-mono">
              <CheckCircle2 className="w-4 h-4" />
              <span>Compilation Succeeded</span>
            </span>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold block">CONTRACT</label>
            <select
              value={selectedContractName}
              onChange={(e) => setSelectedContractName(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-bold text-xs text-white outline-none"
            >
              <option value="StandardToken" className="bg-[#090d16]">StandardToken ({activeFileName})</option>
              <option value="ERC20" className="bg-[#090d16]">ERC20 (@openzeppelin)</option>
              <option value="Ownable" className="bg-[#090d16]">Ownable (@openzeppelin)</option>
            </select>
          </div>

          {/* Action Buttons: ABI, Bytecode, Details */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyAbiClick}
              className="py-1.5 px-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 font-mono text-[11px] flex items-center justify-center gap-1"
            >
              {abiCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-cyber-cyan" />}
              <span>{abiCopied ? 'Copied' : 'Copy ABI'}</span>
            </button>

            <button
              onClick={handleCopyBytecodeClick}
              className="py-1.5 px-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 font-mono text-[11px] flex items-center justify-center gap-1"
            >
              {bytecodeCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-purple-400" />}
              <span>{bytecodeCopied ? 'Copied' : 'Bytecode'}</span>
            </button>
          </div>

          <button
            onClick={onOpenDetailsModal}
            className="w-full py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-gray-300 text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Info className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>Compilation Details (Metadata & AST)</span>
          </button>
        </div>
      )}
    </div>
  );
}
