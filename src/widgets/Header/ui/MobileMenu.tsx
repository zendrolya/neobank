import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/shared/ui/Button';
import { headerLinks } from '../model/headerLinks';
import './MobileMenu.scss';

interface MobileMenuProps {
  id: string;
  onClose: () => void;
}

export function MobileMenu({ id, onClose }: MobileMenuProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      id={id}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Мобильное меню"
    >
      <nav className="mobile-menu__nav" aria-label="Основная навигация">
        <ul className="mobile-menu__list">
          {headerLinks.map(({ to, label }) => (
            <li key={label} className="mobile-menu__item">
              <Link to={to} className="mobile-menu__link" onClick={onClose}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Button variant="primary" size="md" fullWidth onClick={onClose}>
        Online Bank
      </Button>
    </div>
  );
}
