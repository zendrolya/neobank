interface ArrowIconProps {
  direction: 'left' | 'right';
  className?: string;
}

export function ArrowIcon({ direction, className }: ArrowIconProps) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {direction === 'left' ? (
        <path
          d="M24.6211 16.0928H9.4632V23.4842C9.4632 23.6773 9.21671 23.7583 9.10219 23.6028L0.621094 12.0928L9.10219 0.582718C9.21671 0.427292 9.4632 0.508295 9.4632 0.701357V8.09277H24.6211"
          stroke="currentColor"
        />
      ) : (
        <path
          d="M0 8.09277H15.1579V0.701357C15.1579 0.508295 15.4044 0.427291 15.5189 0.582717L24 12.0928L15.5189 23.6028C15.4044 23.7583 15.1579 23.6773 15.1579 23.4842V16.0928H0"
          stroke="currentColor"
        />
      )}
    </svg>
  );
}
