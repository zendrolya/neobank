import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui/Button';
import { useEffect } from 'react';
import { headerLinks } from '../model/headerLinks';
import './MobileMenu.scss';

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ id, isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
