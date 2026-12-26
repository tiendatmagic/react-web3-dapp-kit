import type {} from 'vite/client';

declare global {
  interface ImportMetaEnv {
    readonly VITE_THIRDWEB_CLIENT_ID: string;
    readonly VITE_ENABLE_TESTNET: string;
    readonly VITE_DEFAULT_CHAIN_ID: string;
    readonly VITE_ARBITRUM_RPC_URL?: string;
    readonly VITE_AVALANCHE_RPC_URL?: string;
    readonly VITE_BSC_RPC_URL?: string;
    readonly VITE_ETHEREUM_RPC_URL?: string;
    readonly VITE_ARBITRUM_SEPOLIA_RPC_URL?: string;
    readonly VITE_AVALANCHE_FUJI_RPC_URL?: string;
    readonly VITE_BSC_TESTNET_RPC_URL?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
