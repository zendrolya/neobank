import axios from 'axios';

const NEWS_API_BASE = 'https://newsapi.org/v2';
const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

if (!NEWS_API_KEY) {
  console.warn('VITE_NEWS_API_KEY is not set. News will not load.');
}

export const newsApi = axios.create({
  baseURL: NEWS_API_BASE,
  headers: {
    'X-Api-Key': NEWS_API_KEY,
  },
  timeout: 10_000,
});
