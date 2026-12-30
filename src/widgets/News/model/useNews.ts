import { useEffect, useState } from 'react';
import { fetchTopBusinessHeadlines } from '../api/newsApi';
import { isImageLoadable, toNewsItem, type NewsItem } from './normalizeNews';

const MIN_ITEMS = 20;
const PAGE_SIZE = 100;
const MAX_PAGES = 2;
const IMAGE_BATCH_SIZE = 6;
const REFRESH_INTERVAL_MS = 15 * 60 * 1000;
const CACHE_KEY = 'news-cache-v2';

interface CacheEntry {
  items: NewsItem[];
  savedAt: number;
}

interface NewsState {
  items: NewsItem[];
  isLoading: boolean;
  hasError: boolean;
}

let inFlight: Promise<NewsItem[]> | null = null;

async function loadNews(): Promise<NewsItem[]> {
  const result: NewsItem[] = [];
  const seenUrls = new Set<string>();

  for (let page = 1; page <= MAX_PAGES && result.length < MIN_ITEMS; page++) {
    const articles = await fetchTopBusinessHeadlines({
      page,
      pageSize: PAGE_SIZE,
    });

    const candidates: NewsItem[] = [];
    for (const article of articles) {
      const item = toNewsItem(article);
      if (item && !seenUrls.has(item.url)) {
        seenUrls.add(item.url);
        candidates.push(item);
      }
    }

    for (
      let i = 0;
      i < candidates.length && result.length < MIN_ITEMS;
      i += IMAGE_BATCH_SIZE
    ) {
      const batch = candidates.slice(i, i + IMAGE_BATCH_SIZE);
      const loadable = await Promise.all(
        batch.map((item) => isImageLoadable(item.imageUrl))
      );

      batch.forEach((item, idx) => {
        if (loadable[idx] && result.length < MIN_ITEMS) {
          result.push(item);
        }
      });
    }

    if (articles.length < PAGE_SIZE) break;
  }

  if (result.length < MIN_ITEMS) {
    console.warn(`[news] only ${result.length} displayable articles`);
  }
  if (result.length === 0) {
    throw new Error('No displayable news');
  }

  return result;
}

function getNews(): Promise<NewsItem[]> {
  inFlight ??= loadNews().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

function readCache(): CacheEntry | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as CacheEntry) : null;
  } catch {
    return null;
  }
}

function writeCache(items: NewsItem[]): void {
  try {
    const entry: CacheEntry = { items, savedAt: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // localStorage недоступен: работаем без кэша
  }
}

export function useNews(): NewsState {
  const [state, setState] = useState<NewsState>(() => {
    const cached = readCache();
    const isFresh =
      cached !== null && Date.now() - cached.savedAt < REFRESH_INTERVAL_MS;

    return {
      items: cached?.items ?? [],
      isLoading: !isFresh,
      hasError: false,
    };
  });

  useEffect(() => {
    let cancelled = false;
    let timerId: number | undefined;

    const schedule = (delay: number) => {
      if (!cancelled) {
        timerId = window.setTimeout(refresh, delay);
      }
    };

    const refresh = async (): Promise<void> => {
      try {
        const items = await getNews();
        if (cancelled) return;

        writeCache(items);
        setState({ items, isLoading: false, hasError: false });
      } catch (error) {
        if (cancelled) return;

        console.error('[news]', error);
        const cachedItems = readCache()?.items ?? [];
        setState((prev) => ({
          items: prev.items.length > 0 ? prev.items : cachedItems,
          isLoading: false,
          hasError: true,
        }));
      } finally {
        schedule(REFRESH_INTERVAL_MS);
      }
    };

    const cached = readCache();
    const age = cached ? Date.now() - cached.savedAt : Infinity;

    if (age < REFRESH_INTERVAL_MS) {
      schedule(REFRESH_INTERVAL_MS - age);
    } else {
      void refresh();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  return state;
}
