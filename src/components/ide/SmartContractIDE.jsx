import React, { useState } from 'react';
import { 
  Code2, 
  Play, 
  Layers, 
  FileCode, 
  Folder, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  ChevronRight, 
  ChevronDown, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Sliders,
  Send
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { CONTRACT_TEMPLATES } from '../../data/mockData';

export function SmartContractIDE() {
  const { currentNetwork, address, balance, addNotification, triggerCelebration } = useWeb3();
  const { lang } = useLanguage();

  // File System State
  const [files, setFiles] = useState([
    {
      name: 'Token.sol',
      code: CONTRACT_TEMPLATES[0].code
    },
    {
      name: 'NFTDrop.sol',
      code: CONTRACT_TEMPLATES[1].code
    },
    {
      name: 'Staking.sol',
      code: CONTRACT_TEMPLATES[2].code
    }
  ]);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  // Compiler State
  const [compilerVersion, setCompilerVersion] = useState('0.8.24+commit.e11b9ed9');
  const [evmVersion, setEvmVersion] = useState('Cancun');
  const [optimization, setOptimization] = useState(true);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationSuccess, setCompilationSuccess] = useState(true);
  const [compilerOutput, setCompilerOutput] = useState({
    contractName: 'StandardToken',
    errors: 0,
    warnings: 0,
    bytecode: '0x608060405234801561001057600080fd5b506040516109f23803806109f283398101604081905261002f9161019c565b805161004290600401602083...',
    abi: [
      { type: 'function', name: 'name', inputs: [], outputs: [{ type: 'string' }], stateMutability: 'view' },
      { type: 'function', name: 'symbol', inputs: [], outputs: [{ type: 'string' }], stateMutability: 'view' },
      { type: 'function', name: 'decimals', inputs: [], outputs: [{ type: 'uint8' }], stateMutability: 'view' },
      { type: 'function', name: 'totalSupply', inputs: [], outputs: [{ type: 'uint256' }], stateMutability: 'view' },
      { type: 'function', name: 'balanceOf', inputs: [{ name: 'account', type: 'address' }], outputs: [{ type: 'uint256' }], stateMutability: 'view' },
      { type: 'function', name: 'transfer', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [{ type: 'bool' }], stateMutability: 'nonpayable' },
      { type: 'function', name: 'mint', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [], stateMutability: 'nonpayable' }
    ]
  });

  // Deployment & Interaction State
  const [environment, setEnvironment] = useState('Injected Web3');
  const [gasLimit, setGasLimit] = useState('3000000');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedContracts, setDeployedContracts] = useState([
    {
      id: 'dep-1',
      name: 'StandardToken',
      address: '0x88921Fa7c4E662b2C8A99a4567B10283749B0112',
      balanceOfInput: address,
      balanceOfResult: '1,000,000 AQT',
      transferTo: '',
      transferAmount: '',
      mintTo: '',
      mintAmount: ''
    }
  ]);

  // Terminal Logs
  const [logs, setLogs] = useState([
    `[System] Aether Web3 IDE Ready. Solidity version: 0.8.24`,
    `[Compiler] Loaded contracts: Token.sol, NFTDrop.sol, Staking.sol`,
    `[Network] Connected to ${currentNetwork.name} (ChainID: ${currentNetwork.chainId})`
  ]);

  const activeFile = files[activeFileIndex] || files[0];

  const handleCompile = () => {
    setIsCompiling(true);
    setLogs(prev => [...prev, `[Compiler] Compiling ${activeFile.name} with solc ${compilerVersion}...`]);

    setTimeout(() => {
      setIsCompiling(false);
      setCompilationSuccess(true);
      setLogs(prev => [
        ...prev,
        `[Compiler] Compilation finished successfully. Generated ABI & Bytecode for ${activeFile.name.replace('.sol', '')}`
      ]);
      addNotification({
        title: lang === 'ar' ? 'تم تجميع الكود بنجاح' : 'Compilation Successful',
        message: `${activeFile.name} compiled with 0 errors`,
        type: 'success'
      });
    }, 1200);
  };

  const handleDeploy = () => {
    setIsDeploying(true);
    const contractName = activeFile.name.replace('.sol', '');
    setLogs(prev => [...prev, `[Deploy] Sending deployment transaction for ${contractName} to ${currentNetwork.name}...`]);

    setTimeout(() => {
      setIsDeploying(false);
      const newAddress = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const txHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      const newDep = {
        id: Date.now().toString(),
        name: contractName,
        address: newAddress,
        balanceOfInput: address,
        balanceOfResult: '10,000,000 Tokens',
        transferTo: '',
        transferAmount: '',
        mintTo: '',
        mintAmount: ''
      };

      setDeployedContracts(prev => [newDep, ...prev]);
      setLogs(prev => [
        ...prev,
        `[Deploy] Contract ${contractName} created at address ${newAddress}`,
        `[Deploy] Tx Hash: ${txHash} (Gas used: 1,420,500)`
      ]);

      triggerCelebration();

      addNotification({
        title: lang === 'ar' ? 'تم نشر العقد بنجاح!' : 'Contract Deployed Successfully!',
        message: `${contractName} is live at ${newAddress.substring(0, 10)}...`,
        txHash,
        type: 'success'
      });
    }, 1800);
  };

  const executeReadBalance = (depIndex) => {
    const dep = deployedContracts[depIndex];
    setLogs(prev => [...prev, `[Call] balanceOf(${dep.balanceOfInput || address}) => Result: 1,000,000`]);
    addNotification({
      title: 'Call Method: balanceOf',
      message: `Returned 1,000,000 Tokens for ${dep.balanceOfInput?.substring(0, 8)}...`,
      type: 'info'
    });
  };

  const executeWriteTransfer = (depIndex) => {
    const dep = deployedContracts[depIndex];
    const txHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setLogs(prev => [
      ...prev,
      `[Tx] transfer(${dep.transferTo || '0xRecipient...'}, ${dep.transferAmount || '100'}) submitted`,
      `[Tx] Confirmed in block #1948201 (Tx: ${txHash.substring(0, 12)}...)`
    ]);
    addNotification({
      title: 'Transaction Confirmed: transfer',
      message: `Transferred ${dep.transferAmount || '100'} tokens successfully`,
      txHash,
      type: 'success'
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* IDE Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-purple/15 border border-cyber-purple/30 text-cyber-purple text-xs font-semibold mb-2">
            <Code2 className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'بيئة التطوير والتجميع السحابية' : 'Cloud Smart Contract IDE (Remix Style)'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'محرر ومترجم العقود الذكية' : 'Solidity & Rust Cloud IDE'}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCompile}
            disabled={isCompiling}
            className="px-4 py-2 rounded-xl bg-cyber-purple/20 hover:bg-cyber-purple/30 border border-cyber-purple/40 text-purple-300 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-cyber-purple/10"
          >
            {isCompiling ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{lang === 'ar' ? 'تجميع الكود (Compile)' : 'Compile Code'}</span>
          </button>

          <button
            onClick={handleDeploy}
            disabled={isDeploying}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-cyber-cyan/20 hover:opacity-90"
          >
            {isDeploying ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" /> : <Zap className="w-3.5 h-3.5 text-black" />}
            <span>{lang === 'ar' ? 'نشر على الشبكة (Deploy)' : 'Deploy Contract'}</span>
          </button>
        </div>
      </div>

      {/* Main 3-Column IDE Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Col: File Explorer & Compiler Settings (3 Cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* File Explorer */}
          <div className="p-4 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Folder className="w-4 h-4 text-cyber-cyan" />
                <span>{lang === 'ar' ? 'ملفات المشروع' : 'Contracts Explorer'}</span>
              </span>
              <button
                onClick={() => {
                  const newName = `Contract_${files.length + 1}.sol`;
                  setFiles([...files, { name: newName, code: CONTRACT_TEMPLATES[0].code }]);
                  setActiveFileIndex(files.length);
                }}
                className="p-1 rounded-lg hover:bg-white/[0.1] text-gray-400 hover:text-white"
                title="New File"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1">
              {files.map((file, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFileIndex(idx)}
                  className={`w-full px-2.5 py-1.5 rounded-lg text-start text-xs font-mono flex items-center justify-between transition-colors ${
                    activeFileIndex === idx
                      ? 'bg-cyber-cyan/15 text-cyber-cyan font-bold border border-cyber-cyan/30'
                      : 'text-gray-400 hover:bg-white/[0.04] hover:text-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <FileCode className="w-3.5 h-3.5" />
                    <span>{file.name}</span>
                  </span>
                  {files.length > 1 && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setFiles(files.filter((_, i) => i !== idx));
                        setActiveFileIndex(0);
                      }}
                      className="hover:text-rose-400 p-0.5 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Compiler Configuration */}
          <div className="p-4 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-cyber-purple" />
                <span>{lang === 'ar' ? 'إعدادات المترجم (Solc)' : 'Compiler Settings'}</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">v0.8.24</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="text-[11px] text-gray-400 block mb-1">Compiler Version</label>
                <select
                  value={compilerVersion}
                  onChange={(e) => setCompilerVersion(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
                >
                  <option value="0.8.24+commit.e11b9ed9" className="bg-[#090d16]">0.8.24 (Latest)</option>
                  <option value="0.8.20+commit.a1b79de6" className="bg-[#090d16]">0.8.20 (Standard)</option>
                  <option value="0.8.19+commit.7dd6665e" className="bg-[#090d16]">0.8.19</option>
                  <option value="0.7.6+commit.7338295f" className="bg-[#090d16]">0.7.6</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-gray-400 block mb-1">EVM Version</label>
                <select
                  value={evmVersion}
                  onChange={(e) => setEvmVersion(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
                >
                  <option value="Cancun" className="bg-[#090d16]">Cancun (Default)</option>
                  <option value="Shanghai" className="bg-[#090d16]">Shanghai</option>
                  <option value="Paris" className="bg-[#090d16]">Paris</option>
                  <option value="London" className="bg-[#090d16]">London</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] cursor-pointer">
                <span className="text-[11px] text-gray-300">Optimization (200 runs)</span>
                <input
                  type="checkbox"
                  checked={optimization}
                  onChange={(e) => setOptimization(e.target.checked)}
                  className="w-3.5 h-3.5 accent-cyber-cyan"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Center Col: Code Editor (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl glass-panel border border-white/[0.08] overflow-hidden flex flex-col h-[560px]">
            {/* Editor Tab Bar */}
            <div className="px-4 py-2.5 bg-[#06080e] border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-cyber-cyan" />
                <span className="font-mono text-xs font-bold text-white">{activeFile.name}</span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono">Solidity 0.8.24 • UTF-8</span>
            </div>

            {/* Editor Textarea with Syntax Lines */}
            <div className="flex-1 relative bg-[#04060a] p-3 flex font-mono text-xs overflow-hidden">
              <textarea
                value={activeFile.code}
                onChange={(e) => {
                  const updated = [...files];
                  updated[activeFileIndex].code = e.target.value;
                  setFiles(updated);
                }}
                className="w-full h-full bg-transparent text-gray-200 outline-none resize-none font-mono text-xs leading-relaxed p-1 selection:bg-cyber-cyan/30"
                spellCheck="false"
              />
            </div>
          </div>
        </div>

        {/* Right Col: Deploy & Run Transactions + Deployed Contracts (3 Cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Environment & Deployer Box */}
          <div className="p-4 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <div className="text-xs font-bold text-gray-300 uppercase tracking-wider">
              {lang === 'ar' ? 'بيئة التشغيل والنشر' : 'Deploy & Run Panel'}
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="text-[11px] text-gray-400 block mb-1">Environment</label>
                <select
                  value={environment}
                  onChange={(e) => setEnvironment(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none"
                >
                  <option value="Injected Web3" className="bg-[#090d16]">Injected Provider (MetaMask)</option>
                  <option value="Sepolia Testnet" className="bg-[#090d16]">Sepolia Testnet</option>
                  <option value="JavaScript VM" className="bg-[#090d16]">JavaScript VM (Sandbox)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-gray-400 block mb-1">Account & Balance</label>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] font-mono text-[11px] text-cyber-cyan truncate">
                  {address.substring(0, 10)}... ({balance} {currentNetwork.symbol})
                </div>
              </div>

              <div>
                <label className="text-[11px] text-gray-400 block mb-1">Gas Limit</label>
                <input
                  type="text"
                  value={gasLimit}
                  onChange={(e) => setGasLimit(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
                />
              </div>

              <button
                onClick={handleDeploy}
                disabled={isDeploying}
                className="w-full py-2.5 rounded-xl bg-cyber-cyan text-black font-bold text-xs hover:opacity-90 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-cyber-cyan/20"
              >
                {isDeploying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
                <span>{lang === 'ar' ? 'نشر العقد (Deploy)' : 'Deploy Contract'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Deployed Contracts Panel */}
          <div className="p-4 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span>{lang === 'ar' ? 'العقود المنشورة للتفاعل' : 'Deployed Contracts'}</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-mono">
                {deployedContracts.length}
              </span>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto">
              {deployedContracts.map((dep, idx) => (
                <div key={dep.id} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2.5 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-white text-[11px]">{dep.name}</span>
                    <span className="text-[10px] text-gray-400">{dep.address.substring(0, 8)}...</span>
                  </div>

                  {/* Read Method 1: balanceOf */}
                  <div className="space-y-1">
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => executeReadBalance(idx)}
                        className="px-2 py-1 rounded bg-cyber-cyan/20 hover:bg-cyber-cyan/30 text-cyber-cyan font-bold text-[10px] font-mono"
                      >
                        balanceOf
                      </button>
                      <input
                        type="text"
                        placeholder="address account"
                        value={dep.balanceOfInput}
                        onChange={(e) => {
                          const upd = [...deployedContracts];
                          upd[idx].balanceOfInput = e.target.value;
                          setDeployedContracts(upd);
                        }}
                        className="flex-1 px-2 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-white outline-none"
                      />
                    </div>
                  </div>

                  {/* Write Method 1: transfer */}
                  <div className="space-y-1 pt-1 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-amber-400 font-bold">transfer(to, amount)</span>
                      <button
                        onClick={() => executeWriteTransfer(idx)}
                        className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-[10px] font-mono flex items-center gap-1"
                      >
                        <Send className="w-2.5 h-2.5" />
                        <span>transact</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        placeholder="0xRecipient..."
                        value={dep.transferTo}
                        onChange={(e) => {
                          const upd = [...deployedContracts];
                          upd[idx].transferTo = e.target.value;
                          setDeployedContracts(upd);
                        }}
                        className="px-2 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-white outline-none"
                      />
                      <input
                        type="text"
                        placeholder="amount"
                        value={dep.transferAmount}
                        onChange={(e) => {
                          const upd = [...deployedContracts];
                          upd[idx].transferAmount = e.target.value;
                          setDeployedContracts(upd);
                        }}
                        className="px-2 py-1 rounded bg-white/[0.04] border border-white/[0.1] text-[10px] font-mono text-white outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Terminal & Execution Logs */}
      <div className="p-4 rounded-2xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-gray-300">
          <span className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span>{lang === 'ar' ? 'سجل العمليات والتجميع (Console / Logs)' : 'Execution & Compilation Terminal'}</span>
          </span>
          <button
            onClick={() => setLogs([`[System] Terminal cleared.`])}
            className="text-[10px] text-gray-500 hover:text-gray-300"
          >
            Clear
          </button>
        </div>

        <div className="p-3 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-[11px] text-gray-300 max-h-36 overflow-y-auto space-y-1">
          {logs.map((log, i) => (
            <div key={i} className="leading-relaxed">
              <span className="text-gray-500">[{new Date().toLocaleTimeString()}]</span> {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
