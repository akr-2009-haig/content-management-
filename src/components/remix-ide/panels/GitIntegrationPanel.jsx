import React, { useState } from 'react';
import { 
  Github, 
  GitBranch, 
  GitCommit, 
  GitPullRequest, 
  UploadCloud, 
  DownloadCloud, 
  Plus, 
  Check, 
  CheckCircle2, 
  FileCode 
} from 'lucide-react';

export function GitIntegrationPanel({ onCommitChanges, onPushRemote, onCloneRepo }) {
  const [currentBranch, setCurrentBranch] = useState('main');
  const [commitMessage, setCommitMessage] = useState('feat: update smart contract tokenomics');
  const [cloneUrl, setCloneUrl] = useState('');
  const [isCloning, setIsCloning] = useState(false);
  const [isPushing, setIsPushing] = useState(false);

  const changedFiles = [
    { name: 'contracts/Token.sol', status: 'modified' },
    { name: 'scripts/deploy.js', status: 'modified' }
  ];

  const handleCommitSubmit = (e) => {
    e.preventDefault();
    if (!commitMessage.trim()) return;
    onCommitChanges(commitMessage);
    setCommitMessage('');
  };

  const handleCloneSubmit = (e) => {
    e.preventDefault();
    if (!cloneUrl.trim()) return;
    setIsCloning(true);
    setTimeout(() => {
      setIsCloning(false);
      onCloneRepo(cloneUrl);
      setCloneUrl('');
    }, 1500);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        GIT & GITHUB VERSION CONTROL
      </div>

      {/* Branch Selector */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] text-gray-400">
          <span className="flex items-center gap-1">
            <GitBranch className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>BRANCH</span>
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">Up to date</span>
        </div>
        <select
          value={currentBranch}
          onChange={(e) => setCurrentBranch(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        >
          <option value="main" className="bg-[#090d16]">main (origin/main)</option>
          <option value="dev" className="bg-[#090d16]">dev</option>
          <option value="feature-staking" className="bg-[#090d16]">feature-staking</option>
        </select>
      </div>

      {/* Staged & Changed Files */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-bold text-gray-300">Working Tree Changes ({changedFiles.length})</div>
        <div className="space-y-1 font-mono text-[11px]">
          {changedFiles.map((f, i) => (
            <div key={i} className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
              <span className="text-gray-300 truncate">{f.name}</span>
              <span className="text-amber-400 text-[10px] font-bold">M</span>
            </div>
          ))}
        </div>
      </div>

      {/* Commit Box */}
      <form onSubmit={handleCommitSubmit} className="space-y-2">
        <label className="text-[11px] text-gray-400 block">Commit Message</label>
        <textarea
          value={commitMessage}
          onChange={(e) => setCommitMessage(e.target.value)}
          rows={2}
          placeholder="Write commit message..."
          className="w-full p-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 py-2 rounded-xl bg-cyber-purple text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90"
          >
            <GitCommit className="w-3.5 h-3.5" />
            <span>Commit to {currentBranch}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPushing(true);
              setTimeout(() => {
                setIsPushing(false);
                onPushRemote();
              }, 1200);
            }}
            disabled={isPushing}
            className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-cyber-cyan font-bold text-xs flex items-center gap-1"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Push</span>
          </button>
        </div>
      </form>

      {/* Clone Repo Box */}
      <form onSubmit={handleCloneSubmit} className="space-y-2 pt-2 border-t border-white/[0.06]">
        <label className="text-[11px] text-gray-400 block">Clone Git Repository</label>
        <input
          type="text"
          value={cloneUrl}
          onChange={(e) => setCloneUrl(e.target.value)}
          placeholder="https://github.com/user/repo.git"
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        />
        <button
          type="submit"
          disabled={isCloning}
          className="w-full py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-200 font-semibold text-xs flex items-center justify-center gap-1.5"
        >
          <DownloadCloud className="w-3.5 h-3.5" />
          <span>{isCloning ? 'Cloning repository...' : 'Clone Repository'}</span>
        </button>
      </form>
    </div>
  );
}
