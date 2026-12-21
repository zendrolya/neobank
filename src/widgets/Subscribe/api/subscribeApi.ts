import { backendApi } from '@/shared/api/backendApi';

export async function subscribeEmail(email: string): Promise<void> {
  await backendApi.post('/email', { email });
}
