import {
  bsc as thirdwebBsc,
  bscTestnet as thirdwebBscTestnet,
  defineChain,
  type Chain,
} from 'thirdweb/chains';
import { BSC_CHAINS_METADATA } from '@/core/utils/blockchain.utils';

function buildRpcList(chainId: number, envRpc?: string): string[] {
  const custom = envRpc?.trim();
  const defaults = BSC_CHAINS_METADATA[chainId]?.rpcUrls ?? [];
  return Array.from(new Set(custom ? [custom, ...defaults] : defaults));
}

export const BSC_MAINNET_RPC_URLS = buildRpcList(56, import.meta.env.VITE_BSC_RPC_URL);
export const BSC_TESTNET_RPC_URLS = buildRpcList(97, import.meta.env.VITE_BSC_TESTNET_RPC_URL);

export const bscChain: Chain = defineChain({
  ...thirdwebBsc,
  rpc: BSC_MAINNET_RPC_URLS[0],
});

export const bscTestnetChain: Chain = defineChain({
  ...thirdwebBscTestnet,
  rpc: BSC_TESTNET_RPC_URLS[0],
});

export function getRpcUrlsForChain(chainId?: number): string[] {
  if (chainId === bscChain.id) return BSC_MAINNET_RPC_URLS;
  if (chainId === bscTestnetChain.id) return BSC_TESTNET_RPC_URLS;
  return chainId ? (BSC_CHAINS_METADATA[chainId]?.rpcUrls ?? []) : [];
}

export const ENABLE_TESTNET = import.meta.env.VITE_ENABLE_TESTNET === 'true';

export const SUPPORTED_CHAINS: Chain[] = ENABLE_TESTNET
  ? [bscChain, bscTestnetChain]
  : [bscChain];

export const DEFAULT_CHAIN_ID = Number(
  import.meta.env.VITE_DEFAULT_CHAIN_ID || (ENABLE_TESTNET ? 97 : 56),
);

export const DEFAULT_CHAIN: Chain =
  SUPPORTED_CHAINS.find((chain) => chain.id === DEFAULT_CHAIN_ID) ?? SUPPORTED_CHAINS[0];

export function getConfiguredChain(chainId?: number): Chain | undefined {
  if (!chainId) return undefined;
  return SUPPORTED_CHAINS.find((chain) => chain.id === chainId);
}

export function isSupportedChain(chainId?: number): boolean {
  if (!chainId) return false;
  return SUPPORTED_CHAINS.some((chain) => chain.id === chainId);
}

export function getChainLabel(chainId?: number): string {
  switch (chainId) {
    case bscChain.id:
      return 'BSC Mainnet';
    case bscTestnetChain.id:
      return 'BSC Testnet';
    default:
      return chainId ? `Chain #${chainId}` : 'No network';
  }
}

export function isTestnetChain(chainId?: number): boolean {
  return chainId === bscTestnetChain.id;
}

/**
 * Chainlink AggregatorV3Interface BNB/USD Price Feed addresses (official).
 * - BSC Mainnet (56): 0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE
 * - BSC Testnet (97): 0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526
 */
export const CHAINLINK_BNB_USD_FEEDS: Record<number, `0x${string}`> = {
  [bscChain.id]: '0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE',
  [bscTestnetChain.id]: '0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526',
};
