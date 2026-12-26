import { useCallback, useEffect, useState } from 'react';
import { getContract, readContract } from 'thirdweb';
import {
  CHAINLINK_BNB_USD_FEEDS,
  DEFAULT_CHAIN,
  getConfiguredChain,
} from '@/core/config/chains.config';
import { thirdwebClient } from '@/core/config/thirdweb.config';

const LATEST_ROUND_DATA_ABI =
  'function latestRoundData() view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound)';
const DECIMALS_ABI = 'function decimals() view returns (uint8)';

const REFRESH_INTERVAL_MS = 30_000;

export interface BnbUsdPriceState {

  priceUsd: number | null;

  updatedAt: number | null;

  source: 'chainlink' | 'fallback';
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useBnbUsdPrice(preferredChainId?: number): BnbUsdPriceState {
  const [priceUsd, setPriceUsd] = useState<number | null>(null);
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [source, setSource] = useState<'chainlink' | 'fallback'>('fallback');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const resolvedChain =
    getConfiguredChain(preferredChainId) ??
    getConfiguredChain(DEFAULT_CHAIN.id) ??
    DEFAULT_CHAIN;
  const feedAddress = CHAINLINK_BNB_USD_FEEDS[resolvedChain.id];

  const fetchPrice = useCallback(async () => {
    if (!feedAddress) {
      setError('No Chainlink feed configured for this chain');
      setSource('fallback');
      setIsLoading(false);
      return;
    }

    try {
      const feedContract = getContract({
        client: thirdwebClient,
        chain: resolvedChain,
        address: feedAddress,
      });

      const [decimals, roundData] = await Promise.all([
        readContract({ contract: feedContract, method: DECIMALS_ABI }),
        readContract({ contract: feedContract, method: LATEST_ROUND_DATA_ABI }),
      ]);

      const answer = roundData[1];
      const roundUpdatedAt = roundData[3];

      if (answer <= 0n) {
        throw new Error('Invalid oracle price');
      }

      const divisor = 10 ** Number(decimals);
      const parsedPrice = Number(answer) / divisor;

      if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
        throw new Error('Invalid parsed oracle price');
      }

      setPriceUsd(parsedPrice);
      setUpdatedAt(Number(roundUpdatedAt));
      setSource('chainlink');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to read Chainlink feed');
      setSource((prev) => (prev === 'chainlink' ? prev : 'fallback'));
    } finally {
      setIsLoading(false);
    }
  }, [feedAddress, resolvedChain]);

  useEffect(() => {
    let active = true;

    const run = async () => {
      if (!active) return;
      await fetchPrice();
    };

    void run();
    const timer = window.setInterval(() => {
      void run();
    }, REFRESH_INTERVAL_MS);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [fetchPrice]);

  return {
    priceUsd,
    updatedAt,
    source,
    isLoading,
    error,
    refresh: () => {
      setIsLoading(true);
      void fetchPrice();
    },
  };
}
