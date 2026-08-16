import React, { useState } from 'react';
import { 
  Sliders, 
  Github, 
  Globe, 
  Save, 
  Check, 
  HardDrive 
} from 'lucide-react';

export function SettingsPanel({ onSaveSettings }) {
  const [wordWrap, setWordWrap] = useState(true);
  const [fontSize, setFontSize] = useState('13');
  const [githubToken, setGithubToken] = useState('');
  const [ipfsGateway, setIpfsGateway] = useState('https://ipfs.io/ipfs/');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    if (onSaveSettings) onSaveSettings();
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        REMIX GENERAL SETTINGS
      </div>

      <div className="space-y-3">
        {/* Editor Word Wrap */}
        <label className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] cursor-pointer">
          <span className="text-gray-300">Editor Word Wrap</span>
          <input
            type="checkbox"
            checked={wordWrap}
            onChange={(e) => setWordWrap(e.target.checked)}
            className="w-3.5 h-3.5 accent-cyber-cyan"
          />
        </label>

        {/* Font Size */}
        <div className="space-y-1">
          <label className="text-[11px] text-gray-400 block">Editor Font Size</label>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-white text-xs outline-none"
          >
            <option value="12" className="bg-[#090d16]">12px (Compact)</option>
            <option value="13" className="bg-[#090d16]">13px (Default)</option>
            <option value="14" className="bg-[#090d16]">14px (Medium)</option>
            <option value="16" className="bg-[#090d16]">16px (Large)</option>
          </select>
        </div>

        {/* GitHub Token */}
        <div className="space-y-1">
          <label className="text-[11px] text-gray-400 block">GitHub Personal Access Token (for Gists)</label>
          <input
            type="password"
            value={githubToken}
            onChange={(e) => setGithubToken(e.target.value)}
            placeholder="ghp_..."
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white text-xs outline-none"
          />
        </div>

        {/* IPFS Gateway */}
        <div className="space-y-1">
          <label className="text-[11px] text-gray-400 block">IPFS Gateway</label>
          <input
            type="text"
            value={ipfsGateway}
            onChange={(e) => setIpfsGateway(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white text-xs outline-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full py-2 rounded-xl bg-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-1 hover:opacity-90 transition-all mt-2"
        >
          {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
          <span>{saved ? 'Settings Saved' : 'Save Settings'}</span>
        </button>
      </div>
    </div>
  );
}
