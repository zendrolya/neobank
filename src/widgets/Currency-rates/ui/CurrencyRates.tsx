import { Link } from 'react-router-dom';
import bankIcon from '@/shared/assets/icons/bank.svg';
import { useCurrencyRates } from '../model/useCurrencyRates';
import './CurrencyRates.scss';

function formatDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}.${month}.${year}`;
}

export function CurrencyRates() {
  const { rates, updatedAt, isLoading, error } = useCurrencyRates();

  return (
    <section className="currency" aria-labelledby="currency-title">
      <div className="currency__header">
        <h3 className="currency__title">Exchange rate in internet bank</h3>
        {updatedAt && (
          <span className="currency__update-info">
            Update every 15 minutes, MSC {formatDate(updatedAt)}
          </span>
        )}
      </div>

      {error && (
        <p className="currency__error" role="alert">
          {error}
        </p>
      )}

      <div className="currency__body">
        <div className="currency__content">
          <h4 className="currency__subtitle">Currency</h4>
          {!isLoading && !error && (
            <ul className="currency__list">
              {rates.map(({ code, rate }) => (
                <li key={code} className="currency__item">
                  <span className="currency__code">{code}:</span>
                  <span className="currency__value">{rate.toFixed(2)}</span>
                </li>
              ))}
            </ul>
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
      <Link to="/" className="currency__link">
        All courses
      </Link>
    </section>
  );
}
