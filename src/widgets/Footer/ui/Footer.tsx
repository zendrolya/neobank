import { Link } from 'react-router-dom';
import './Footer.scss';
import logo from '@/shared/assets/images/logo.svg';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wrapper">
        <div className="footer__top">
          <img
            src={logo}
            className="footer__logo"
            alt="Neoflex"
            loading="lazy"
          ></img>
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
          <li className="footer__item">
            <Link to="#" className="footer__link">
              About bank
            </Link>
          </li>
          <li className="footer__item">
            <Link to="#" className="footer__link">
              Ask a Question
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Quality of service
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Requisites
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Press center
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Bank career
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Investors
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Analytics
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Business and processes
            </Link>
          </li>

          <li className="footer__item">
            <Link to="#" className="footer__link">
              Compliance and business ethics
            </Link>
          </li>
        </ul>
        <hr className="footer__line"></hr>
        <div className="footer__disclaimer">
          We use cookies to personalize our services and improve the user
          experience of our website. Cookies are small files containing
          information about previous visits to a website. If you do not want to
          use cookies, please change your browser settings
        </div>
      </div>
    </footer>
  );
}
