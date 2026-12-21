import axios from 'axios';

const RATE_API_BASE = 'https://rate-api.com/api/v1';
const RATE_API_KEY = import.meta.env.VITE_RATE_API_KEY;

if (!RATE_API_KEY) {
  console.warn('VITE_RATE_API_KEY is not set. Currency rates will not load.');
}

export const rateApi = axios.create({
  baseURL: RATE_API_BASE,
  headers: {
    Authorization: `Bearer ${RATE_API_KEY}`,
  },
  timeout: 10_000,
});
