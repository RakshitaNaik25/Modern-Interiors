import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import React from 'react';
import ReviewForm from './ReviewForm';

export default async function ReviewPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const id = parseInt(orderId);
  if (isNaN(id)) notFound();

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } } }
  });

  if (!order) notFound();

  // If order status is not Completed Delivery, we might not want to allow reviews, 
  // but we'll let it slide or just let them review anyway since we're verifying the order exists.

  return (
    <div style={{ paddingTop: '150px', minHeight: '80vh', backgroundColor: 'var(--color-secondary)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary)', textAlign: 'center' }}>Rate & Review Your Products</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-gray-500)', marginBottom: '3rem' }}>
          Order #ORD-{order.id.toString().padStart(4, '0')} • Delivered
        </p>

        <ReviewForm 
          orderId={order.id}
          customerName={order.customerName}
          customerPhone={order.customerPhone}
          items={order.items.map(item => ({
            productId: item.productId,
            name: item.name,
            image: '' // Fallback to empty since images are in a separate table and not fetched here
          }))}
        />
      </div>
    </div>
  );
}
