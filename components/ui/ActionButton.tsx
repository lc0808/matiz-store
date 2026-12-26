import type { ComponentProps } from 'react';

export function ActionButton({
  className = '',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      className={`bg-tone-ink text-tone min-h-13 px-7 font-semibold transition-opacity hover:opacity-85 ${className}`}
      {...props}
    />
  );
}
