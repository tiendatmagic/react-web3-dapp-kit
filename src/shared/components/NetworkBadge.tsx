import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Globe } from 'lucide-react';
import { useActiveWalletChain, useSwitchActiveWalletChain } from 'thirdweb/react';
import { SUPPORTED_CHAINS, getChainLabel } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { getChainColor } from '@/core/utils/blockchain.utils';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';
import { Button } from '@/shared/components/Button';

export function NetworkBadge() {
  const activeChain = useActiveWalletChain();
  const switchChain = useSwitchActiveWalletChain();
  const { t } = useI18n();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [switchingId, setSwitchingId] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const switchSeqRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!activeChain) return null;

  const isSupported = SUPPORTED_CHAINS.some((c) => c.id === activeChain.id);

  async function handleSelectChain(chainId: number) {
    const target = SUPPORTED_CHAINS.find((c) => c.id === chainId);
    if (!target || target.id === activeChain?.id) {
      setOpen(false);
      return;
    }
    const seq = ++switchSeqRef.current;
    try {
      setSwitchingId(chainId);
      await switchChain(target);
      if (switchSeqRef.current === seq) {
        setOpen(false);
      }
    } catch (err) {
      if (switchSeqRef.current === seq) {
        showToast(formatWeb3Error(err, t, 'switch'), 'error');
      }
    } finally {
      if (switchSeqRef.current === seq) {
        setSwitchingId(null);
      }
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant={isSupported ? 'outline' : 'danger-light'}
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        title={getChainLabel(activeChain.id)}
        aria-label={getChainLabel(activeChain.id)}
        aria-expanded={open}
        className="h-8 w-8 shrink-0 p-0 min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10"
      >
        {!isSupported ? (
          <AlertTriangle className="h-4 w-4 text-rose-500 min-[380px]:h-4.5 min-[380px]:w-4.5" strokeWidth={2} />
        ) : (
          <Globe className="h-4 w-4 min-[380px]:h-4.5 min-[380px]:w-4.5 sm:h-5 sm:w-5" strokeWidth={2} />
        )}
      </Button>

      {open && (
        <div className="glass-popover animate-popover-in custom-scrollbar overscroll-contain absolute -right-20 z-50 mt-2 max-h-80 w-64 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl p-1.5 sm:right-0">
          <p className="form-label px-2.5 py-1.5">
            {t('wallet.popular_networks')}
          </p>
          <div role="listbox" className="space-y-0.5">
            {SUPPORTED_CHAINS.map((chain) => {
              const active = chain.id === activeChain.id;
              return (
                <button
                  key={chain.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  disabled={switchingId !== null}
                  onClick={() => handleSelectChain(chain.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold select-none transition-[background-color,opacity] duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
                    active
                      ? 'bg-primary/[0.08] font-bold text-primary hover:bg-primary/[0.12] dark:bg-primary/[0.15] dark:hover:bg-primary/[0.2]'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/20"
                      style={{ backgroundColor: getChainColor(chain.id) }}
                    />
                    <span className="truncate">{getChainLabel(chain.id)}</span>
                  </span>
                  {switchingId === chain.id ? (
                    <span className="shrink-0 text-xs font-medium text-slate-400">...</span>
                  ) : active ? (
                    <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                  ) : (
                    <span className="shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                      {chain.id}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
