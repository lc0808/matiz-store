type ArrowProps = { direction: 'previous' | 'next' };

export function Arrow({ direction }: ArrowProps) {
  return (
    <svg
      viewBox='0 0 24 24'
      aria-hidden='true'
      className={`size-5 fill-none stroke-current stroke-2 ${direction === 'previous' ? '-scale-x-100' : ''}`}
    >
      <path d='M4 12h15M13 6l6 6-6 6' />
    </svg>
  );
}
