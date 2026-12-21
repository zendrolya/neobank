import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchLatestRates, type LatestRatesResponse } from '../api/currencyApi';

const TARGET_CURRENCIES = ['USD', 'CNY', 'CHF', 'EUR', 'JPY', 'TRY'] as const;
const UPDATE_INTERVAL = 15 * 60 * 1000; // 15 минут

export interface CurrencyRate {
  code: string;
  rate: number;
}

interface UseCurrencyRatesResult {
  rates: CurrencyRate[];
  updatedAt: string | null;
  isLoading: boolean;
  error: string | null;
}

export function useCurrencyRates(): UseCurrencyRatesResult {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const load = useCallback(async () => {
    try {
      const data: LatestRatesResponse = await fetchLatestRates('USD');
      const rubRate = data.rates.RUB;

      if (!rubRate) {
        throw new Error('RUB rate not available');
      }

      const list: CurrencyRate[] = TARGET_CURRENCIES.filter(
        (code) => code === 'USD' || data.rates[code]
      ).map((code) => ({
        code,
        rate: code === 'USD' ? rubRate : rubRate / data.rates[code],
      }));

      if (!cancelledRef.current) {
        setRates(list);
        setUpdatedAt(data.date);
        setError(null);
      }
    } catch (err) {
      if (!cancelledRef.current) {
        setError(`The courses could not be loaded: ${err}`);
      }
    } finally {
      if (!cancelledRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    cancelledRef.current = false;
    load();
    const intervalId = setInterval(load, UPDATE_INTERVAL);

    return () => {
      cancelledRef.current = true;
      clearInterval(intervalId);
    };
  }, [load]);

  return { rates, updatedAt, isLoading, error };
}
