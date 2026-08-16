import React, { useState } from 'react';
import { 
  Folder, 
  FileCode, 
  Plus, 
  Trash2, 
  UploadCloud, 
  Download, 
  Github, 
  HardDrive, 
  ChevronRight, 
  ChevronDown, 
  MoreVertical,
  Layers,
  Sparkles,
  CheckCircle2,
  Share2
} from 'lucide-react';

export function FileExplorerPanel({ 
  workspaces, 
  currentWorkspace, 
  setCurrentWorkspace, 
  files, 
  activeFileIndex, 
  setActiveFileIndex, 
  onAddFile, 
  onDeleteFile,
  onAddWorkspace,
  onConnectRemixd,
  isRemixdConnected
}) {
  const [newFileName, setNewFileName] = useState('');
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [isCreatingWorkspace, setIsCreatingWorkspace] = useState(false);
  const [newWsName, setNewWsName] = useState('');
  const [contractsOpen, setContractsOpen] = useState(true);
  const [scriptsOpen, setScriptsOpen] = useState(true);
  const [testsOpen, setTestsOpen] = useState(true);

  const handleCreateFileSubmit = (e) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    const name = newFileName.endsWith('.sol') || newFileName.endsWith('.js') || newFileName.endsWith('.ts')
      ? newFileName.trim() 
      : `${newFileName.trim()}.sol`;
    onAddFile(name);
    setNewFileName('');
    setIsCreatingFile(false);
  };

  const handleCreateWsSubmit = (e) => {
    e.preventDefault();
    if (!newWsName.trim()) return;
    onAddWorkspace(newWsName.trim());
    setNewWsName('');
    setIsCreatingWorkspace(false);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      {/* Workspace Selector & Actions */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          <span>WORKSPACES</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsCreatingWorkspace(true)}
              className="p-1 rounded hover:bg-white/[0.1] text-gray-300 hover:text-white"
              title="Create Workspace"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onConnectRemixd}
              className={`p-1 rounded text-xs flex items-center gap-1 ${
                isRemixdConnected 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'hover:bg-white/[0.1] text-gray-400 hover:text-white'
              }`}
              title="Connect to Localhost (remixd: 65520)"
            >
              <HardDrive className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Workspace Dropdown */}
        <select
          value={currentWorkspace}
          onChange={(e) => setCurrentWorkspace(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-white outline-none"
        >
          {workspaces.map(ws => (
            <option key={ws} value={ws} className="bg-[#090d16] text-white">
              {ws} {ws === 'localhost' ? '(remixd bridge)' : ''}
            </option>
          ))}
        </select>

        {isCreatingWorkspace && (
          <form onSubmit={handleCreateWsSubmit} className="flex gap-1 pt-1">
            <input
              type="text"
              value={newWsName}
              onChange={(e) => setNewWsName(e.target.value)}
              placeholder="Workspace name..."
              className="flex-1 px-2 py-1 rounded bg-white/[0.06] border border-cyber-cyan/40 text-xs text-white outline-none"
              autoFocus
            />
            <button type="submit" className="px-2 py-1 rounded bg-cyber-cyan text-black font-bold text-[10px]">
              Add
            </button>
            <button type="button" onClick={() => setIsCreatingWorkspace(false)} className="px-2 py-1 rounded bg-white/[0.05] text-gray-400 text-[10px]">
              ✕
            </button>
          </form>
        )}
      </div>

      {/* File Actions Quick Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
        <span className="text-[11px] font-bold text-gray-300">EXPLORER</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsCreatingFile(true)}
            className="p-1 rounded hover:bg-white/[0.08] text-gray-300 hover:text-cyber-cyan"
            title="New File"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onAddFile(`MyContract_${Date.now().toString().slice(-4)}.sol`)}
            className="p-1 rounded hover:bg-white/[0.08] text-gray-300 hover:text-cyber-cyan"
            title="New Solidity File"
          >
            <FileCode className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* New File Inline Input */}
      {isCreatingFile && (
        <form onSubmit={handleCreateFileSubmit} className="flex gap-1">
          <input
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            placeholder="Contract.sol"
            className="flex-1 px-2 py-1 rounded bg-white/[0.06] border border-cyber-cyan/40 text-xs text-white outline-none font-mono"
            autoFocus
          />
          <button type="submit" className="px-2 py-1 rounded bg-cyber-cyan text-black font-bold text-[10px]">
            Save
          </button>
          <button type="button" onClick={() => setIsCreatingFile(false)} className="px-2 py-1 rounded bg-white/[0.05] text-gray-400 text-[10px]">
            ✕
          </button>
        </form>
      )}

      {/* Virtual Tree View */}
      <div className="space-y-1 font-mono text-xs">
        {/* Contracts Folder */}
        <div className="space-y-0.5">
          <button
            onClick={() => setContractsOpen(prev => !prev)}
            className="w-full flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-white/[0.04] text-gray-300"
          >
            {contractsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <Folder className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="font-semibold text-white">contracts</span>
          </button>

          {contractsOpen && (
            <div className="ps-4 space-y-0.5 border-s border-white/[0.06] ms-2">
              {files.filter(f => f.name.endsWith('.sol')).map((file) => {
                const globalIndex = files.findIndex(item => item.name === file.name);
                const isActive = activeFileIndex === globalIndex;
                return (
                  <div
                    key={file.name}
                    onClick={() => setActiveFileIndex(globalIndex)}
                    className={`group flex items-center justify-between py-1 px-2 rounded-lg cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-cyber-cyan/15 text-cyber-cyan font-bold border border-cyber-cyan/30'
                        : 'text-gray-400 hover:bg-white/[0.04] hover:text-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileCode className="w-3.5 h-3.5 text-cyber-purple" />
                      <span className="truncate">{file.name}</span>
                    </span>

                    {files.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteFile(globalIndex);
                        }}
                        className="opacity-0 group-hover:opacity-100 hover:text-rose-400 p-0.5 rounded transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Scripts Folder */}
        <div className="space-y-0.5 pt-1">
          <button
            onClick={() => setScriptsOpen(prev => !prev)}
            className="w-full flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-white/[0.04] text-gray-300"
          >
            {scriptsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <Folder className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-semibold text-white">scripts</span>
          </button>

          {scriptsOpen && (
            <div className="ps-4 space-y-0.5 border-s border-white/[0.06] ms-2">
              {files.filter(f => f.name.endsWith('.js') || f.name.endsWith('.ts')).map((file) => {
                const globalIndex = files.findIndex(item => item.name === file.name);
                const isActive = activeFileIndex === globalIndex;
                return (
                  <div
                    key={file.name}
                    onClick={() => setActiveFileIndex(globalIndex)}
                    className={`group flex items-center justify-between py-1 px-2 rounded-lg cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-purple-500/15 text-purple-300 font-bold border border-purple-500/30'
                        : 'text-gray-400 hover:bg-white/[0.04] hover:text-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileCode className="w-3.5 h-3.5 text-amber-400" />
                      <span className="truncate">{file.name}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Tests Folder */}
        <div className="space-y-0.5 pt-1">
          <button
            onClick={() => setTestsOpen(prev => !prev)}
            className="w-full flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-white/[0.04] text-gray-300"
          >
            {testsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <Folder className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold text-white">tests</span>
          </button>

          {testsOpen && (
            <div className="ps-4 space-y-0.5 border-s border-white/[0.06] ms-2">
              <div className="flex items-center gap-2 py-1 px-2 text-gray-400 hover:text-white cursor-pointer">
                <FileCode className="w-3.5 h-3.5 text-emerald-400" />
                <span>token_test.sol</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* remixd Localhost Bridge Status */}
      <div className="pt-3 border-t border-white/[0.06] space-y-2">
        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-mono">remixd (ws://127.0.0.1:65520)</span>
            <span className={`w-2 h-2 rounded-full ${isRemixdConnected ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`} />
          </div>
          <p className="text-[10px] text-gray-400">
            {isRemixdConnected ? 'Connected to local disk' : 'Run: remixd -s <folder> to sync local files'}
          </p>
        </div>
      </div>
    </div>
  );
}
