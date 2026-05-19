import React from 'react';
import { getProductById } from '@/app/actions';
import { notFound } from 'next/navigation';
import ProductClient from './ProductClient';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(parseInt(id));

  if (!product) {
    notFound();
  }

  // Transform product data for Client Component if needed
  const clientProduct = {
    ...product,
    id: String(product.id),
    category: product.category.name,
    image: product.images.find(img => img.isPrimary)?.imageUrl || product.images[0]?.imageUrl || '',
    allImages: product.images.map(img => img.imageUrl)
  };

  return (
    <main style={{ background: '#fcfaf7' }}>
      <ProductClient product={clientProduct} />
    </main>
  );
}
