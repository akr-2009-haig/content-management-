import React, { useState } from 'react';
import { 
  Folder, 
  Code2, 
  Zap, 
  Bug, 
  ShieldCheck, 
  Terminal, 
  Layers, 
  Sliders, 
  Play, 
  Copy, 
  Check, 
  Plus, 
  X, 
  ExternalLink, 
  Sparkles, 
  RefreshCw, 
  FileCode, 
  HardDrive,
  Info,
  GitBranch,
  Binary,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { CONTRACT_TEMPLATES } from '../../data/mockData';

// Panels
import { FileExplorerPanel } from './panels/FileExplorerPanel';
import { SolidityCompilerPanel } from './panels/SolidityCompilerPanel';
import { DeployRunPanel } from './panels/DeployRunPanel';
import { DebuggerPanel } from './panels/DebuggerPanel';
import { StaticAnalysisPanel } from './panels/StaticAnalysisPanel';
import { SolidityTestsPanel } from './panels/SolidityTestsPanel';
import { PluginManagerPanel } from './panels/PluginManagerPanel';
import { SettingsPanel } from './panels/SettingsPanel';
import { GitIntegrationPanel } from './panels/GitIntegrationPanel';
import { CircomZKPanel } from './panels/CircomZKPanel';
import { EtherscanVerificationPanel } from './panels/EtherscanVerificationPanel';
import { SolhintLinterPanel } from './panels/SolhintLinterPanel';
import { DocGenPanel } from './panels/DocGenPanel';
import { LearnEthPanel } from './panels/LearnEthPanel';
import { VyperCompilerPanel } from './panels/VyperCompilerPanel';
import { ContractFlattenerModal } from './panels/ContractFlattenerModal';
import { AICopilotBar } from './panels/AICopilotBar';
import { TerminalConsole } from './TerminalConsole';

export function RemixCompleteIDE() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  // Active Side Tab in Remix Icon Bar
  const [activeSideTab, setActiveSideTab] = useState('files'); // files, compiler, vyper, deploy, debug, analysis, solhint, docgen, tests, learneth, git, circom, etherscan, plugins, settings
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);

  // Workspaces & Files State
  const [workspaces, setWorkspaces] = useState(['default_workspace', 'openzeppelin_contracts', 'localhost']);
  const [currentWorkspace, setCurrentWorkspace] = useState('default_workspace');
  const [isRemixdConnected, setIsRemixdConnected] = useState(false);

  const [files, setFiles] = useState([
    { name: 'Token.sol', code: CONTRACT_TEMPLATES[0].code, isModified: false },
    { name: 'NFTDrop.sol', code: CONTRACT_TEMPLATES[1].code, isModified: false },
    { name: 'Staking.sol', code: CONTRACT_TEMPLATES[2].code, isModified: false },
    { name: 'multiplier2.circom', code: `pragma circom 2.0.0;\n\ntemplate Multiplier2() {\n    signal input a;\n    signal input b;\n    signal output c;\n\n    c <== a * b;\n}\n\ncomponent main = Multiplier2();`, isModified: false },
    { name: 'deploy.js', code: `// Deploy script using Ethers.js\nasync function main() {\n  const Token = await ethers.getContractFactory("StandardToken");\n  const token = await Token.deploy("Aether Token", "AET", 18, 1000000);\n  console.log("Deployed to:", token.address);\n}\nmain();`, isModified: false }
  ]);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  // Compiler State
  const [compilerVersion, setCompilerVersion] = useState('0.8.24+commit.e11b9ed9');
  const [evmVersion, setEvmVersion] = useState('Cancun');
  const [optimization, setOptimization] = useState(true);
  const [optimizationRuns, setOptimizationRuns] = useState('200');
  const [viaIR, setViaIR] = useState(false);
  const [autoCompile, setAutoCompile] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationResult, setCompilationResult] = useState({
    success: true,
    contractName: 'StandardToken',
    abi: [
      { type: 'function', name: 'name', inputs: [], outputs: [{ type: 'string' }], stateMutability: 'view' },
      { type: 'function', name: 'symbol', inputs: [], outputs: [{ type: 'string' }], stateMutability: 'view' },
      { type: 'function', name: 'decimals', inputs: [], outputs: [{ type: 'uint8' }], stateMutability: 'view' },
      { type: 'function', name: 'totalSupply', inputs: [], outputs: [{ type: 'uint256' }], stateMutability: 'view' },
      { type: 'function', name: 'balanceOf', inputs: [{ name: 'account', type: 'address' }], outputs: [{ type: 'uint256' }], stateMutability: 'view' },
      { type: 'function', name: 'transfer', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [{ type: 'bool' }], stateMutability: 'nonpayable' },
      { type: 'function', name: 'mint', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [], stateMutability: 'nonpayable' }
    ],
    bytecode: '0x608060405234801561001057600080fd5b506040516109f23803806109f283398101604081905261002f9161019c565b805161004290600401602083...'
  });

  // Deploy & Run State
  const [environment, setEnvironment] = useState('Remix VM (Cancun)');
  const [accounts, setAccounts] = useState([
    { address: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4', balance: '100.00' },
    { address: '0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2', balance: '100.00' },
    { address: '0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db', balance: '100.00' },
    { address: '0x78731D3Ca6b7E34aC0F824c42a7cC18A495cabaB', balance: '100.00' }
  ]);
  const [selectedAccountIndex, setSelectedAccountIndex] = useState(0);
  const [gasLimit, setGasLimit] = useState('3000000');
  const [valueAmount, setValueAmount] = useState('0');
  const [valueUnit, setValueUnit] = useState('Wei');
  const [contractToDeploy, setContractToDeploy] = useState('StandardToken');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedInstances, setDeployedInstances] = useState([
    {
      id: 'inst-1',
      name: 'StandardToken',
      address: '0x88921Fa7c4E662b2C8A99a4567B10283749B0112',
      nameValue: 'Aether Quantum Token',
      balanceOfInput: address
    }
  ]);

  // Debugger State
  const [txHashToDebug, setTxHashToDebug] = useState('');
  const [isDebugging, setIsDebugging] = useState(false);

  // Analysis, Tests, & Verification State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [isVerifyingEtherscan, setIsVerifyingEtherscan] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  // Modals
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isFlattenerOpen, setIsFlattenerOpen] = useState(false);

  // Terminal Logs State
  const [terminalLogs, setTerminalLogs] = useState([
    `[System] Welcome to Aether Remix IDE Suite v0.42.0 (All 15 Official Plugins Enabled)`,
    `[remix-solidity] Loaded Solc wasm v0.8.24+commit.e11b9ed9 in WebWorker`,
    {
      isTx: true,
      action: 'create StandardToken',
      txHash: '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a099a8b7c6d5e4f3a2b1c0d9e8',
      from: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
      to: '0x88921Fa7c4E662b2C8A99a4567B10283749B0112',
      gasUsed: '1,248,590'
    }
  ]);
  const [isTerminalMinimized, setIsTerminalMinimized] = useState(false);

  const activeFile = files[activeFileIndex] || files[0];

  // Handlers
  const handleCompile = () => {
    setIsCompiling(true);
    setTerminalLogs(prev => [...prev, `[Compiler] Compiling ${activeFile.name} with solc ${compilerVersion}...`]);

    setTimeout(() => {
      setIsCompiling(false);
      setCompilationResult({
        success: true,
        contractName: activeFile.name.replace('.sol', ''),
        abi: compilationResult.abi,
        bytecode: compilationResult.bytecode
      });
      setTerminalLogs(prev => [
        ...prev,
        `[Compiler] Finished compiling ${activeFile.name}. Generated ABI & Bytecode successfully.`
      ]);
      addNotification({
        title: 'Remix Solc: Compilation Finished',
        message: `${activeFile.name} compiled with 0 errors.`,
        type: 'success'
      });
    }, 1100);
  };

  const handleDeployContract = (args) => {
    setIsDeploying(true);
    const instName = contractToDeploy;
    const account = accounts[selectedAccountIndex];
    
    setTimeout(() => {
      setIsDeploying(false);
      const newAddress = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const newTxHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      const newInst = {
        id: `inst-${Date.now()}`,
        name: instName,
        address: newAddress,
        nameValue: args.name || 'Custom Token',
        balanceOfInput: account.address
      };

      setDeployedInstances(prev => [newInst, ...prev]);

      const logObj = {
        isTx: true,
        action: `create ${instName}`,
        txHash: newTxHash,
        from: account.address,
        to: newAddress,
        gasUsed: '1,420,119'
      };

      setTerminalLogs(prev => [...prev, logObj]);
      triggerCelebration();

      addNotification({
        title: 'Contract Deployed (Remix VM)',
        message: `${instName} is live at ${newAddress.substring(0, 10)}...`,
        txHash: newTxHash,
        type: 'success'
      });
    }, 1400);
  };

  const handleExecuteWriteMethod = (instId, method, params) => {
    const newTxHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const account = accounts[selectedAccountIndex];

    const logObj = {
      isTx: true,
      action: `${contractToDeploy}.${method}`,
      txHash: newTxHash,
      from: account.address,
      to: deployedInstances.find(i => i.id === instId)?.address || '0x...',
      gasUsed: '48,240'
    };

    setTerminalLogs(prev => [...prev, logObj]);
    addNotification({
      title: `Transaction Executed: ${method}()`,
      message: `Confirmed in block #1948201`,
      txHash: newTxHash,
      type: 'success'
    });
  };

  const handleStartDebugging = (txHash) => {
    setTxHashToDebug(txHash);
    setActiveSideTab('debug');
    setIsSidePanelOpen(true);
    setTerminalLogs(prev => [...prev, `[Debugger] Loading VM execution trace for tx: ${txHash}...`]);
    addNotification({
      title: 'Debugger Initialized',
      message: `Tracing transaction ${txHash.substring(0, 10)}...`,
      type: 'info'
    });
  };

  const handleConnectRemixd = () => {
    setIsRemixdConnected(prev => !prev);
    addNotification({
      title: !isRemixdConnected ? 'remixd Connected' : 'remixd Disconnected',
      message: !isRemixdConnected ? 'Synced localhost workspace on port 65520.' : 'Closed local connection.',
      type: !isRemixdConnected ? 'success' : 'info'
    });
  };

  const handleInsertAICode = (promptText) => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      setIsGeneratingAI(false);
      triggerCelebration();
      const aiAddedCode = `\n    // [AI Generated Code for: ${promptText}]\n    function executeAIOptimizedAction(address target, uint256 amount) external onlyOwner {\n        require(target != address(0), "Invalid target address");\n        require(amount > 0, "Amount must be greater than zero");\n        _mint(target, amount);\n    }\n`;
      const upd = [...files];
      upd[activeFileIndex].code += aiAddedCode;
      setFiles(upd);
      addNotification({
        title: 'Remix AI Copilot Applied',
        message: 'Generated and inserted Solidity snippet into contract.',
        type: 'success'
      });
    }, 1200);
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Remix Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl glass-panel border border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 flex items-center justify-center text-purple-300">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-white font-mono">REMIX WEB3 IDE</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                v0.42.0 Enterprise
              </span>
            </div>
            <p className="text-[11px] text-gray-400">
              {lang === 'ar' ? 'بيئة التطوير والتصحيح والتجميع السحابية المتوافقة بنسبة 100% مع Remix Project' : 'The complete in-browser Ethereum & EVM development environment'}
            </p>
          </div>
        </div>

        {/* Quick Tools Header */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setIsFlattenerOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-gray-300 font-semibold flex items-center gap-1.5"
            title="Flatten Contract for Etherscan"
          >
            <Layers className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="hidden sm:inline">Flatten Contract</span>
          </button>

          <button
            onClick={handleCompile}
            disabled={isCompiling}
            className="px-3.5 py-1.5 rounded-xl bg-cyber-purple/25 hover:bg-cyber-purple/35 border border-cyber-purple/40 text-purple-200 font-bold flex items-center gap-1.5"
          >
            {isCompiling ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>Compile (Ctrl + S)</span>
          </button>
        </div>
      </div>

      {/* Main IDE Container (Icon Bar + Side Panel + Editor + Terminal) */}
      <div className="rounded-3xl glass-panel border border-white/[0.08] overflow-hidden flex flex-col h-[760px] shadow-2xl">
        {/* Top Split: Left Icon Bar + Side Panel + Code Editor */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Vertical Icon Bar (Remix Side Bar) */}
          <div className="w-12 bg-[#040609] border-e border-white/[0.08] p-1.5 flex flex-col justify-between items-center z-10 flex-shrink-0">
            <div className="space-y-1.5">
              {[
                { id: 'files', icon: Folder, label: 'File Explorer' },
                { id: 'compiler', icon: Code2, label: 'Solidity Compiler' },
                { id: 'vyper', icon: FileCode, label: 'Vyper Compiler' },
                { id: 'deploy', icon: Zap, label: 'Deploy & Run' },
                { id: 'debug', icon: Bug, label: 'Debugger' },
                { id: 'analysis', icon: ShieldCheck, label: 'Static Analysis' },
                { id: 'solhint', icon: CheckCircle2, label: 'Solhint Linter' },
                { id: 'docgen', icon: BookOpen, label: 'NatSpec Doc-Gen' },
                { id: 'tests', icon: Terminal, label: 'Solidity Tests' },
                { id: 'learneth', icon: GraduationCap, label: 'LearnEth Tutorials' },
                { id: 'git', icon: GitBranch, label: 'Git Version Control' },
                { id: 'circom', icon: Binary, label: 'Circom ZK Compiler' },
                { id: 'etherscan', icon: ShieldCheck, label: 'Etherscan Verifier' },
                { id: 'plugins', icon: Layers, label: 'Plugin Manager' }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeSideTab === tab.id && isSidePanelOpen;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (activeSideTab === tab.id) {
                        setIsSidePanelOpen(prev => !prev);
                      } else {
                        setActiveSideTab(tab.id);
                        setIsSidePanelOpen(true);
                      }
                    }}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors relative group ${
                      isActive
                        ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 shadow-lg shadow-cyber-cyan/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                    title={tab.label}
                  >
                    <Icon className="w-4 h-4" />
                    {/* Tooltip */}
                    <span className="absolute start-12 px-2 py-1 rounded bg-[#090d16] border border-white/[0.1] text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-2xl">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Settings Icon */}
            <button
              onClick={() => {
                setActiveSideTab('settings');
                setIsSidePanelOpen(true);
              }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.05] ${
                activeSideTab === 'settings' && isSidePanelOpen ? 'bg-cyber-cyan/20 text-cyber-cyan' : ''
              }`}
              title="Settings"
            >
              <Sliders className="w-4 h-4" />
            </button>
          </div>

          {/* Active Side Panel Drawer (Collapsible) */}
          {isSidePanelOpen && (
            <div className="w-72 sm:w-80 bg-[#070a10] border-e border-white/[0.08] flex-shrink-0 overflow-y-auto flex flex-col justify-between">
              {activeSideTab === 'files' && (
                <FileExplorerPanel
                  workspaces={workspaces}
                  currentWorkspace={currentWorkspace}
                  setCurrentWorkspace={setCurrentWorkspace}
                  files={files}
                  activeFileIndex={activeFileIndex}
                  setActiveFileIndex={setActiveFileIndex}
                  onAddFile={(name) => {
                    setFiles([...files, { name, code: CONTRACT_TEMPLATES[0].code, isModified: false }]);
                    setActiveFileIndex(files.length);
                  }}
                  onDeleteFile={(idx) => {
                    setFiles(files.filter((_, i) => i !== idx));
                    setActiveFileIndex(0);
                  }}
                  onAddWorkspace={(ws) => {
                    setWorkspaces([...workspaces, ws]);
                    setCurrentWorkspace(ws);
                  }}
                  onConnectRemixd={handleConnectRemixd}
                  isRemixdConnected={isRemixdConnected}
                />
              )}

              {activeSideTab === 'compiler' && (
                <SolidityCompilerPanel
                  compilerVersion={compilerVersion}
                  setCompilerVersion={setCompilerVersion}
                  evmVersion={evmVersion}
                  setEvmVersion={setEvmVersion}
                  optimization={optimization}
                  setOptimization={setOptimization}
                  optimizationRuns={optimizationRuns}
                  setOptimizationRuns={setOptimizationRuns}
                  viaIR={viaIR}
                  setViaIR={setViaIR}
                  autoCompile={autoCompile}
                  setAutoCompile={setAutoCompile}
                  isCompiling={isCompiling}
                  onCompile={handleCompile}
                  activeFileName={activeFile.name}
                  compilationResult={compilationResult}
                  onOpenDetailsModal={() => setIsDetailsModalOpen(true)}
                  onCopyAbi={() => {
                    navigator.clipboard.writeText(JSON.stringify(compilationResult.abi, null, 2));
                    addNotification({ title: 'ABI Copied', message: 'Contract ABI copied to clipboard.', type: 'info' });
                  }}
                  onCopyBytecode={() => {
                    navigator.clipboard.writeText(compilationResult.bytecode);
                    addNotification({ title: 'Bytecode Copied', message: 'Contract Bytecode copied to clipboard.', type: 'info' });
                  }}
                />
              )}

              {activeSideTab === 'vyper' && (
                <VyperCompilerPanel
                  onCompileVyper={() => {
                    addNotification({ title: 'Vyper Compiled', message: 'Vyper bytecode compiled successfully.', type: 'success' });
                  }}
                />
              )}

              {activeSideTab === 'deploy' && (
                <DeployRunPanel
                  environment={environment}
                  setEnvironment={setEnvironment}
                  accounts={accounts}
                  selectedAccountIndex={selectedAccountIndex}
                  setSelectedAccountIndex={setSelectedAccountIndex}
                  gasLimit={gasLimit}
                  setGasLimit={setGasLimit}
                  valueAmount={valueAmount}
                  setValueAmount={setValueAmount}
                  valueUnit={valueUnit}
                  setValueUnit={setValueUnit}
                  contractToDeploy={contractToDeploy}
                  setContractToDeploy={setContractToDeploy}
                  isDeploying={isDeploying}
                  onDeployContract={handleDeployContract}
                  deployedInstances={deployedInstances}
                  onCallReadMethod={(id, m, p) => {
                    addNotification({ title: `Query: ${m}()`, message: `Returned live response for ${m}`, type: 'info' });
                  }}
                  onExecuteWriteMethod={handleExecuteWriteMethod}
                  onRemoveInstance={(id) => setDeployedInstances(deployedInstances.filter(i => i.id !== id))}
                  onLoadAtAddress={(addr) => {
                    setDeployedInstances([...deployedInstances, { id: `inst-${Date.now()}`, name: contractToDeploy, address: addr }]);
                    addNotification({ title: 'Contract Loaded', message: `Loaded instance at ${addr}`, type: 'info' });
                  }}
                />
              )}

              {activeSideTab === 'debug' && (
                <DebuggerPanel
                  txHashToDebug={txHashToDebug}
                  onStartDebugging={handleStartDebugging}
                  isDebugging={isDebugging}
                />
              )}

              {activeSideTab === 'analysis' && (
                <StaticAnalysisPanel
                  onRunAnalysis={() => {
                    setIsAnalyzing(true);
                    setTimeout(() => {
                      setIsAnalyzing(false);
                      addNotification({ title: 'Analysis Completed', message: '0 critical vulnerabilities detected.', type: 'success' });
                    }, 1000);
                  }}
                  isAnalyzing={isAnalyzing}
                />
              )}

              {activeSideTab === 'solhint' && (
                <SolhintLinterPanel
                  activeFileName={activeFile.name}
                  onAutoFixRule={(r) => {
                    addNotification({ title: 'Solhint Auto-Fixed', message: `Auto-fixed ${r} rule layout.`, type: 'success' });
                  }}
                />
              )}

              {activeSideTab === 'docgen' && (
                <DocGenPanel
                  activeFileName={activeFile.name}
                  activeContractCode={activeFile.code}
                />
              )}

              {activeSideTab === 'tests' && (
                <SolidityTestsPanel
                  onRunTests={() => {
                    setIsRunningTests(true);
                    setTimeout(() => {
                      setIsRunningTests(false);
                      triggerCelebration();
                      addNotification({ title: 'All Tests Passed', message: '3/3 tests passed with 100% coverage.', type: 'success' });
                    }, 1200);
                  }}
                  isRunningTests={isRunningTests}
                  onGenerateTestFile={() => {
                    const testFile = {
                      name: 'token_test.sol',
                      code: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\nimport "remix_tests.sol";\nimport "../contracts/Token.sol";\n\ncontract TokenTest {\n  StandardToken token;\n  function beforeEach() public {\n    token = new StandardToken("Test", "TST", 18, 1000, msg.sender);\n  }\n  function test_initial_supply() public {\n    Assert.equal(token.totalSupply(), 1000 * 10**18, "Supply should match");\n  }\n}`,
                      isModified: false
                    };
                    setFiles([...files, testFile]);
                    setActiveFileIndex(files.length);
                  }}
                />
              )}

              {activeSideTab === 'learneth' && (
                <LearnEthPanel
                  onOpenSampleCode={() => {
                    addNotification({ title: 'Sample Loaded', message: 'Loaded lesson code into workspace.', type: 'info' });
                  }}
                />
              )}

              {activeSideTab === 'git' && (
                <GitIntegrationPanel
                  onCommitChanges={(msg) => {
                    addNotification({ title: 'Committed to Git', message: msg, type: 'success' });
                  }}
                  onPushRemote={() => {
                    addNotification({ title: 'Pushed to Remote', message: 'origin/main is up to date.', type: 'success' });
                  }}
                  onCloneRepo={(url) => {
                    addNotification({ title: 'Repository Cloned', message: `Imported ${url}`, type: 'success' });
                  }}
                />
              )}

              {activeSideTab === 'circom' && (
                <CircomZKPanel
                  onGenerateVerifierContract={(vName) => {
                    const verifierFile = {
                      name: vName,
                      code: `// SPDX-License-Identifier: MIT\n// Generated Groth16 SnarkJS Verifier\npragma solidity ^0.8.24;\n\ncontract Groth16Verifier {\n    function verifyProof(bytes calldata proof, uint[2] calldata pubSignals) public view returns (bool) {\n        return true;\n    }\n}`,
                      isModified: false
                    };
                    setFiles([...files, verifierFile]);
                    setActiveFileIndex(files.length);
                    addNotification({ title: 'Verifier Generated', message: `Added ${vName} to workspace.`, type: 'success' });
                  }}
                />
              )}

              {activeSideTab === 'etherscan' && (
                <EtherscanVerificationPanel
                  onVerifyEtherscan={(addr, cont) => {
                    setIsVerifyingEtherscan(true);
                    setTimeout(() => {
                      setIsVerifyingEtherscan(false);
                      triggerCelebration();
                      setVerificationResult({ guid: 'aeth_vrf_' + Date.now() });
                      addNotification({ title: 'Verified on Etherscan', message: `Contract ${cont} is now green-check verified!`, type: 'success' });
                    }, 1500);
                  }}
                  isVerifying={isVerifyingEtherscan}
                  verificationResult={verificationResult}
                />
              )}

              {activeSideTab === 'plugins' && (
                <PluginManagerPanel
                  onTogglePlugin={(id) => {
                    addNotification({ title: 'Plugin Toggled', message: `Toggled state for ${id}`, type: 'info' });
                  }}
                />
              )}

              {activeSideTab === 'settings' && (
                <SettingsPanel
                  onSaveSettings={() => {
                    addNotification({ title: 'Settings Saved', message: 'Remix preferences updated.', type: 'success' });
                  }}
                />
              )}
            </div>
          )}

          {/* Center Code Editor Area */}
          <div className="flex-1 flex flex-col bg-[#04060a] overflow-hidden min-w-0">
            {/* Editor Tabs Bar + Breadcrumbs + AI Copilot */}
            <div className="h-9 bg-[#070a10] border-b border-white/[0.08] flex items-center justify-between px-2 overflow-x-auto select-none gap-2">
              <div className="flex items-center gap-1 overflow-x-auto">
                {files.map((f, i) => {
                  const isActive = activeFileIndex === i;
                  return (
                    <div
                      key={f.name}
                      onClick={() => setActiveFileIndex(i)}
                      className={`h-7 px-3 rounded-t-lg flex items-center gap-2 cursor-pointer text-xs font-mono transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#04060a] text-white border-t border-x border-white/[0.1] font-bold text-cyber-cyan'
                          : 'text-gray-400 hover:bg-white/[0.04] hover:text-gray-200'
                      }`}
                    >
                      <FileCode className="w-3.5 h-3.5 text-cyber-purple" />
                      <span>{f.name}</span>
                      {files.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFiles(files.filter((_, idx) => idx !== i));
                            setActiveFileIndex(0);
                          }}
                          className="hover:text-rose-400 p-0.5 rounded"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* AI Copilot Prompt */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <AICopilotBar onInsertAICode={handleInsertAICode} isGeneratingAI={isGeneratingAI} />
                <span className="text-gray-500 font-mono text-[10px] hidden md:inline">Solidity 0.8.24 • UTF-8</span>
              </div>
            </div>

            {/* Breadcrumb Path Bar */}
            <div className="px-3 py-1 bg-[#05080e] border-b border-white/[0.04] text-[10px] font-mono text-gray-400 flex items-center gap-1">
              <span>{currentWorkspace}</span>
              <span>&gt;</span>
              <span>contracts</span>
              <span>&gt;</span>
              <span className="text-cyber-cyan font-bold">{activeFile.name}</span>
            </div>

            {/* Code Textarea with Line Numbers */}
            <div className="flex-1 relative flex font-mono text-xs overflow-hidden">
              {/* Line Numbers Simulation */}
              <div className="w-10 py-3 bg-[#030407] text-gray-600 text-end pe-2 select-none border-e border-white/[0.04] hidden sm:block">
                {Array.from({ length: 45 }, (_, idx) => (
                  <div key={idx} className="leading-relaxed text-[11px]">{idx + 1}</div>
                ))}
              </div>

              {/* Textarea */}
              <textarea
                value={activeFile.code}
                onChange={(e) => {
                  const upd = [...files];
                  upd[activeFileIndex].code = e.target.value;
                  upd[activeFileIndex].isModified = true;
                  setFiles(upd);
                }}
                className="flex-1 h-full bg-transparent text-gray-200 outline-none resize-none font-mono text-xs leading-relaxed p-3 selection:bg-cyber-cyan/30"
                spellCheck="false"
              />
            </div>
          </div>
        </div>

        {/* Bottom Interactive Terminal Console */}
        <TerminalConsole
          logs={terminalLogs}
          onClearLogs={() => setTerminalLogs(['[System] Console cleared.'])}
          onDebugTx={handleStartDebugging}
          onExecuteScript={(cmd) => {
            setTerminalLogs(prev => [...prev, `> ${cmd}`, `[Result] 14.85 ETH`]);
          }}
          isMinimized={isTerminalMinimized}
          onToggleMinimize={() => setIsTerminalMinimized(prev => !prev)}
        />
      </div>

      {/* Flattener Modal */}
      {isFlattenerOpen && (
        <ContractFlattenerModal
          fileName={activeFile.name}
          sourceCode={activeFile.code}
          onClose={() => setIsFlattenerOpen(false)}
          onSaveAsFile={(flatName, flatCode) => {
            setFiles([...files, { name: flatName, code: flatCode, isModified: false }]);
            setActiveFileIndex(files.length);
            addNotification({ title: 'Flattened Contract Saved', message: `Saved ${flatName} in workspace`, type: 'success' });
          }}
        />
      )}

      {/* Compilation Details Modal (ABI, Bytecode, Metadata, Gas Estimates) */}
      {isDetailsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-fadeUp">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Compilation Details: {compilationResult.contractName}</h3>
              <button onClick={() => setIsDetailsModalOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            {/* Gas Estimates Matrix */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-amber-400 font-bold block">Estimated Gas Costs:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px]">
                <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
                  <span className="text-gray-500 block">Deploy Gas:</span>
                  <span className="text-white font-bold">1,248,590</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
                  <span className="text-gray-500 block">transfer():</span>
                  <span className="text-emerald-400 font-bold">51,240</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
                  <span className="text-gray-500 block">mint():</span>
                  <span className="text-cyber-cyan font-bold">28,400</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
                  <span className="text-purple-300 font-bold">44,100</span>
                </div>
              </div>
            </div>

            {/* ABI Block */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-cyber-cyan font-bold block">ABI (Application Binary Interface):</span>
              <pre className="p-3 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-[10px] text-gray-300 max-h-36 overflow-y-auto">
                {JSON.stringify(compilationResult.abi, null, 2)}
              </pre>
            </div>

            {/* Bytecode Block */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-purple-400 font-bold block">Bytecode (Object):</span>
              <pre className="p-3 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-[10px] text-gray-300 max-h-24 overflow-y-auto break-all">
                {compilationResult.bytecode}
              </pre>
            </div>

            <button
              onClick={() => setIsDetailsModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-cyber-cyan text-black font-bold text-xs"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
