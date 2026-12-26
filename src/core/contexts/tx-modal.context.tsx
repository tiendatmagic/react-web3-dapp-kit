import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  X,
  XCircle,
} from 'lucide-react';
import { getChainLabel, isTestnetChain } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  getExplorerName,
  getExplorerTxUrl,
  shortAddress,
} from '@/core/utils/blockchain.utils';
import {
  Button,
  CopyToClipboard,
  Modal,
  buttonClasses,
} from '@/shared/components';

export type TxStatus = 'pending' | 'confirmed' | 'reverted';

export interface TxModalData {
  txHash: string;
  chainId?: number;
  title?: string;
  subtitle?: string;
  amount?: string;
  symbol?: string;
  toAddress?: string;
  status?: TxStatus;
}

interface TxModalContextValue {
  showTxModal: (data: TxModalData) => void;
  updateTxStatus: (txHash: string, status: TxStatus) => void;
  closeTxModal: () => void;
}

const TxModalContext = createContext<TxModalContextValue | undefined>(undefined);

export function TxModalProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [modalData, setModalData] = useState<TxModalData | null>(null);

  const showTxModal = useCallback((data: TxModalData) => {
    setModalData({ ...data, status: data.status ?? 'pending' });
  }, []);

  const updateTxStatus = useCallback((txHash: string, status: TxStatus) => {
    setModalData((prev) =>
      prev && prev.txHash.toLowerCase() === txHash.toLowerCase()
        ? { ...prev, status }
        : prev,
    );
  }, []);

  const closeTxModal = useCallback(() => {
    setModalData(null);
  }, []);

  const explorerName = getExplorerName(modalData?.chainId);
  const explorerUrl = modalData ? getExplorerTxUrl(modalData.chainId, modalData.txHash) : '';
  const testnet = isTestnetChain(modalData?.chainId);

  return (
    <TxModalContext.Provider value={{ showTxModal, updateTxStatus, closeTxModal }}>
      {children}

      <Modal
        open={Boolean(modalData)}
        onClose={closeTxModal}
        size="md"
        showHeader={false}
        title={modalData?.title || t('tx.modal_title')}
      >
        {modalData && (
          <div className="space-y-5">

            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    modalData.status === 'confirmed'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : modalData.status === 'reverted'
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        : 'bg-primary/10 text-primary dark:bg-primary/15'
                  }`}
                >
                  {modalData.status === 'confirmed' ? (
                    <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                  ) : modalData.status === 'reverted' ? (
                    <XCircle className="h-5 w-5" strokeWidth={2} />
                  ) : (
                    <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-extrabold leading-snug break-words text-slate-900 [overflow-wrap:anywhere] dark:text-white">
                    {modalData.title || t('tx.modal_title')}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium break-words text-slate-500 dark:text-slate-400">
                    {modalData.status === 'confirmed'
                      ? t('tx.status_confirmed')
                      : modalData.status === 'reverted'
                        ? t('tx.status_reverted')
                        : modalData.subtitle || t('tx.modal_subtitle')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeTxModal}
                aria-label={t('tx.close')}
                className="btn-close shrink-0"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200/40 bg-slate-100 p-4 dark:border-slate-800/40 dark:bg-slate-950/40">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="form-label">{t('tx.network')}</span>
                <span className="inline-flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: testnet ? '#e6a817' : '#10b981' }}
                  />
                  {getChainLabel(modalData.chainId)}
                </span>
              </div>

              {modalData.amount && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="form-label">{t('tx.amount')}</span>
                  <span className="font-extrabold tabular-nums text-slate-900 dark:text-white">
                    {modalData.amount} {modalData.symbol || 'BNB'}
                  </span>
                </div>
              )}

              {modalData.toAddress && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="form-label">{t('tx.recipient')}</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {shortAddress(modalData.toAddress, 8, 6)}
                  </span>
                </div>
              )}

              <div className="space-y-1.5">
                <span className="form-label">{t('tx.tx_hash')}</span>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/60 bg-white px-3 py-2 dark:border-slate-800/60 dark:bg-slate-900/70">
                  <span className="truncate font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    {shortAddress(modalData.txHash, 12, 10)}
                  </span>
                  <CopyToClipboard
                    text={modalData.txHash}
                    size="sm"
                    title={t('tx.copy_hash')}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={closeTxModal}
                className="w-full sm:w-auto"
              >
                {t('tx.close')}
              </Button>
              <a
                href={explorerUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonClasses({ variant: 'primary', className: 'w-full sm:w-auto' })}
              >
                <ExternalLink className="h-4 w-4" strokeWidth={2} />
                {t('tx.view_explorer', { explorer: explorerName })}
              </a>
            </div>
          </div>
        )}
      </Modal>
    </TxModalContext.Provider>
  );
}

export function useTxModal(): TxModalContextValue {
  const ctx = useContext(TxModalContext);
  if (!ctx) {
    throw new Error('useTxModal must be used within TxModalProvider');
  }
  return ctx;
}
