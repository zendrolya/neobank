import './BurgerButton.scss';

interface BurgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  controls: string;
}

export function BurgerButton({ isOpen, onClick, controls }: BurgerButtonProps) {
  return (
    <button
      type="button"
      className={`burger ${isOpen ? 'burger--open' : ''}`}
      onClick={onClick}
      aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
      aria-expanded={isOpen}
      aria-controls={controls}
    >
      <span className="burger__line" />
      <span className="burger__line" />
      <span className="burger__line" />
    </button>
  );
}
