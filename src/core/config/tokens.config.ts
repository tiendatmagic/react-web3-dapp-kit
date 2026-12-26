import { bscChain, bscTestnetChain } from '@/core/config/chains.config';

export interface WalletSupportedToken {
  address: string;
  name: string;
  symbol: string;
  icon?: string;
}

export const SUPPORTED_WALLET_TOKENS: Record<number, WalletSupportedToken[]> = {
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
