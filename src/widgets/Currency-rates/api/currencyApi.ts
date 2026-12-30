import { rateApi } from '@/shared/api/rateApi';

export interface LatestRatesResponse {
  success: boolean;
  base: string;
  date: string; // YYYY-MM-DD
  rates: Record<string, number>; // Сколько ед. валюты в 1 base
}

export async function fetchLatestRates(
  currencies: readonly string[],
  base: string,
  signal?: AbortSignal
): Promise<LatestRatesResponse> {
  const { data } = await rateApi.get<LatestRatesResponse>('/latest', {
    params: {
      base,
      symbols: currencies.join(','),
    },
    signal,
  });

  if (!data.success) {
    throw new Error('Rate API returned success: false');
  }

  return data;
}
