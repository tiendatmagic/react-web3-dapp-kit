import {
  arbitrumChain,
  avalancheChain,
  bscChain,
  bscTestnetChain,
  ethereumChain,
} from '@/core/config/chains.config';

export interface WalletSupportedToken {
  address: string;
  name: string;
  symbol: string;
  icon?: string;
}

export const SUPPORTED_WALLET_TOKENS: Record<number, WalletSupportedToken[]> = {
  [ethereumChain.id]: [
    {
      address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
      name: 'Tether USD',
      symbol: 'USDT',
    },
    {
      address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
      name: 'USD Coin',
      symbol: 'USDC',
    },
    {
      address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
      name: 'Wrapped Ether',
      symbol: 'WETH',
    },
  ],
  [arbitrumChain.id]: [
    {
      address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
      name: 'Tether USD',
      symbol: 'USDT',
    },
    {
      address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
      name: 'USD Coin',
      symbol: 'USDC',
    },
    {
      address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
      name: 'Wrapped Ether',
      symbol: 'WETH',
    },
  ],
  [avalancheChain.id]: [
    {
      address: '0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7',
      name: 'Tether USD',
      symbol: 'USDT',
    },
    {
      address: '0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E',
      name: 'USD Coin',
      symbol: 'USDC',
    },
    {
      address: '0xB31f66AA3C1e785363F0875A1B74E27b85FD66c7',
      name: 'Wrapped AVAX',
      symbol: 'WAVAX',
    },
  ],
  [bscChain.id]: [
    {
      address: '0x55d398326f99059fF775485246999027B3197955',
      name: 'Tether USD',
      symbol: 'USDT',
    },
    {
      address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
      name: 'USD Coin',
      symbol: 'USDC',
    },
    {
      address: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
      name: 'Wrapped BNB',
      symbol: 'WBNB',
    },
  ],
  [bscTestnetChain.id]: [
    {
      address: '0x337610d27c682E347C9cD60BD4b3b107C9d34dDd',
      name: 'Tether USD',
      symbol: 'USDT',
    },
    {
      address: '0x64544969ed7EBf5f083679233325356EbE738930',
      name: 'USD Coin',
      symbol: 'USDC',
    },
    {
      address: '0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd',
      name: 'Wrapped BNB',
      symbol: 'WBNB',
    },
  ],
};
