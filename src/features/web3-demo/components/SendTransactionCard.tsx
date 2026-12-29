import { useState, type FormEvent } from 'react';
import { ExternalLink, Send } from 'lucide-react';
import { prepareTransaction, toWei } from 'thirdweb';
import { useActiveWalletChain } from 'thirdweb/react';
import { DEFAULT_CHAIN, getConfiguredChain } from '@/core/config/chains.config';
import { thirdwebClient } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTxModal, type TxStatus } from '@/core/contexts/tx-modal.context';
import { useExecuteContractTx } from '@/core/hooks/useExecuteContractTx';
import {
  getExplorerName,
  getExplorerTxUrl,
  normalizeEvmAddress,
  shortAddress,
} from '@/core/utils/blockchain.utils';
import {
  Alert,
  Button,
  Card,
  CopyToClipboard,
  Input,
  buttonClasses,
} from '@/shared/components';

export function SendTransactionCard() {
  const { t } = useI18n();
  const activeChain = useActiveWalletChain();
  const { executeTx, isPending } = useExecuteContractTx();
  const { showTxModal } = useTxModal();

  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [lastTxMeta, setLastTxMeta] = useState<{
    chainId: number;
    to: string;
    amount: string;
    status: TxStatus;
  } | null>(null);

  const targetChain = getConfiguredChain(activeChain?.id) ?? DEFAULT_CHAIN;
  const nativeSymbol = targetChain.nativeCurrency?.symbol ?? 'BNB';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const normalizedRecipient = normalizeEvmAddress(recipient, { allowZero: false });
    const trimmedAmount = amount.trim();
    const parsedAmount = Number(trimmedAmount);

    if (!normalizedRecipient) {
      setError(t('web3_demo.invalid_address'));
      return;
    }

    if (!trimmedAmount || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError(t('web3_demo.invalid_amount'));
      return;
    }

    try {
      const txHash = await executeTx(
        () =>
          prepareTransaction({
            client: thirdwebClient,
            chain: targetChain,
            to: normalizedRecipient,
            value: toWei(trimmedAmount),
          }),
        {
          chain: targetChain,
          title: t('web3_demo.send_title'),
          amount: trimmedAmount,
          symbol: nativeSymbol,
          toAddress: normalizedRecipient,
          onSubmitted: (hash) => {
            setLastTxHash(hash);
            setLastTxMeta({
              chainId: targetChain.id,
              to: normalizedRecipient,
              amount: trimmedAmount,
              status: 'pending',
            });
          },
          onSuccess: () => {
            setLastTxMeta((prev) => (prev ? { ...prev, status: 'confirmed' } : prev));
          },
          onError: () => {
            setLastTxMeta((prev) =>
              prev && prev.status === 'pending' ? { ...prev, status: 'reverted' } : prev,
            );
          },
        },
      );

      if (txHash) {
        setAmount('');
      }
    } catch {

    }
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15">
          <Send className="h-5 w-5" strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            {t('web3_demo.send_title')}
          </h3>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('web3_demo.send_subtitle')}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={t('web3_demo.recipient_label')}
          placeholder={t('web3_demo.recipient_placeholder')}
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="font-mono"
        />

        <Input
          label={t('web3_demo.amount_label', { symbol: nativeSymbol })}
          placeholder={t('web3_demo.amount_placeholder')}
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {error && (
          <Alert type="error" variant="accent" size="sm">
            {error}
          </Alert>
        )}

        <Button type="submit" variant="primary" loading={isPending} className="w-full">
          <Send className="h-4 w-4" strokeWidth={2} />
          {isPending
            ? t('web3_demo.sending_btn')
            : t('web3_demo.send_btn', { symbol: nativeSymbol })}
        </Button>
      </form>

      {lastTxHash && lastTxMeta && (
        <div className="space-y-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              {t('web3_demo.last_tx_title')}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                showTxModal({
                  txHash: lastTxHash,
                  chainId: lastTxMeta.chainId,
                  title: t('web3_demo.send_title'),
                  amount: lastTxMeta.amount,
                  symbol: nativeSymbol,
                  toAddress: lastTxMeta.to,
                  status: lastTxMeta.status,
                })
              }
            >
              {t('web3_demo.open_modal_btn')}
            </Button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
              {shortAddress(lastTxHash, 12, 10)}
            </span>
            <div className="flex shrink-0 items-center gap-1">
              <CopyToClipboard text={lastTxHash} size="sm" title={t('tx.copy_hash')} />
              <a
                href={getExplorerTxUrl(lastTxMeta.chainId, lastTxHash)}
                target="_blank"
                rel="noreferrer"
                aria-label={t('tx.view_explorer', {
                  explorer: getExplorerName(lastTxMeta.chainId),
                })}
                className={buttonClasses({ variant: 'ghost', size: 'icon-sm' })}
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
