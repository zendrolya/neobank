import { Button } from '@/shared/ui/Button';
import { Link } from 'react-router-dom';
import { useMobileMenu } from '../model/useMobileMenu';
import { BurgerButton } from './BurgerButton';
import { MobileMenu } from './MobileMenu';
import { HeaderNav } from './HeaderNav';
import './Header.scss';

export function Header() {
  const { isOpen, toggle, close } = useMobileMenu();
  const menuId = 'mobile-menu';

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        NeoBank
      </Link>

      <HeaderNav />

      <Button variant="primary" size="md" className="header__cta">
        Online Bank
      </Button>

      <span className="header__burger">
        <BurgerButton isOpen={isOpen} onClick={toggle} controls={menuId} />
      </span>

      <MobileMenu id={menuId} isOpen={isOpen} onClose={close} />
    </header>
  );
}
