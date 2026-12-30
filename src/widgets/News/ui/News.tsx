import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { Loader } from '@/shared/ui/Loader';
import { useNews } from '../model/useNews';
import { calculateSliderMetrics } from '../model/sliderGeometry';
import { NewsCard } from './NewsCard';
import { ArrowIcon } from './ArrowIcon';
import './News.scss';

const SWIPE_THRESHOLD = 50;

export function News() {
  const { items, isLoading, hasError } = useNews();
  const [requestedOffset, setRequestedOffset] = useState(0);
  const [metrics, setMetrics] = useState({
    viewportWidth: 0,
    cardWidth: 0,
    gap: 0,
  });
  const touchStartX = useRef<number | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const firstSlide = track.querySelector<HTMLElement>('.news__slide');
      const viewportWidth = viewport.clientWidth;
      const cardWidth = firstSlide?.offsetWidth ?? 0;
      const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;

      setMetrics({ viewportWidth, cardWidth, gap });
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    if (track) ro.observe(track);

    return () => ro.disconnect();
  }, [items.length]);

  const { step, maxOffset } = useMemo(
    () =>
      calculateSliderMetrics(
        metrics.viewportWidth,
        metrics.cardWidth,
        metrics.gap,
        items.length
      ),
    [metrics, items.length]
  );

  const offset = Math.min(requestedOffset, maxOffset);
  const canPrev = offset > 0;
  const canNext = offset < maxOffset;

  const goPrev = () => {
    if (step <= 0) return;
    setRequestedOffset(Math.max(0, Math.ceil(offset / step) - 1) * step);
  };

  const goNext = () => {
    if (step <= 0) return;
    setRequestedOffset(
      Math.min(maxOffset, (Math.floor(offset / step) + 1) * step)
    );
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start === null) return;

    const diff = start - e.changedTouches[0].clientX;
    if (diff > SWIPE_THRESHOLD) goNext();
    else if (diff < -SWIPE_THRESHOLD) goPrev();
  };

  return (
    <section className="news" aria-labelledby="news-title">
      <h2 className="news__title" id="news-title">
        Current news from the world of finance
      </h2>
      <p className="news__subtitle">
        We update the news feed every 15 minutes. You can learn more by clicking
        on the news you are interested in.
      </p>

      {isLoading && <Loader label="Загрузка новостей…" />}

      {!isLoading && hasError && items.length === 0 && (
        <p className="news__error" role="alert">
          Не удалось загрузить новости. Попробуйте позже.
        </p>
      )}

      {!isLoading && items.length > 0 && (
        <div
          className="news__slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="Лента новостей"
        >
          {hasError && (
            <p className="news__notice" role="status">
              Не удалось обновить новости. Показаны последние загруженные.
            </p>
          )}

          <div
            className="news__viewport"
            ref={viewportRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <ul
              className="news__track"
              ref={trackRef}
              style={{ transform: `translateX(-${offset}px)` }}
            >
              {items.map((item) => (
                <li key={item.url} className="news__slide">
                  <NewsCard item={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="news__buttons">
            <button
              type="button"
              className="news__button news__button--prev"
              onClick={goPrev}
              disabled={!canPrev}
              aria-label="Предыдущая новость"
            >
              <ArrowIcon direction="left" className="news__button-icon" />
            </button>
            <button
              type="button"
              className="news__button news__button--next"
              onClick={goNext}
              disabled={!canNext}
              aria-label="Следующая новость"
            >
              <ArrowIcon direction="right" className="news__button-icon" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
