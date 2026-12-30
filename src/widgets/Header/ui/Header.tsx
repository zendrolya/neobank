import { Link } from 'react-router-dom';
import { useId } from 'react';
import { Button } from '@/shared/ui/Button';
import { useMobileMenu } from '../model/useMobileMenu';
import { BurgerButton } from './BurgerButton';
import { MobileMenu } from './MobileMenu';
import { HeaderNav } from './HeaderNav';
import './Header.scss';

export function Header() {
  const { isOpen, toggle, close } = useMobileMenu();
  const menuId = useId();

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        NeoBank
      </Link>

      <HeaderNav />

      <Button variant="primary" size="md" className="header__cta">
        Online Bank
      </Button>

      <BurgerButton
        className="header__burger"
        isOpen={isOpen}
        onClick={toggle}
        controls={menuId}
      />

      {isOpen && <MobileMenu id={menuId} onClose={close} />}
    </header>
  );
}
