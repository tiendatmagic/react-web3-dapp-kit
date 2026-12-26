import { useActiveWalletChain, useSwitchActiveWalletChain } from 'thirdweb/react';
import { SUPPORTED_CHAINS, getChainLabel, isTestnetChain } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';
import { AlertTriangle, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/shared/components/Button';

export function NetworkBadge() {
  const activeChain = useActiveWalletChain();
  const switchChain = useSwitchActiveWalletChain();
  const { t } = useI18n();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [switchingId, setSwitchingId] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!activeChain) return null;

  const isSupported = SUPPORTED_CHAINS.some((c) => c.id === activeChain.id);
  const isTestnet = isTestnetChain(activeChain.id);

  async function handleSelectChain(chainId: number) {
    const target = SUPPORTED_CHAINS.find((c) => c.id === chainId);
    if (!target || target.id === activeChain?.id) {
      setOpen(false);
      return;
    }
    try {
      setSwitchingId(chainId);
      await switchChain(target);
      setOpen(false);
    } catch (err) {
      showToast(formatWeb3Error(err, t, 'switch'), 'error');
    } finally {
      setSwitchingId(null);
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant={isSupported ? 'outline' : 'danger-light'}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={getChainLabel(activeChain.id)}
        className="h-10 px-2.5 font-bold sm:px-3"
      >
        {!isSupported ? (
          <AlertTriangle className="h-4 w-4 text-rose-500" strokeWidth={2} />
        ) : (
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: isTestnet ? '#e6a817' : '#10b981' }}
          />
        )}
        <span className="hidden xl:inline">{getChainLabel(activeChain.id)}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" strokeWidth={2} />
      </Button>

      {open && (
        <div className="glass-popover animate-popover-in absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl p-1.5">
          <p className="form-label px-2.5 py-1.5">
            {t('wallet.select_network')}
          </p>
          {SUPPORTED_CHAINS.map((chain) => {
            const active = chain.id === activeChain.id;
            const testnet = isTestnetChain(chain.id);
            return (
              <button
                key={chain.id}
                type="button"
                disabled={switchingId !== null}
                onClick={() => handleSelectChain(chain.id)}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm font-semibold select-none transition-[background-color,opacity] duration-150 ${
                  active
                    ? 'bg-primary/[0.08] text-primary dark:bg-primary/[0.15]'
                    : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: testnet ? '#e6a817' : '#10b981' }}
                  />
                  {getChainLabel(chain.id)}
                </span>
                {switchingId === chain.id ? (
                  <span className="text-xs font-medium text-slate-400">...</span>
                ) : active ? (
                  <span className="text-[11px] font-bold text-primary">
                    {t('wallet.active')}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
