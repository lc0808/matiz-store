import type { ComponentProps } from 'react';

export function RoundButton({
  className = '',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type='button'
      className={`press bg-tone hover:bg-tone-ink hover:text-tone grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-current ${className}`}
      {...props}
    />
  );
}
