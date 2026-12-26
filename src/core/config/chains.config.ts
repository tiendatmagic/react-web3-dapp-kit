import {
  arbitrum as thirdwebArbitrum,
  arbitrumSepolia as thirdwebArbitrumSepolia,
  avalanche as thirdwebAvalanche,
  avalancheFuji as thirdwebAvalancheFuji,
  bsc as thirdwebBsc,
  bscTestnet as thirdwebBscTestnet,
  defineChain,
  ethereum as thirdwebEthereum,
  type Chain,
} from 'thirdweb/chains';
import { CHAINS_METADATA } from '@/core/utils/blockchain.utils';

function buildRpcList(chainId: number, envRpc?: string): string[] {
  const custom = envRpc?.trim();
  const defaults = CHAINS_METADATA[chainId]?.rpcUrls ?? [];
  return Array.from(new Set(custom ? [custom, ...defaults] : defaults));
}

export const ARBITRUM_RPC_URLS = buildRpcList(42161, import.meta.env.VITE_ARBITRUM_RPC_URL);
export const AVALANCHE_RPC_URLS = buildRpcList(43114, import.meta.env.VITE_AVALANCHE_RPC_URL);
export const BSC_MAINNET_RPC_URLS = buildRpcList(56, import.meta.env.VITE_BSC_RPC_URL);
export const ETHEREUM_RPC_URLS = buildRpcList(1, import.meta.env.VITE_ETHEREUM_RPC_URL);
export const ARBITRUM_SEPOLIA_RPC_URLS = buildRpcList(
  421614,
  import.meta.env.VITE_ARBITRUM_SEPOLIA_RPC_URL,
);
export const AVALANCHE_FUJI_RPC_URLS = buildRpcList(
  43113,
  import.meta.env.VITE_AVALANCHE_FUJI_RPC_URL,
);
export const BSC_TESTNET_RPC_URLS = buildRpcList(97, import.meta.env.VITE_BSC_TESTNET_RPC_URL);

export const arbitrumChain: Chain = defineChain({
  ...thirdwebArbitrum,
  rpc: ARBITRUM_RPC_URLS[0],
});

export const avalancheChain: Chain = defineChain({
  ...thirdwebAvalanche,
  rpc: AVALANCHE_RPC_URLS[0],
});

export const bscChain: Chain = defineChain({
  ...thirdwebBsc,
  rpc: BSC_MAINNET_RPC_URLS[0],
});

export const ethereumChain: Chain = defineChain({
  ...thirdwebEthereum,
  rpc: ETHEREUM_RPC_URLS[0],
});

export const arbitrumSepoliaChain: Chain = defineChain({
  ...thirdwebArbitrumSepolia,
  rpc: ARBITRUM_SEPOLIA_RPC_URLS[0],
});

export const avalancheFujiChain: Chain = defineChain({
  ...thirdwebAvalancheFuji,
  rpc: AVALANCHE_FUJI_RPC_URLS[0],
});

export const bscTestnetChain: Chain = defineChain({
  ...thirdwebBscTestnet,
  rpc: BSC_TESTNET_RPC_URLS[0],
});

export const RPC_URLS_BY_CHAIN: Record<number, string[]> = {
  [arbitrumChain.id]: ARBITRUM_RPC_URLS,
  [avalancheChain.id]: AVALANCHE_RPC_URLS,
  [bscChain.id]: BSC_MAINNET_RPC_URLS,
  [ethereumChain.id]: ETHEREUM_RPC_URLS,
  [arbitrumSepoliaChain.id]: ARBITRUM_SEPOLIA_RPC_URLS,
  [avalancheFujiChain.id]: AVALANCHE_FUJI_RPC_URLS,
  [bscTestnetChain.id]: BSC_TESTNET_RPC_URLS,
};

export function getRpcUrlsForChain(chainId?: number): string[] {
  if (!chainId) return [];
  return RPC_URLS_BY_CHAIN[chainId] ?? CHAINS_METADATA[chainId]?.rpcUrls ?? [];
}

export const ENABLE_TESTNET = import.meta.env.VITE_ENABLE_TESTNET === 'true';

export const MAINNET_CHAINS: Chain[] = [
  arbitrumChain,
  avalancheChain,
  bscChain,
  ethereumChain,
];

export const TESTNET_CHAINS: Chain[] = [
  arbitrumSepoliaChain,
  avalancheFujiChain,
  bscTestnetChain,
];

export const SUPPORTED_CHAINS: Chain[] = ENABLE_TESTNET
  ? [...MAINNET_CHAINS, ...TESTNET_CHAINS]
  : MAINNET_CHAINS;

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
  if (!chainId) return 'No network';
  return CHAINS_METADATA[chainId]?.name ?? `Chain #${chainId}`;
}

export function isTestnetChain(chainId?: number): boolean {
  return Boolean(chainId && CHAINS_METADATA[chainId]?.testnet);
}

export const CHAINLINK_BNB_USD_FEEDS: Record<number, `0x${string}`> = {
  [bscChain.id]: '0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE',
  [bscTestnetChain.id]: '0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526',
};
