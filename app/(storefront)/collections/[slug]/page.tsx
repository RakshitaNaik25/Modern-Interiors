import React from 'react';
import { getCategoryBySlug, getProducts } from '@/app/actions';
import CategoryClient from './CategoryClient';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  
  if (!category) {
    notFound();
  }

  const products = await getProducts(category.id);

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh', background: '#fcfaf7' }}>
      <CategoryClient 
        categoryName={category.name} 
        products={products.map(p => ({
          ...p,
          id: String(p.id),
          image: p.images.find(img => img.isPrimary)?.imageUrl || p.images[0]?.imageUrl || ''
        }))} 
      />
    </main>
  );
}
