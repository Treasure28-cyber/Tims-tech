import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductPage } from '@/components/storefront';
import { products } from '@/lib/data';
export function generateStaticParams() { return products.map(product => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const product = products.find(item => item.slug === slug); return { title: product?.name || 'Product', description: product?.description }; }
export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const product = products.find(item => item.slug === slug); if (!product) notFound(); return <ProductPage product={product}/>; }
