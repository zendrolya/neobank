import './BurgerButton.scss';

interface BurgerButtonProps {
  className?: string;
  isOpen: boolean;
  onClick: () => void;
  controls: string;
}

export function BurgerButton({
  className,
  isOpen,
  onClick,
  controls,
}: BurgerButtonProps) {
  return (
    <button
      type="button"
      className={`${className} burger ${isOpen ? 'burger--open' : ''}`}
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
