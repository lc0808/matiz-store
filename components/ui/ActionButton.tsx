import type { ComponentProps } from 'react';

export function ActionButton({
  className = '',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      className={`press bg-tone-ink text-tone min-h-13 rounded-full px-7 font-semibold hover:opacity-90 ${className}`}
      {...props}
    />
  );
}
