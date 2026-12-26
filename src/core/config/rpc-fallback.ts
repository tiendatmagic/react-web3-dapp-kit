import { RPC_URLS_BY_CHAIN } from '@/core/config/chains.config';

const PER_RPC_TIMEOUT_MS = 4_500;
const COOLDOWN_MS = 60_000;
const RETRYABLE_HTTP_STATUS = new Set([401, 403, 408, 429]);

const failedUntil = new Map<string, number>();
let installed = false;

function isRetryableStatus(status: number): boolean {
  return RETRYABLE_HTTP_STATUS.has(status) || status >= 500;
}

function getOrderedUrls(urls: string[]): string[] {
  const now = Date.now();
  const healthy: string[] = [];
  const cooling: string[] = [];

  for (const url of urls) {
    const until = failedUntil.get(url);
    if (until && until > now) {
      cooling.push(url);
    } else {
      if (until) failedUntil.delete(url);
      healthy.push(url);
    }
  }

  return healthy.length > 0 ? [...healthy, ...cooling] : cooling;
}

function fetchWithTimeout(
  originalFetch: typeof globalThis.fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const parentSignal = init.signal;
  const onParentAbort = () => controller.abort(parentSignal?.reason);

  if (parentSignal) {
    if (parentSignal.aborted) {
      controller.abort(parentSignal.reason);
    } else {
      parentSignal.addEventListener('abort', onParentAbort, { once: true });
    }
  }

  const timer = setTimeout(() => controller.abort('rpc_attempt_timeout'), timeoutMs);

  return originalFetch(url, { ...init, signal: controller.signal }).finally(() => {
    clearTimeout(timer);
    parentSignal?.removeEventListener('abort', onParentAbort);
  });
}

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

const FALLBACK_POOLS = new Map<string, string[]>();
for (const urls of Object.values(RPC_URLS_BY_CHAIN)) {
  if (urls.length > 1 && urls[0]) {
    FALLBACK_POOLS.set(normalizeUrl(urls[0]), urls);
  }
}

function matchFallbackPool(url: string): string[] | null {
  return FALLBACK_POOLS.get(normalizeUrl(url)) ?? null;
}

export function installRpcFallback(): void {
  if (installed || typeof globalThis.fetch !== 'function') return;
  installed = true;

  const originalFetch = globalThis.fetch.bind(globalThis);

  globalThis.fetch = async (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    const method = (init?.method || 'GET').toUpperCase();
    const url = typeof input === 'string' ? input : null;
    const pool = url && method === 'POST' ? matchFallbackPool(url) : null;

    if (!pool || !init) {
      return originalFetch(input, init);
    }

    const candidates = getOrderedUrls(pool);
    let lastError: unknown;
    let lastResponse: Response | null = null;

    for (let i = 0; i < candidates.length; i++) {
      const targetUrl = candidates[i];
      const hasNext = i < candidates.length - 1;

      if (init.signal?.aborted) {
        break;
      }

      try {
        const res = await fetchWithTimeout(originalFetch, targetUrl, init, PER_RPC_TIMEOUT_MS);
        if (res.ok || !isRetryableStatus(res.status) || !hasNext) {
          if (!res.ok && isRetryableStatus(res.status)) {
            failedUntil.set(targetUrl, Date.now() + COOLDOWN_MS);
          }
          return res;
        }

        failedUntil.set(targetUrl, Date.now() + COOLDOWN_MS);
        lastResponse = res;
        console.warn(
          `[RPC Fallback] ${targetUrl} returned HTTP ${res.status}, switching to ${candidates[i + 1]}`,
        );
      } catch (err) {
        lastError = err;
        if (init.signal?.aborted) {
          throw err;
        }
        failedUntil.set(targetUrl, Date.now() + COOLDOWN_MS);
        if (hasNext) {
          console.warn(
            `[RPC Fallback] ${targetUrl} failed, switching to ${candidates[i + 1]}`,
          );
        }
      }
    }

    if (lastResponse) return lastResponse;
    throw lastError ?? new Error('All configured RPC endpoints failed.');
  };
}

export const installBscRpcFallback = installRpcFallback;
