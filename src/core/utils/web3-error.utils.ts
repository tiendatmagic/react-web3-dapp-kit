export type Web3ErrorContext = 'tx' | 'sign' | 'switch';

export function formatWeb3Error(
  err: unknown,
  t: (key: string, params?: Record<string, string | number>) => string,
  context: Web3ErrorContext = 'tx',
): string {
  const errObj = err as { code?: number | string; message?: string; shortMessage?: string } | null;
  const rawMessage = (errObj?.shortMessage || errObj?.message || String(err ?? '')).trim();
  const lower = rawMessage.toLowerCase();
  const code = errObj?.code;

  if (
    code === 4001 ||
    code === 'ACTION_REJECTED' ||
    lower.includes('user rejected') ||
    lower.includes('user denied') ||
    lower.includes('rejected the request') ||
    lower.includes('cancelled')
  ) {
    return t('web3_errors.user_rejected');
  }

  if (
    lower.includes('insufficient funds') ||
    lower.includes('exceeds balance') ||
    lower.includes('insufficient balance')
  ) {
    return t('web3_errors.insufficient_funds');
  }

  if (lower.includes('reverted') || lower.includes('execution reverted')) {
    return t('web3_errors.reverted');
  }

  if (
    code === 4902 ||
    lower.includes('unrecognized chain') ||
    lower.includes('no routable chain') ||
    lower.includes('unsupported chain') ||
    lower.includes('chain not added')
  ) {
    return t('web3_errors.chain_not_supported');
  }

  if (
    lower.includes('network error') ||
    lower.includes('failed to fetch') ||
    lower.includes('timeout') ||
    lower.includes('rpc')
  ) {
    return t('web3_errors.network_error');
  }

  if (rawMessage.length > 0 && rawMessage.length <= 160) {
    return rawMessage;
  }

  if (context === 'sign') {
    return t('web3_errors.sign_failed');
  }
  if (context === 'switch') {
    return t('web3_errors.switch_network_failed');
  }
  return t('web3_errors.tx_failed');
}
