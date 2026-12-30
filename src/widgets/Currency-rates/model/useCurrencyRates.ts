import { useEffect, useState } from 'react';
import { fetchLatestRates } from '../api/currencyApi';

export const DEFAULT_CURRENCIES = [
  'USD',
  'CNY',
  'CHF',
  'EUR',
  'JPY',
  'TRY',
] as const;
const BASE_CURRENCY = 'RUB';
const UPDATE_INTERVAL = 15 * 60 * 1000; // 15 минут

export interface CurrencyRate {
  code: string;
  rate: number; // рублей за 1 ед. валюты
}

export interface CurrencyRatesState {
  rates: CurrencyRate[];
  rateDate: string | null;
  isLoading: boolean;
  hasError: boolean;
  missingCodes: string[];
}

const INITIAL_STATE: CurrencyRatesState = {
  rates: [],
  rateDate: null,
  isLoading: true,
  hasError: false,
  missingCodes: [],
};

export function toRubRates(
  codes: readonly string[],
  unitsPerRub: Record<string, number>
): { rates: CurrencyRate[]; missingCodes: string[] } {
  const rates: CurrencyRate[] = [];
  const missingCodes: string[] = [];

  for (const code of codes) {
    const value = unitsPerRub[code];

    if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
      rates.push({ code, rate: 1 / value });
    } else {
      missingCodes.push(code);
    }
  }

  return { rates, missingCodes };
}

export function useCurrencyRates(
  currencies: readonly string[] = DEFAULT_CURRENCIES
): CurrencyRatesState {
  const codesKey = currencies.join(',');
  const [state, setState] = useState<CurrencyRatesState>(INITIAL_STATE);

  useEffect(() => {
    const codes = codesKey ? codesKey.split(',') : [];

    if (codes.length === 0) {
      setState({ ...INITIAL_STATE, isLoading: false });
      return;
    }

    const controller = new AbortController();
    let timerId: number | undefined;

    setState(INITIAL_STATE);

    const load = async (): Promise<void> => {
      setState((prev) => ({ ...prev, isLoading: prev.rates.length === 0 }));

      try {
        const data = await fetchLatestRates(
          codes,
          BASE_CURRENCY,
          controller.signal
        );
        const { rates, missingCodes } = toRubRates(codes, data.rates);

        if (rates.length === 0) {
          throw new Error('No requested currencies in response');
        }

        setState({
          rates,
          rateDate: data.date,
          isLoading: false,
          hasError: false,
          missingCodes,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error('[currency-rates]', error);
        setState((prev) => ({ ...prev, isLoading: false, hasError: true }));
      } finally {
        if (!controller.signal.aborted) {
          timerId = window.setTimeout(() => void load(), UPDATE_INTERVAL);
        }
      }
    };

    void load();

    return () => {
      controller.abort();
      window.clearTimeout(timerId);
    };
  }, [codesKey]);

  return state;
}
