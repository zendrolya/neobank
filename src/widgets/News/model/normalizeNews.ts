import { stripHtml } from '@/shared/lib/stripHtml';
import type { NewsArticleDto } from '../api/newsApi';

export interface NewsItem {
  url: string;
  title: string;
  imageUrl: string;
  summary: string;
}

const REMOVED_MARKER = '[Removed]';

function toHttpUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:'
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function toNewsItem(article: NewsArticleDto): NewsItem | null {
  const title = (article.title ?? '').trim();
  const summary = stripHtml(article.description);
  const url = toHttpUrl(article.url);
  const imageUrl = toHttpUrl(article.urlToImage);

  if (!url || !imageUrl || !title || !summary) return null;
  if (title === REMOVED_MARKER || summary === REMOVED_MARKER) return null;

  return { url, title, imageUrl, summary };
}

export function isImageLoadable(
  src: string,
  timeoutMs = 8000
): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();

    const finish = (ok: boolean) => {
      window.clearTimeout(timer);
      img.onload = null;
      img.onerror = null;
      resolve(ok);
    };

    const timer = window.setTimeout(() => finish(false), timeoutMs);
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = src;
  });
}
