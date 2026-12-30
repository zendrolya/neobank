import { Link } from 'react-router-dom';
import { footerLinks } from '../model/footerLinks';
import logo from '@/shared/assets/images/logo.svg';
import './Footer.scss';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wrapper">
        <div className="footer__top">
          <Link to="/" aria-label="Neoflex - на главную">
            <img
              src={logo}
              className="footer__logo"
              alt=""
              loading="lazy"
              draggable={false}
            />
          </Link>
          <address className="address">
            <a href="tel:+74959842513" className="address__number">
              +7 (495) 984 25 13
            </a>
            <a href="mailto:info@neoflex.ru" className="address__email">
              info@neoflex.ru
            </a>
          </address>
        </div>
        <ul className="footer__list">
          {footerLinks.map(({ to, label }) => (
            <li key={label} className="footer__item">
              <Link to={to} className="footer__link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <hr className="footer__line"></hr>
        <p className="footer__disclaimer">
          We use cookies to personalize our services and improve the user
          experience of our website. Cookies are small files containing
          information about previous visits to a website. If you do not want to
          use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  );
}
