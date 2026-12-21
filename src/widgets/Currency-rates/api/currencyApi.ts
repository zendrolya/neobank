import { rateApi } from '@/shared/api/rateApi';

export interface LatestRatesResponse {
  success: boolean;
  base: string;
  date: string; // YYYY-MM-DD
  rates: Record<string, number>;
}

export async function fetchLatestRates(
  base = 'USD'
): Promise<LatestRatesResponse> {
  const { data } = await rateApi.get<LatestRatesResponse>('/latest', {
    params: { base },
  });

  if (!data.success) {
    throw new Error('Rate API returned success: false');
  }

  return data;
}
