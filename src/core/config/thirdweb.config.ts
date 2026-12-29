import { createThirdwebClient } from 'thirdweb';
import { createWallet, inAppWallet, type Wallet } from 'thirdweb/wallets';

const rawClientId = (import.meta.env.VITE_THIRDWEB_CLIENT_ID as string | undefined)?.trim() ?? '';

export const isThirdwebConfigured =
  rawClientId.length > 0 && rawClientId !== 'your_thirdweb_client_id_here';

export const thirdwebClient = createThirdwebClient({
  clientId: isThirdwebConfigured ? rawClientId : '00000000000000000000000000000000',
  config: {
    rpc: {
      fetch: {

        requestTimeoutMs: 15_000,
      },
    },
  },
});

export const supportedWallets: Wallet[] = [
  createWallet('io.metamask'),
  createWallet('com.trustwallet.app'),
  createWallet('com.binance.wallet'),
  createWallet('com.bitget.web3'),
  createWallet('com.okex.wallet'),
  inAppWallet({
    auth: {
      options: ['google', 'github', 'facebook', 'telegram', 'apple', 'x'],
      mode: 'redirect',
    },
  }),
];
