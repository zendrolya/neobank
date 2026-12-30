import { Link } from 'react-router-dom';
import bankIcon from '@/shared/assets/icons/bank.svg';
import {
  DEFAULT_CURRENCIES,
  useCurrencyRates,
} from '../model/useCurrencyRates';
import './CurrencyRates.scss';

const rateFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const updateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

function RatesSkeleton() {
  return (
    <ul
      className="currency__list"
      aria-busy="true"
      aria-label="Loading currency rates"
    >
      {DEFAULT_CURRENCIES.map((code) => (
        <li key={code} className="currency__item">
          <span className="currency__skeleton currency__skeleton--code" />
          <span className="currency__skeleton currency__skeleton--value" />
        </li>
      ))}
    </ul>
  );
}

export function CurrencyRates() {
  const { rates, rateDate, isLoading, hasError, missingCodes } =
    useCurrencyRates();

  const hasRates = rates.length > 0;
  const displayDate = rateDate ? new Date(rateDate) : new Date();

  return (
    <section
      className="currency"
      aria-labelledby="currency-title"
      aria-busy={isLoading}
    >
      <div className="currency__header">
        <h3 className="currency__title" id="currency-title">
          Exchange rate in internet bank
        </h3>

        <span className="currency__update-info">
          Update every 15 minutes, MSC {updateTimeFormatter.format(displayDate)}
        </span>
      </div>

      <div className="currency__body">
        <div className="currency__content">
          <h4 className="currency__subtitle">Currency</h4>

          {isLoading && <RatesSkeleton />}

          {!isLoading && !hasRates && hasError && (
            <p className="currency__error" role="alert">
              Currency rates could not be loaded. Please try again later.
            </p>
          )}

          {!isLoading && hasRates && (
            <>
              <ul className="currency__list">
                {rates.map(({ code, rate }) => (
                  <li key={code} className="currency__item">
                    <span className="currency__code">{code}:</span>
                    <span className="currency__value">
                      {rateFormatter.format(rate)}
                    </span>
                  </li>
                ))}
              </ul>

              {hasError && (
                <p className="currency__notice" role="status">
                  Failed to refresh rates. Showing the latest available data.
                </p>
              )}

              {missingCodes.length > 0 && (
                <p className="currency__notice" role="status">
                  No data for: {missingCodes.join(', ')}
                </p>
              )}
            </>
          )}
        </div>

        <div className="currency__icon-wrapper" aria-hidden="true">
          <img
            className="currency__icon"
            src={bankIcon}
            alt="Bank icon"
            loading="lazy"
            draggable={false}
          />
        </div>
      </div>
      <Link to="#" className="currency__link">
        All courses
      </Link>
    </section>
  );
}
