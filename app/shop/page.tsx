import type { Metadata } from 'next';
import { ShopPage } from '@/components/storefront';
export const metadata: Metadata = { title: 'Shop phones, gadgets and accessories', description: 'Browse the TIMS TECH product catalogue.' };
export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) { const params = await searchParams; return <ShopPage initialCategory={params.category || ''}/>; }
