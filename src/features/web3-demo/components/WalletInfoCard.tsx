import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  useActiveAccount,
  useActiveWallet,
  useActiveWalletChain,
  useSwitchActiveWalletChain,
  useWalletBalance,
} from 'thirdweb/react';
import {
  DEFAULT_CHAIN,
  SUPPORTED_CHAINS,
  bscChain,
  bscTestnetChain,
  getChainLabel,
  getConfiguredChain,
} from '@/core/config/chains.config';
import { thirdwebClient } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { useBnbUsdPrice } from '@/core/hooks/useBnbUsdPrice';
import {
  formatBalance,
  getChainColor,
  getExplorerAddressUrl,
  getExplorerName,
  shortAddress,
} from '@/core/utils/blockchain.utils';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';
import {
  Button,
  Card,
  CopyToClipboard,
  Skeleton,
  buttonClasses,
} from '@/shared/components';

function formatWalletProvider(walletId?: string, socialLabel = 'Social / In-App Wallet'): string {
  if (!walletId) return '—';
  if (walletId === 'inApp') return socialLabel;
  return walletId;
}

export function WalletInfoCard() {
  const account = useActiveAccount();
  const activeWallet = useActiveWallet();
  const activeChain = useActiveWalletChain();
  const switchChain = useSwitchActiveWalletChain();
  const { t } = useI18n();
  const { showToast } = useToast();
  const [switchingChainId, setSwitchingChainId] = useState<number | null>(null);

  const configuredChain = getConfiguredChain(activeChain?.id) ?? DEFAULT_CHAIN;
  const { data: balance, isLoading: isBalanceLoading } = useWalletBalance({
    client: thirdwebClient,
    chain: configuredChain,
    address: account?.address,
  });
  const { priceUsd } = useBnbUsdPrice(configuredChain.id);

  if (!account) return null;

  const isBscChain = configuredChain.id === bscChain.id || configuredChain.id === bscTestnetChain.id;
  const explorerUrl = getExplorerAddressUrl(configuredChain.id, account.address);
  const explorerName = getExplorerName(configuredChain.id);
  const nativeSymbol = balance?.symbol ?? configuredChain.nativeCurrency?.symbol ?? 'ETH';
  const balanceNumber = balance ? Number(balance.displayValue) : 0;
  const usdValue =
    isBscChain && priceUsd !== null && Number.isFinite(balanceNumber)
      ? (balanceNumber * priceUsd).toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : null;

  async function handleSwitchChain(chainId: number) {
    const target = SUPPORTED_CHAINS.find((c) => c.id === chainId);
    if (!target || target.id === activeChain?.id) return;
    try {
      setSwitchingChainId(chainId);
      await switchChain(target);
    } catch (err) {
      showToast(formatWeb3Error(err, t, 'switch'), 'error');
    } finally {
      setSwitchingChainId(null);
    }
  }

  return (
    <div className="space-y-5">
      <Card className="space-y-5">
        <div className="space-y-1">
          <span className="form-label">{t('web3_demo.balance_label')}</span>
          {isBalanceLoading ? (
            <Skeleton className="mt-1 h-9 w-44 rounded-lg" />
          ) : (
            <div className="text-3xl font-black tabular-nums text-primary">
              {formatBalance(balance?.displayValue, 6)} {nativeSymbol}
            </div>
          )}
          {usdValue && !isBalanceLoading && (
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('web3_demo.usd_estimate', { value: usdValue })}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <span className="form-label">{t('web3_demo.address_label')}</span>
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/60 bg-slate-100/70 px-3 py-2.5 dark:border-slate-800/60 dark:bg-slate-950/40">
            <span className="truncate font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
              {shortAddress(account.address, 10, 8)}
            </span>
            <div className="flex shrink-0 items-center gap-1">
              <CopyToClipboard
                text={account.address}
                size="sm"
                title={t('wallet.copy_address')}
              />
              <a
                href={explorerUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={t('wallet.view_on', { explorer: explorerName })}
                className={buttonClasses({ variant: 'ghost', size: 'icon-sm' })}
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <span className="form-label">{t('web3_demo.network_label')}</span>
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: getChainColor(activeChain?.id),
                }}
              />
              <span className="truncate text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {getChainLabel(activeChain?.id)}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="form-label">{t('web3_demo.wallet_type_label')}</span>
            <span className="block truncate text-sm font-extrabold text-slate-800 dark:text-slate-100">
              {formatWalletProvider(activeWallet?.id, t('wallet.social_wallet'))}
            </span>
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <span className="form-label">{t('web3_demo.switch_network_title')}</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SUPPORTED_CHAINS.map((chain) => {
            const active = chain.id === activeChain?.id;
            return (
              <Button
                key={chain.id}
                variant={active ? 'secondary' : 'outline'}
                loading={switchingChainId === chain.id}
                disabled={switchingChainId !== null}
                onClick={() => void handleSwitchChain(chain.id)}
                className="w-full justify-start"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: getChainColor(chain.id) }}
                />
                <span className="truncate">{getChainLabel(chain.id)}</span>
              </Button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
