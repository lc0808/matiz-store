import { SiteHeader } from '@/components/layout/SiteHeader';
import { PageMessage } from '@/components/ui/PageMessage';
import { NOT_FOUND } from '@/content/site';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id='conteudo' className='bg-mist'>
        <PageMessage
          heading={
            <h1 className='condensed text-product'>{NOT_FOUND.title}</h1>
          }
          text={NOT_FOUND.text}
        />
      </main>
    </>
  );
}
