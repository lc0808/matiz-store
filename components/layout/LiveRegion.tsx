'use client';

import { useAnnouncement } from '@/hooks/useAnnouncement';

export function LiveRegion() {
  const { id, text } = useAnnouncement();

  return (
    <div aria-live='polite' className='sr-only'>
      <p key={id}>{text}</p>
    </div>
  );
}
