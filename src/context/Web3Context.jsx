import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { NETWORKS } from '../data/mockData';

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [isConnected, setIsConnected] = useState(true);
  const [walletType, setWalletType] = useState('MetaMask');
  const [address, setAddress] = useState('0x71C8360d84411122a276Ff8a6A75276D3800392A');
  const [currentNetwork, setCurrentNetwork] = useState(NETWORKS[0]); // Ethereum
  const [balance, setBalance] = useState('14.85');
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [gasPrice, setGasPrice] = useState({ slow: 15, standard: 18, fast: 22 });

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addNotification = ({ title, message, type = 'success', txHash = null }) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    const newNotif = { id, title, message, type, txHash, timestamp: new Date() };
    setNotifications(prev => [newNotif, ...prev.slice(0, 5)]);

    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 6000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const connectWallet = (type = 'MetaMask') => {
    setWalletType(type);
    setIsConnected(true);
    setIsWalletModalOpen(false);
    
    // Trigger celebration
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00f2fe', '#8b5cf6', '#10b981']
    });

    addNotification({
      title: 'Wallet Connected',
      message: `Connected successfully with ${type} on ${currentNetwork.name}`,
      type: 'success'
    });
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    addNotification({
      title: 'Wallet Disconnected',
      message: 'Your wallet session has been terminated.',
      type: 'info'
    });
  };

  const switchNetwork = (networkId) => {
    const found = NETWORKS.find(n => n.id === networkId);
    if (found) {
      setCurrentNetwork(found);
      addNotification({
        title: 'Network Switched',
        message: `Switched network to ${found.name} (${found.type})`,
        type: 'info'
      });
    }
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2fe', '#8b5cf6', '#10b981', '#f59e0b']
    });
  };

  return (
    <Web3Context.Provider
      value={{
        isConnected,
        walletType,
        address,
        currentNetwork,
        balance,
        setBalance,
        isWalletModalOpen,
        setIsWalletModalOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        activeTab,
        setActiveTab,
        notifications,
        addNotification,
        removeNotification,
        connectWallet,
        disconnectWallet,
        switchNetwork,
        triggerCelebration,
        gasPrice
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  return useContext(Web3Context);
}
