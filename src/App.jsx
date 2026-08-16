import React, { useState } from 'react';
import { useWeb3 } from './context/Web3Context';
import { useLanguage } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { WalletModal } from './components/layout/WalletModal';
import { QuickSearchModal } from './components/layout/QuickSearchModal';
import { NotificationToast } from './components/layout/NotificationToast';

// Core 16 Super-Modules
import { OverviewHub } from './components/dashboard/OverviewHub';
import { TokenCreator } from './components/token-creator/TokenCreator';
import { ThirdwebHub } from './components/thirdweb/ThirdwebHub';
import { SolanaSmithiiHub } from './components/solana-tools/SolanaSmithiiHub';
import { BondingCurvePump } from './components/meme-bonding/BondingCurvePump';
import { RemixCompleteIDE } from './components/remix-ide/RemixCompleteIDE';
import { ContractTestRunner } from './components/foundry/ContractTestRunner';
import { ContractLibrary } from './components/templates/ContractLibrary';
import { LaunchpadHub } from './components/launchpad/LaunchpadHub';
import { LiquidityLocker } from './components/liquidity/LiquidityLocker';
import { TokenStreamer } from './components/streaming/TokenStreamer';
import { ContractAuditor } from './components/security-audit/ContractAuditor';
import { ContractExplorer } from './components/explorer/ContractExplorer';
import { NodeInfrastructure } from './components/nodes/NodeInfrastructure';
import { WebhooksIpfsHub } from './components/webhooks/WebhooksIpfsHub';
import { BatchSender } from './components/tools/BatchSender';
import { Web3Toolbox } from './components/wallet-tools/Web3Toolbox';

export default function App() {
  const { activeTab } = useWeb3();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <OverviewHub />;
      case 'token-creator':
        return <TokenCreator />;
      case 'thirdweb':
        return <ThirdwebHub />;
      case 'solana-tools':
        return <SolanaSmithiiHub />;
      case 'meme-bonding':
        return <BondingCurvePump />;
      case 'ide':
        return <RemixCompleteIDE />;
      case 'foundry':
        return <ContractTestRunner />;
      case 'templates':
        return <ContractLibrary />;
      case 'launchpad':
        return <LaunchpadHub />;
      case 'liquidity':
        return <LiquidityLocker />;
      case 'streaming':
        return <TokenStreamer />;
      case 'security-audit':
        return <ContractAuditor />;
      case 'explorer':
        return <ContractExplorer />;
      case 'nodes':
        return <NodeInfrastructure />;
      case 'webhooks':
        return <WebhooksIpfsHub />;
      case 'batch-sender':
        return <BatchSender />;
      case 'toolbox':
        return <Web3Toolbox />;
      default:
        return <OverviewHub />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06080c] bg-cyber-grid text-gray-100 selection:bg-cyber-cyan selection:text-black">
      {/* Top Fixed Navbar */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Main Layout Body */}
      <div className="flex-1 flex pt-2">
        {/* Left/Right Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Content Area with dynamic margin based on sidebar */}
        <main className="flex-1 lg:ms-64 p-4 lg:p-8 max-w-7xl mx-auto w-full transition-all">
          {renderActiveModule()}
        </main>
      </div>

      {/* Footer */}
      <div className="lg:ms-64">
        <Footer />
      </div>

      {/* Global Modals & Toasts */}
      <WalletModal />
      <QuickSearchModal />
      <NotificationToast />
    </div>
  );
}
