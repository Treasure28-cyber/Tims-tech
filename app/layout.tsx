import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/store-provider';
import { Header, Footer, WhatsApp } from '@/components/site-shell';

export const metadata: Metadata = {
  title: { default: 'TIMS TECH | Your One-Stop Tech Solution', template: '%s | TIMS TECH' },
  description: 'Shop smartphones, gadgets and accessories, and find trusted phone repairs and software services with TIMS TECH.',
  openGraph: { title: 'TIMS TECH | Your One-Stop Tech Solution', description: 'Buy, fix, upgrade and more with TIMS TECH.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider><Header />{children}<Footer /><WhatsApp /></StoreProvider></body></html>;
}
