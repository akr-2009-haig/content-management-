// Mock Data for Aether Web3 All-In-One Platform

export const NETWORKS = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    chainId: 1,
    icon: '⟠',
    color: '#627eea',
    type: 'EVM',
    standard: 'ERC-20',
    explorer: 'https://etherscan.io',
    rpc: 'https://eth-mainnet.g.alchemy.com/v2/demo',
    gasPrice: '18 Gwei',
    status: 'Operational'
  },
  {
    id: 'bsc',
    name: 'BNB Smart Chain',
    symbol: 'BNB',
    chainId: 56,
    icon: '🟡',
    color: '#f0b90b',
    type: 'EVM',
    standard: 'BEP-20',
    explorer: 'https://bscscan.com',
    rpc: 'https://bsc-dataseed.binance.org',
    gasPrice: '3 Gwei',
    status: 'Operational'
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    chainId: 101,
    icon: '🟣',
    color: '#14f195',
    type: 'SVM',
    standard: 'SPL Token',
    explorer: 'https://solscan.io',
    rpc: 'https://api.mainnet-beta.solana.com',
    gasPrice: '0.000005 SOL',
    status: 'Operational'
  },
  {
    id: 'tron',
    name: 'TRON Network',
    symbol: 'TRX',
    chainId: 728126428,
    icon: '🔴',
    color: '#eb0029',
    type: 'TVM',
    standard: 'TRC-20',
    explorer: 'https://tronscan.org',
    rpc: 'https://api.trongrid.io',
    gasPrice: '10 Sun',
    status: 'Operational'
  },
  {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'POL',
    chainId: 137,
    icon: '🟪',
    color: '#8247e5',
    type: 'EVM',
    standard: 'ERC-20',
    explorer: 'https://polygonscan.com',
    rpc: 'https://polygon-rpc.com',
    gasPrice: '32 Gwei',
    status: 'Operational'
  },
  {
    id: 'arbitrum',
    name: 'Arbitrum One',
    symbol: 'ARB',
    chainId: 42161,
    icon: '🔵',
    color: '#28a0f0',
    type: 'EVM',
    standard: 'ERC-20',
    explorer: 'https://arbiscan.io',
    rpc: 'https://arb1.arbitrum.io/rpc',
    gasPrice: '0.1 Gwei',
    status: 'Operational'
  },
  {
    id: 'base',
    name: 'Base L2',
    symbol: 'ETH',
    chainId: 8453,
    icon: '🟦',
    color: '#0052ff',
    type: 'EVM',
    standard: 'ERC-20',
    explorer: 'https://basescan.org',
    rpc: 'https://mainnet.base.org',
    gasPrice: '0.05 Gwei',
    status: 'Operational'
  },
  {
    id: 'sepolia',
    name: 'Sepolia Testnet',
    symbol: 'ETH',
    chainId: 11155111,
    icon: '🧪',
    color: '#8b5cf6',
    type: 'EVM',
    standard: 'ERC-20',
    explorer: 'https://sepolia.etherscan.io',
    rpc: 'https://rpc.sepolia.org',
    gasPrice: '1.2 Gwei',
    status: 'Testnet'
  }
];

export const MOCK_LAUNCHPADS = [
  {
    id: 'lp-01',
    name: 'Nexus AI Protocol',
    symbol: 'NAIP',
    chain: 'ethereum',
    status: 'Live', // Upcoming, Live, Filled, Success, Cancelled
    type: 'Presale', // Presale, FairLaunch, DutchAuction
    badge: 'KYC + Audit',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
    description: 'The first decentralized neural network router bridging on-chain liquidity with zero-knowledge inference validation.',
    softCap: 50,
    hardCap: 150,
    raised: 112.4,
    tokenPrice: '1 ETH = 10,000 NAIP',
    listingPrice: '1 ETH = 8,500 NAIP',
    liquidityPercent: 75,
    lockTimeMonths: 12,
    minBuy: 0.1,
    maxBuy: 3.0,
    currency: 'ETH',
    progress: 74.9,
    contributors: 148,
    startTime: '2026-08-15T12:00:00Z',
    endTime: '2026-08-18T18:00:00Z',
    tokenomics: [
      { name: 'Presale', value: 45, color: '#00f2fe' },
      { name: 'Liquidity DEX', value: 30, color: '#8b5cf6' },
      { name: 'Staking & Rewards', value: 15, color: '#10b981' },
      { name: 'Team (Vested)', value: 7, color: '#f59e0b' },
      { name: 'Advisors & Airdrop', value: 3, color: '#ec4899' }
    ],
    links: {
      website: 'https://nexus-ai.protocol',
      twitter: 'https://x.com/nexus_ai',
      telegram: 'https://t.me/nexus_ai',
      github: 'https://github.com/nexus-ai',
      audit: 'https://certik.com/projects/nexus-ai'
    }
  },
  {
    id: 'lp-02',
    name: 'SolMatrix Quantum Dex',
    symbol: 'SMATRIX',
    chain: 'solana',
    status: 'Live',
    type: 'FairLaunch',
    badge: 'Bonding Curve',
    logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    description: 'High-speed orderbook AMM optimized for microsecond Solana atomic swaps with automated arbitrage shields.',
    softCap: 200,
    hardCap: 600,
    raised: 485.2,
    tokenPrice: '1 SOL = 5,000 SMATRIX',
    listingPrice: '1 SOL = 4,200 SMATRIX',
    liquidityPercent: 80,
    lockTimeMonths: 24,
    minBuy: 0.5,
    maxBuy: 25.0,
    currency: 'SOL',
    progress: 80.8,
    contributors: 312,
    startTime: '2026-08-14T08:00:00Z',
    endTime: '2026-08-19T20:00:00Z',
    tokenomics: [
      { name: 'Fair Launch', value: 55, color: '#14f195' },
      { name: 'Raydium Liquidity', value: 35, color: '#9945ff' },
      { name: 'Community Treasury', value: 10, color: '#00c2ff' }
    ],
    links: {
      website: 'https://solmatrix.io',
      twitter: 'https://x.com/solmatrix_dex',
      telegram: 'https://t.me/solmatrix_portal'
    }
  },
  {
    id: 'lp-03',
    name: 'CyberPay Stable Dollar',
    symbol: 'CYUSD',
    chain: 'bsc',
    status: 'Upcoming',
    type: 'Presale',
    badge: 'Audited + Tier 1',
    logo: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80',
    description: 'Overcollateralized stablecoin pegged to real world yield assets with daily rebase yield on BNB Chain.',
    softCap: 500,
    hardCap: 1200,
    raised: 0,
    tokenPrice: '1 BNB = 650 CYUSD',
    listingPrice: '1 BNB = 600 CYUSD',
    liquidityPercent: 85,
    lockTimeMonths: 36,
    minBuy: 0.2,
    maxBuy: 10.0,
    currency: 'BNB',
    progress: 0,
    contributors: 0,
    startTime: '2026-08-20T10:00:00Z',
    endTime: '2026-08-23T15:00:00Z',
    tokenomics: [
      { name: 'Public Sale', value: 40, color: '#f0b90b' },
      { name: 'PancakeSwap LP', value: 35, color: '#00f2fe' },
      { name: 'Reserve Backing', value: 20, color: '#10b981' },
      { name: 'Marketing', value: 5, color: '#f59e0b' }
    ],
    links: {
      website: 'https://cyberpay.finance',
      twitter: 'https://x.com/cyberpay',
      telegram: 'https://t.me/cyberpay_chat'
    }
  },
  {
    id: 'lp-04',
    name: 'Aether Gaming DAO',
    symbol: 'AGAME',
    chain: 'base',
    status: 'Filled',
    type: 'Presale',
    badge: 'Sold Out in 4m',
    logo: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    description: 'Autonomous multi-chain gaming guild operating AI agents in on-chain virtual arenas.',
    softCap: 25,
    hardCap: 80,
    raised: 80,
    tokenPrice: '1 ETH = 25,000 AGAME',
    listingPrice: '1 ETH = 20,000 AGAME',
    liquidityPercent: 90,
    lockTimeMonths: 18,
    minBuy: 0.05,
    maxBuy: 2.0,
    currency: 'ETH',
    progress: 100,
    contributors: 94,
    startTime: '2026-08-12T14:00:00Z',
    endTime: '2026-08-13T14:00:00Z',
    tokenomics: [
      { name: 'Presale', value: 50, color: '#0052ff' },
      { name: 'Aerodrome LP', value: 35, color: '#00f2fe' },
      { name: 'Game Rewards', value: 15, color: '#ec4899' }
    ],
    links: {
      website: 'https://aethergame.dao',
      twitter: 'https://x.com/aethergame'
    }
  }
];

export const MOCK_LOCKS = [
  {
    id: 'lock-01',
    tokenName: 'Nexus AI LP (Uniswap V2)',
    tokenSymbol: 'UNI-V2 (NAIP/ETH)',
    chain: 'ethereum',
    type: 'LP Token',
    amount: '1,450.82 LP',
    valueUSD: '$384,500',
    lockDate: '2026-08-15',
    unlockDate: '2027-08-15',
    daysRemaining: 364,
    owner: '0x71C...392A',
    contractAddress: '0x384a92c81923485ab89c92134567890abcdef123',
    status: 'Locked'
  },
  {
    id: 'lock-02',
    tokenName: 'CyberPay Token Reserves',
    tokenSymbol: 'CYUSD',
    chain: 'bsc',
    type: 'Standard Token',
    amount: '25,000,000 CYUSD',
    valueUSD: '$25,000,000',
    lockDate: '2026-08-10',
    unlockDate: '2028-08-10',
    daysRemaining: 724,
    owner: '0x99B...441C',
    contractAddress: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
    status: 'Locked'
  },
  {
    id: 'lock-03',
    tokenName: 'SolMatrix Raydium LP',
    tokenSymbol: 'RAY-LP (SMATRIX/SOL)',
    chain: 'solana',
    type: 'LP Token',
    amount: '8,920 LP',
    valueUSD: '$512,000',
    lockDate: '2026-08-14',
    unlockDate: '2027-02-14',
    daysRemaining: 182,
    owner: '7XqB...98ZK',
    contractAddress: 'So11111111111111111111111111111111111111112',
    status: 'Locked'
  }
];

export const MOCK_MULTI_SIG_SAFES = [
  {
    id: 'safe-01',
    name: 'Aether Protocol Treasury',
    chain: 'ethereum',
    address: '0x88921Fa7c4E662b2C8A99a4567B10283749B0112',
    threshold: 2,
    totalOwners: 3,
    balanceUSD: '$1,420,890',
    assets: [
      { symbol: 'ETH', amount: '240.5', usd: '$685,425' },
      { symbol: 'USDC', amount: '500,000', usd: '$500,000' },
      { symbol: 'NAIP', amount: '2,500,000', usd: '$235,465' }
    ],
    owners: [
      { name: 'Core Dev 1', address: '0x71C...392A', hasSigned: true },
      { name: 'Treasury Officer', address: '0x32A...890B', hasSigned: true },
      { name: 'Security Lead', address: '0x99B...441C', hasSigned: false }
    ],
    pendingTransactions: [
      {
        txId: 'tx-104',
        title: 'Disperse Dev Grant Q3',
        recipient: '0x123...456D',
        amount: '15.0 ETH ($42,750)',
        submittedBy: '0x71C...392A',
        currentConfirmations: 2,
        requiredConfirmations: 2,
        readyToExecute: true,
        data: '0xa9059cbb000000000000000000000000...'
      },
      {
        txId: 'tx-105',
        title: 'Add Liquidity to Uniswap V3 Pool',
        recipient: '0xUniswapV3Router...',
        amount: '100,000 USDC + 35.2 ETH',
        submittedBy: '0x32A...890B',
        currentConfirmations: 1,
        requiredConfirmations: 2,
        readyToExecute: false,
        data: '0xe8e33700000000000000000000000000...'
      }
    ]
  }
];

export const MOCK_VERIFIED_CONTRACTS = [
  {
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    name: 'TetherUSD',
    symbol: 'USDT',
    chain: 'ethereum',
    compiler: 'v0.4.18+commit.9cf6e910',
    license: 'MIT',
    balance: '0.00 ETH',
    txCount: '198,420,119',
    verifiedDate: '2017-11-28',
    optimization: true,
    runs: 200,
    sourceCode: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Standard Enterprise Token
 * @dev Custom implementation generated by Aether Web3 Suite
 */
contract EnterpriseToken is ERC20, ERC20Burnable, Ownable {
    uint8 private _decimals;
    uint256 public maxTxAmount;
    mapping(address => bool) public isBlacklisted;

    event Blacklisted(address indexed account, bool status);
    event MaxTxUpdated(uint256 newAmount);

    constructor(
        string memory name_,
        string memory symbol_,
        uint8 decimals_,
        uint256 initialSupply_
    ) ERC20(name_, symbol_) Ownable(msg.sender) {
        _decimals = decimals_;
        maxTxAmount = initialSupply_ / 100; // 1% anti-whale default
        _mint(msg.sender, initialSupply_ * (10 ** decimals_));
    }

    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }

    function setBlacklist(address account, bool status) external onlyOwner {
        isBlacklisted[account] = status;
        emit Blacklisted(account, status);
    }

    function setMaxTx(uint256 amount) external onlyOwner {
        maxTxAmount = amount;
        emit MaxTxUpdated(amount);
    }

    function _update(address from, address to, uint256 value) internal virtual override {
        require(!isBlacklisted[from], "Aether: Sender is blacklisted");
        require(!isBlacklisted[to], "Aether: Recipient is blacklisted");
        if (from != owner() && to != owner() && maxTxAmount > 0) {
            require(value <= maxTxAmount, "Aether: Exceeds max transaction limit");
        }
        super._update(from, to, value);
    }
}`,
    readMethods: [
      { name: 'name', type: 'string', inputs: [], outputs: [{ name: '', type: 'string', value: 'Tether USD' }] },
      { name: 'symbol', type: 'string', inputs: [], outputs: [{ name: '', type: 'string', value: 'USDT' }] },
      { name: 'decimals', type: 'uint8', inputs: [], outputs: [{ name: '', type: 'uint8', value: '6' }] },
      { name: 'totalSupply', type: 'uint256', inputs: [], outputs: [{ name: '', type: 'uint256', value: '112,000,000,000 000000' }] },
      { name: 'owner', type: 'address', inputs: [], outputs: [{ name: '', type: 'address', value: '0xC6CDE7C39eB2f0F0095F41570af89eFC2c1Ea828' }] },
      { name: 'maxTxAmount', type: 'uint256', inputs: [], outputs: [{ name: '', type: 'uint256', value: '1,000,000,000 000000' }] },
      { name: 'balanceOf', type: 'uint256', inputs: [{ name: 'account', type: 'address', placeholder: '0x...' }], outputs: [{ name: 'balance', type: 'uint256', value: '' }] }
    ],
    writeMethods: [
      { name: 'transfer', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }] },
      { name: 'approve', inputs: [{ name: 'spender', type: 'address' }, { name: 'amount', type: 'uint256' }] },
      { name: 'burn', inputs: [{ name: 'amount', type: 'uint256' }] },
      { name: 'setBlacklist', inputs: [{ name: 'account', type: 'address' }, { name: 'status', type: 'bool' }] },
      { name: 'setMaxTx', inputs: [{ name: 'amount', type: 'uint256' }] },
      { name: 'renounceOwnership', inputs: [] }
    ]
  }
];

export const CONTRACT_TEMPLATES = [
  {
    id: 'erc20-standard',
    category: 'Tokens',
    title: 'Standard ERC-20 / BEP-20',
    titleAr: 'عقد توكن قياسي (ERC20 / BEP20)',
    description: 'Production-ready fungible token standard with minting, burning, and pause capabilities.',
    descriptionAr: 'معيار توكنات رقمية قياسي وموثق يدعم الصك، الحرق، والتجميد المؤقت.',
    tags: ['DeFi', 'Token', 'OpenZeppelin'],
    gasCost: '~1,200,000 Gas',
    securityScore: '98/100',
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract StandardToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable {
    uint8 private immutable _decimals;

    constructor(
        string memory name,
        string memory symbol,
        uint8 decimalsValue,
        uint256 initialSupply,
        address initialOwner
    ) ERC20(name, symbol) Ownable(initialOwner) {
        _decimals = decimalsValue;
        _mint(initialOwner, initialSupply * (10 ** decimalsValue));
    }

    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }

    function pause() public onlyOwner {
        _pause();
    }

    function unpause() public onlyOwner {
        _unpause();
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
}`
  },
  {
    id: 'erc721-nft',
    category: 'NFTs',
    title: 'Generative ERC-721 Collection',
    titleAr: 'مجموعة بطاقات رقمية (ERC-721 NFT)',
    description: 'Full NFT smart contract with IPFS metadata URI, whitelist presale, public mint, and royalties (EIP-2981).',
    descriptionAr: 'عقد NFT متكامل يدعم تخزين البيانات على IPFS، قائمة بيضاء، سك علني، وحصص الأرباح الملكية.',
    tags: ['NFT', 'ERC721A', 'Royalties'],
    gasCost: '~2,400,000 Gas',
    securityScore: '99/100',
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GenerativeNFT is ERC721URIStorage, ERC2981, Ownable {
    uint256 public nextTokenId = 1;
    uint256 public maxSupply = 10000;
    uint256 public mintPrice = 0.05 ether;
    bool public isPaused = false;
    string public baseTokenURI;

    constructor(
        string memory name,
        string memory symbol,
        string memory initialBaseURI,
        address royaltyReceiver,
        uint96 royaltyFeeBps
    ) ERC721(name, symbol) Ownable(msg.sender) {
        baseTokenURI = initialBaseURI;
        _setDefaultRoyalty(royaltyReceiver, royaltyFeeBps);
    }

    function mintPublic(uint256 quantity) external payable {
        require(!isPaused, "Minting is paused");
        require(nextTokenId + quantity - 1 <= maxSupply, "Exceeds max supply");
        require(msg.value >= mintPrice * quantity, "Insufficient ETH sent");

        for(uint256 i = 0; i < quantity; i++) {
            _safeMint(msg.sender, nextTokenId);
            nextTokenId++;
        }
    }

    function setMintPrice(uint256 newPrice) external onlyOwner {
        mintPrice = newPrice;
    }

    function togglePause() external onlyOwner {
        isPaused = !isPaused;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721URIStorage, ERC2981)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}`
  },
  {
    id: 'staking-pool',
    category: 'DeFi',
    title: 'Single-Asset Staking Pool (APY)',
    titleAr: 'حوض تخزين وتعدين العوائد (Staking Pool)',
    description: 'Decentralized staking contract with reward rate per second, lock multipliers, and emergency unstake.',
    descriptionAr: 'عقد تخزين لامركزي يوزع الأرباح بالثانية مع مضاعفات المدة وخاصية الانسحاب الطارئ.',
    tags: ['DeFi', 'Yield', 'Staking'],
    gasCost: '~1,850,000 Gas',
    securityScore: '96/100',
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract StakingVault is Ownable, ReentrancyGuard {
    IERC20 public immutable stakingToken;
    IERC20 public immutable rewardToken;

    uint256 public rewardRatePerSec;
    uint256 public lastUpdateTime;
    uint256 public rewardPerTokenStored;

    mapping(address => uint256) public userRewardPerTokenPaid;
    mapping(address => uint256) public rewards;
    mapping(address => uint256) public balanceOf;
    uint256 public totalSupply;

    constructor(
        address _stakingToken,
        address _rewardToken,
        uint256 _rewardRate
    ) Ownable(msg.sender) {
        stakingToken = IERC20(_stakingToken);
        rewardToken = IERC20(_rewardToken);
        rewardRatePerSec = _rewardRate;
    }

    function stake(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Cannot stake 0");
        totalSupply += amount;
        balanceOf[msg.sender] += amount;
        stakingToken.transferFrom(msg.sender, address(this), amount);
    }

    function withdraw(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Cannot withdraw 0");
        totalSupply -= amount;
        balanceOf[msg.sender] -= amount;
        stakingToken.transfer(msg.sender, amount);
    }

    function claimReward() external nonReentrant updateReward(msg.sender) {
        uint256 reward = rewards[msg.sender];
        if (reward > 0) {
            rewards[msg.sender] = 0;
            rewardToken.transfer(msg.sender, reward);
        }
    }

    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateTime = block.timestamp;
        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account] = rewardPerTokenStored;
        }
        _;
    }

    function rewardPerToken() public view returns (uint256) {
        if (totalSupply == 0) return rewardPerTokenStored;
        return rewardPerTokenStored + (((block.timestamp - lastUpdateTime) * rewardRatePerSec * 1e18) / totalSupply);
    }

    function earned(address account) public view returns (uint256) {
        return ((balanceOf[account] * (rewardPerToken() - userRewardPerTokenPaid[account])) / 1e18) + rewards[account];
    }
}`
  },
  {
    id: 'dao-governance',
    category: 'Governance',
    title: 'DAO On-Chain Governance & Timelock',
    titleAr: 'حوكمة لامركزية مع خزانة زمنية (DAO & Timelock)',
    description: 'Compound/OpenZeppelin Governor with proposal lifecycle, quorum calculation, and timelocked execution.',
    descriptionAr: 'نظام تصويت وإدارة لامركزي كامل مع النصاب القانوني والتنفيذ المؤجل عبر خزانة Timelock.',
    tags: ['DAO', 'Voting', 'Timelock'],
    gasCost: '~3,100,000 Gas',
    securityScore: '100/100',
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/governance/Governor.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorCountingSimple.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorVotes.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorTimelockControl.sol";

contract AetherGovernor is Governor, GovernorCountingSimple, GovernorVotes, GovernorTimelockControl {
    constructor(
        IVotes _token,
        TimelockController _timelock
    )
        Governor("AetherGovernor")
        GovernorVotes(_token)
        GovernorTimelockControl(_timelock)
    {}

    function votingDelay() public pure override returns (uint256) {
        return 7200; // 1 day in blocks
    }

    function votingPeriod() public pure override returns (uint256) {
        return 50400; // 1 week in blocks
    }

    function quorum(uint256 blockNumber) public pure override returns (uint256) {
        return 4e22; // 40,000 tokens (4%)
    }

    function state(uint256 proposalId)
        public
        view
        override(Governor, GovernorTimelockControl)
        returns (ProposalState)
    {
        return super.state(proposalId);
    }
}`
  }
];

export const MOCK_RPC_STATS = {
  totalRequests24h: '4,892,104',
  successRate: '99.98%',
  avgLatency: '24ms',
  activeEndpoints: 14,
  chartData: [
    { time: '00:00', requests: 124000, latency: 22 },
    { time: '04:00', requests: 98000, latency: 19 },
    { time: '08:00', requests: 245000, latency: 26 },
    { time: '12:00', requests: 480000, latency: 31 },
    { time: '16:00', requests: 590000, latency: 28 },
    { time: '20:00', requests: 430000, latency: 24 },
    { time: '23:59', requests: 310000, latency: 21 }
  ],
  methods: [
    { name: 'eth_call', count: '1.85M', percent: 38 },
    { name: 'eth_getBlockByNumber', count: '1.22M', percent: 25 },
    { name: 'eth_getTransactionReceipt', count: '890K', percent: 18 },
    { name: 'eth_sendRawTransaction', count: '540K', percent: 11 },
    { name: 'eth_estimateGas', count: '392K', percent: 8 }
  ]
};
