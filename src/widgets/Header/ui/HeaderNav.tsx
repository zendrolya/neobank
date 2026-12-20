import { Link } from 'react-router-dom';
import { headerLinks } from '../model/headerLinks';
import './HeaderNav.scss';

export function HeaderNav() {
  return (
    <nav className="header-nav" aria-label="Основная навигация">
      <ul className="header-nav__list">
        {headerLinks.map(({ to, label }) => (
          <li key={label} className="header-nav__item">
            <Link to={to} className="header-nav__link">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
