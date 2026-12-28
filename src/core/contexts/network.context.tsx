import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Chain } from 'thirdweb/chains';
import {
  useActiveAccount,
  useActiveWalletChain,
  useSwitchActiveWalletChain,
} from 'thirdweb/react';
import {
  DEFAULT_CHAIN,
  getConfiguredChain,
  isSupportedChain,
} from '@/core/config/chains.config';

const DEFAULT_STORAGE_KEY = 'web3_selected_chain_id';

function readStoredChainId(storageKey: string): number | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return undefined;
    const parsed = Number(raw);
    return isSupportedChain(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function writeStoredChainId(storageKey: string, chainId: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, String(chainId));
  } catch {
    return;
  }
}

interface NetworkContextValue {
  selectedChain: Chain;
  displayChainId: number;
  isWalletConnected: boolean;
  isSupported: boolean;
  selectChain: (chainId: number) => Promise<void>;
}

const NetworkContext = createContext<NetworkContextValue | null>(null);

export function NetworkProvider({
  children,
  storageKey = DEFAULT_STORAGE_KEY,
}: {
  children: ReactNode;
  storageKey?: string;
}) {
  const account = useActiveAccount();
  const walletChain = useActiveWalletChain();
  const switchActiveWalletChain = useSwitchActiveWalletChain();

  const [preferredChainId, setPreferredChainId] = useState<number>(
    () => readStoredChainId(storageKey) ?? DEFAULT_CHAIN.id,
  );

  useEffect(() => {
    const walletChainId = walletChain?.id;
    if (walletChainId && isSupportedChain(walletChainId)) {
      setPreferredChainId(walletChainId);
      writeStoredChainId(storageKey, walletChainId);
    }
  }, [storageKey, walletChain?.id]);

  const selectedChain = useMemo<Chain>(
    () =>
      getConfiguredChain(walletChain?.id) ??
      getConfiguredChain(preferredChainId) ??
      DEFAULT_CHAIN,
    [walletChain?.id, preferredChainId],
  );

  const displayChainId = walletChain?.id ?? selectedChain.id;
  const isWalletConnected = Boolean(account && walletChain);
  const isSupported = isSupportedChain(displayChainId);

  const selectChain = useCallback(
    async (chainId: number) => {
      const target = getConfiguredChain(chainId);
      if (!target) return;

      if (isWalletConnected && walletChain) {
        if (walletChain.id !== target.id) {
          await switchActiveWalletChain(target);
        }
        setPreferredChainId(target.id);
        writeStoredChainId(storageKey, target.id);
        return;
      }

      setPreferredChainId(target.id);
      writeStoredChainId(storageKey, target.id);
    },
    [isWalletConnected, storageKey, walletChain, switchActiveWalletChain],
  );

  const value = useMemo<NetworkContextValue>(
    () => ({
      selectedChain,
      displayChainId,
      isWalletConnected,
      isSupported,
      selectChain,
    }),
    [selectedChain, displayChainId, isWalletConnected, isSupported, selectChain],
  );

  return (
    <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>
  );
}

export function useNetwork(): NetworkContextValue {
  const context = useContext(NetworkContext);
  if (!context) {
    throw new Error('useNetwork must be used within NetworkProvider');
  }
  return context;
}
