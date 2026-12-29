import { getAddress } from 'thirdweb';

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000' as const;
const EVM_ADDRESS_REGEX = /^0x[0-9a-fA-F]{40}$/i;

export function isZeroAddress(address?: string | null): boolean {
  return !!address && address.trim().toLowerCase() === ZERO_ADDRESS;
}

export function isValidEvmAddress(address?: string | null): address is `0x${string}` {
  if (!address) return false;
  return EVM_ADDRESS_REGEX.test(address.trim());
}

export function normalizeEvmAddress(
  address?: string | null,
  options?: { allowZero?: boolean },
): `0x${string}` | null {
  if (!address) return null;
  const trimmed = address.trim();
  if (!EVM_ADDRESS_REGEX.test(trimmed)) return null;
  const normalizedLower = trimmed.toLowerCase();
  if (options?.allowZero === false && normalizedLower === ZERO_ADDRESS) {
    return null;
  }
  return getAddress(normalizedLower) as `0x${string}`;
}

export interface ChainMetadata {
  name: string;
  chainId: number;
  explorerUrl: string;
  explorerName: string;
  rpcUrls: string[];
  color: string;
  testnet?: boolean;
}

export const CHAINS_METADATA: Record<number, ChainMetadata> = {
  42161: {
    name: 'Arbitrum One',
    chainId: 42161,
    explorerUrl: 'https://arbiscan.io',
    explorerName: 'Arbiscan',
    rpcUrls: [
      'https://arb1.arbitrum.io/rpc',
      'https://arbitrum-one-rpc.publicnode.com',
      'https://arbitrum.drpc.org',
      'https://1rpc.io/arb',
    ],
    color: '#00a3ff',
  },
  43114: {
    name: 'Avalanche C-Chain',
    chainId: 43114,
    explorerUrl: 'https://snowtrace.io',
    explorerName: 'Snowtrace',
    rpcUrls: [
      'https://api.avax.network/ext/bc/C/rpc',
      'https://avalanche-c-chain-rpc.publicnode.com',
      'https://avalanche.drpc.org',
      'https://1rpc.io/avax/c',
    ],
    color: '#E84142',
  },
  56: {
    name: 'BNB Smart Chain',
    chainId: 56,
    explorerUrl: 'https://bscscan.com',
    explorerName: 'BscScan',
    rpcUrls: [
      'https://bsc-dataseed.bnbchain.org',
      'https://bsc-dataseed1.bnbchain.org',
      'https://bsc-dataseed2.bnbchain.org',
      'https://bsc-dataseed1.defibit.io',
      'https://bsc-dataseed1.ninicoin.io',
      'https://bsc-dataseed.binance.org',
      'https://1rpc.io/bnb',
    ],
    color: '#F3BA2F',
  },
  1: {
    name: 'Ethereum',
    chainId: 1,
    explorerUrl: 'https://etherscan.io',
    explorerName: 'Etherscan',
    rpcUrls: [
      'https://ethereum-rpc.publicnode.com',
      'https://eth.drpc.org',
      'https://rpc.mevblocker.io',
      'https://1rpc.io/eth',
    ],
    color: '#627EEA',
  },
  421614: {
    name: 'Arbitrum Sepolia',
    chainId: 421614,
    explorerUrl: 'https://sepolia.arbiscan.io',
    explorerName: 'Arbiscan Sepolia',
    rpcUrls: [
      'https://arbitrum-sepolia-rpc.publicnode.com',
      'https://arbitrum-sepolia.gateway.tenderly.co',
      'https://arbitrum-sepolia.api.onfinality.io/public',
    ],
    color: '#5ba4cf',
    testnet: true,
  },
  43113: {
    name: 'Avalanche Fuji',
    chainId: 43113,
    explorerUrl: 'https://testnet.snowtrace.io',
    explorerName: 'Snowtrace Fuji',
    rpcUrls: [
      'https://api.avax-test.network/ext/bc/C/rpc',
      'https://avalanche-fuji-c-chain-rpc.publicnode.com',
      'https://avalanche-fuji.drpc.org',
    ],
    color: '#f06c6d',
    testnet: true,
  },
  97: {
    name: 'BSC Testnet',
    chainId: 97,
    explorerUrl: 'https://testnet.bscscan.com',
    explorerName: 'BscScan Testnet',
    rpcUrls: [
      'https://data-seed-prebsc-1-s1.bnbchain.org:8545',
      'https://bsc-testnet-rpc.publicnode.com',
      'https://data-seed-prebsc-2-s1.bnbchain.org:8545',
      'https://data-seed-prebsc-1-s3.bnbchain.org:8545',
    ],
    color: '#e6a817',
    testnet: true,
  },
};

export const BSC_CHAINS_METADATA = CHAINS_METADATA;

export function getChainColor(chainId?: number): string {
  return (chainId && CHAINS_METADATA[chainId]?.color) || '#94a3b8';
}

export function shortAddress(address?: string | null, prefix = 6, suffix = 4): string {
  if (!address) return '';
  if (address.length <= prefix + suffix + 3) return address;
  return `${address.slice(0, prefix)}...${address.slice(-suffix)}`;
}

export function getExplorerAddressUrl(chainId: number | undefined, address: string): string {
  if (!address) return '';
  const meta = chainId ? CHAINS_METADATA[chainId] : undefined;
  const base = meta?.explorerUrl ?? 'https://etherscan.io';
  return `${base}/address/${address}`;
}

export function getExplorerTxUrl(chainId: number | undefined, txHash: string): string {
  if (!txHash) return '';
  const meta = chainId ? CHAINS_METADATA[chainId] : undefined;
  const base = meta?.explorerUrl ?? 'https://etherscan.io';
  return `${base}/tx/${txHash}`;
}

export function getExplorerName(chainId?: number): string {
  return (chainId && CHAINS_METADATA[chainId]?.explorerName) || 'Block Explorer';
}

export function formatBalance(value?: string | null, decimals = 4): string {
  if (!value) return '0';
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  if (num === 0) return '0';
  if (num < 0.0001) return '< 0.0001';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}
