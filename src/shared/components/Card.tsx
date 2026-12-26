import type { HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({
  interactive = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`${interactive ? 'app-card-interactive' : 'app-card'} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
