import { newsApi } from '@/shared/api/newsApi';

export interface NewsArticleDto {
  source: { id: string | null; name: string };
  author: string | null;
  title: string | null;
  description: string | null;
  url: string | null;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface NewsResponse {
  status: 'ok' | 'error';
  totalResults: number;
  articles: NewsArticleDto[];
}

export interface TopHeadlinesParams {
  page: number;
  pageSize: number;
}

export async function fetchTopBusinessHeadlines({
  page,
  pageSize,
}: TopHeadlinesParams): Promise<NewsArticleDto[]> {
  const { data } = await newsApi.get<NewsResponse>('/top-headlines', {
    params: { country: 'us', category: 'business', page, pageSize },
  });

  if (data.status !== 'ok') {
    throw new Error('News API returned error status');
  }

  return data.articles;
}
