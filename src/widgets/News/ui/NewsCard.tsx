import type { NewsItem } from '../model/normalizeNews';
import './NewsCard.scss';

const MAX_SUMMARY_LENGTH = 180;

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="news-card">
      <img
        className="news-card__image"
        src={item.imageUrl}
        alt=""
        decoding="async"
        draggable={false}
      />

      <div className="news-card__body">
        <h3 className="news-card__title">
          <a
            className="news-card__link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.title}
            <span className="visually-hidden">(откроется в новой вкладке)</span>
          </a>
        </h3>

        <p className="news-card__text">
          {truncate(item.summary, MAX_SUMMARY_LENGTH)}
        </p>
      </div>
    </article>
  );
}
