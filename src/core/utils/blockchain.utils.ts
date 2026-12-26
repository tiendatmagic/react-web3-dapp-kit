export interface ChainMetadata {
  name: string;
  chainId: number;
  explorerUrl: string;
  explorerName: string;
  rpcUrls: string[];
  color: string;
}

export const BSC_CHAINS_METADATA: Record<number, ChainMetadata> = {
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
    color: '#E6A817',
  },
};

export function shortAddress(address?: string | null, prefix = 6, suffix = 4): string {
  if (!address) return '';
  if (address.length <= prefix + suffix + 3) return address;
  return `${address.slice(0, prefix)}...${address.slice(-suffix)}`;
}

export function getExplorerAddressUrl(chainId: number | undefined, address: string): string {
  if (!address) return '';
  const meta = chainId ? BSC_CHAINS_METADATA[chainId] : undefined;
  const base = meta?.explorerUrl ?? 'https://bscscan.com';
  return `${base}/address/${address}`;
}

export function getExplorerTxUrl(chainId: number | undefined, txHash: string): string {
  if (!txHash) return '';
  const meta = chainId ? BSC_CHAINS_METADATA[chainId] : undefined;
  const base = meta?.explorerUrl ?? 'https://bscscan.com';
  return `${base}/tx/${txHash}`;
}

export function getExplorerName(chainId?: number): string {
  return (chainId && BSC_CHAINS_METADATA[chainId]?.explorerName) || 'BscScan';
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
