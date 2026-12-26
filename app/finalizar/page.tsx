import type { Metadata } from 'next';
import { Checkout } from '@/components/checkout/Checkout';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { CHECKOUT } from '@/content/site';

export const metadata: Metadata = { title: CHECKOUT.title };

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main id='conteudo'>
        <Checkout />
      </main>
    </>
  );
}
