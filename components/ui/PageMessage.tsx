import type { ReactNode } from 'react';
import { BackLink } from '@/components/ui/BackLink';

type PageMessageProps = { heading: ReactNode; text: string };

export function PageMessage({ heading, text }: PageMessageProps) {
  return (
    <div className='grid justify-items-start gap-5 px-5 py-16 lg:px-8 lg:py-28'>
      {heading}
      <p className='text-lead max-w-prose text-pretty'>{text}</p>
      <BackLink />
    </div>
  );
}
