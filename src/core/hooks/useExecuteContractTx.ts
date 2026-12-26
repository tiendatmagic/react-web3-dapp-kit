import { useCallback, useRef, useState } from 'react';
import {
  sendTransaction,
  waitForReceipt,
  type PreparedTransaction,
} from 'thirdweb';
import type { Chain } from 'thirdweb/chains';
import {
  useActiveAccount,
  useActiveWalletChain,
  useInvalidateBalances,
  useSwitchActiveWalletChain,
} from 'thirdweb/react';
import { DEFAULT_CHAIN, getConfiguredChain } from '@/core/config/chains.config';
import { thirdwebClient } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { useTxModal } from '@/core/contexts/tx-modal.context';
import { getExplorerName, getExplorerTxUrl } from '@/core/utils/blockchain.utils';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';

export type TransactionReceipt = Awaited<ReturnType<typeof waitForReceipt>>;

const TX_TOAST_DURATION_MS = 5000;

export interface ExecuteTxOptions {

  chain?: Chain;
  title?: string;
  subtitle?: string;
  amount?: string;
  symbol?: string;
  toAddress?: string;
  showModal?: boolean;
  onSubmitted?: (txHash: string) => void;

  onSuccess?: (receipt: TransactionReceipt) => void;

  onError?: (err: unknown) => void;
}

export interface ExecuteSignOptions {

  silentSuccessToast?: boolean;
  onSuccess?: (signature: string) => void;
  onError?: (err: unknown) => void;
}

export function useExecuteContractTx() {
  const account = useActiveAccount();
  const activeChain = useActiveWalletChain();
  const invalidateBalances = useInvalidateBalances();
  const switchChain = useSwitchActiveWalletChain();
  const { t } = useI18n();
  const { showToast, updateToast } = useToast();
  const { showTxModal, updateTxStatus } = useTxModal();
  const [isPending, setIsPending] = useState(false);
  const inFlightRef = useRef(false);

  const executeTx = useCallback(
    async (
      transactionOrFn:
        | PreparedTransaction
        | (() => PreparedTransaction | Promise<PreparedTransaction>),
      options?: ExecuteTxOptions,
    ): Promise<string> => {
      if (inFlightRef.current) {
        return '';
      }

      try {
        if (!account) {
          throw new Error(t('web3_errors.wallet_not_connected'));
        }

        inFlightRef.current = true;
        setIsPending(true);

        const requestedChain = options?.chain ?? getConfiguredChain(activeChain?.id) ?? DEFAULT_CHAIN;
        const targetChain = getConfiguredChain(requestedChain.id) ?? requestedChain;

        if (activeChain?.id !== targetChain.id) {
          await switchChain(targetChain);
        }

        const transaction =
          typeof transactionOrFn === 'function' ? await transactionOrFn() : transactionOrFn;

        const { transactionHash } = await sendTransaction({
          transaction,
          account,
        });

        inFlightRef.current = false;
        setIsPending(false);

        const explorerUrl = getExplorerTxUrl(targetChain.id, transactionHash);
        const explorerLabel = t('tx.view_explorer', {
          explorer: getExplorerName(targetChain.id),
        });
        const pendingMessage = options?.title
          ? `${options.title} · ${t('tx.status_pending')}`
          : t('tx.toast_submitted');

        const toastId = showToast(pendingMessage, 'pending', TX_TOAST_DURATION_MS, {
          txHash: transactionHash,
          explorerUrl,
          explorerLabel,
          persistent: false,
        });

        if (options?.showModal) {
          showTxModal({
            txHash: transactionHash,
            chainId: targetChain.id,
            title: options.title,
            subtitle: options.subtitle,
            amount: options.amount,
            symbol: options.symbol,
            toAddress: options.toAddress,
            status: 'pending',
          });
        }

        options?.onSubmitted?.(transactionHash);

        waitForReceipt({
          client: thirdwebClient,
          chain: targetChain,
          transactionHash,
        })
          .then((receipt) => {
            if (receipt.status === 'success') {
              invalidateBalances({ chainId: targetChain.id });
              updateTxStatus(transactionHash, 'confirmed');
              const confirmedMessage = options?.title
                ? `${options.title} · ${t('tx.status_confirmed')}`
                : t('tx.toast_confirmed');
              updateToast(toastId, {
                type: 'success',
                message: confirmedMessage,
                persistent: false,
                duration: TX_TOAST_DURATION_MS,
                txHash: transactionHash,
                explorerUrl,
                explorerLabel,
              });
              options?.onSuccess?.(receipt);
            } else {
              updateTxStatus(transactionHash, 'reverted');
              const revertErr = new Error(t('web3_errors.reverted'));
              updateToast(toastId, {
                type: 'error',
                message: t('tx.toast_failed', { reason: revertErr.message }),
                persistent: false,
                duration: TX_TOAST_DURATION_MS,
                txHash: transactionHash,
                explorerUrl,
                explorerLabel,
              });
              options?.onError?.(revertErr);
            }
          })
          .catch((waitErr: unknown) => {
            // Lỗi RPC/timeout khi chờ confirm KHÔNG đồng nghĩa giao dịch fail on-chain
            console.warn('[useExecuteContractTx] Background waitForReceipt error:', waitErr);
            updateToast(toastId, {
              type: 'warning',
              message: t('tx.toast_confirm_timeout'),
              persistent: false,
              duration: TX_TOAST_DURATION_MS,
              txHash: transactionHash,
              explorerUrl,
              explorerLabel,
            });
          });

        return transactionHash;
      } catch (err) {
        inFlightRef.current = false;
        setIsPending(false);
        const message = formatWeb3Error(err, t, 'tx');
        showToast(message, 'error');
        options?.onError?.(err);
        throw err;
      }
    },
    [account, activeChain?.id, invalidateBalances, showToast, showTxModal, switchChain, t, updateToast, updateTxStatus],
  );

  const executeSign = useCallback(
    async (message: string, options?: ExecuteSignOptions): Promise<string> => {
      if (inFlightRef.current) {
        return '';
      }

      try {
        if (!account) {
          throw new Error(t('web3_errors.wallet_not_connected'));
        }

        inFlightRef.current = true;
        setIsPending(true);
        const signature = await account.signMessage({ message });
        inFlightRef.current = false;
        setIsPending(false);

        if (!options?.silentSuccessToast) {
          showToast(t('tx.toast_signed'), 'success');
        }
        options?.onSuccess?.(signature);
        return signature;
      } catch (err) {
        inFlightRef.current = false;
        setIsPending(false);
        const messageErr = formatWeb3Error(err, t, 'sign');
        showToast(messageErr, 'error');
        options?.onError?.(err);
        throw err;
      }
    },
    [account, showToast, t],
  );

  return {
    executeTx,
    executeSign,
    isPending,
  };
}
