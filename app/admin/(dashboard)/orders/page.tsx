import React from 'react';
import styles from '../admin.module.css';
import { getOrders, updateOrderStatus } from '@/app/actions';
import Link from 'next/link';

export default async function AdminOrders() {
  const orders = await getOrders();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontWeight: 500, color: 'var(--color-primary)', letterSpacing: '0.02em' }}>Orders Management</h1>
      
      <div className={styles.bentoCard}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr 2fr', padding: '1rem', borderBottom: '1px solid var(--border)', fontWeight: 600, color: 'var(--color-primary)' }}>
          <div>Order ID</div>
          <div>Customer</div>
          <div>Date</div>
          <div>Amount</div>
          <div>Transaction ID</div>
          <div>Status</div>
          <div>Actions</div>
        </div>
        
        <div className={styles.activityList} style={{ marginTop: '1rem' }}>
          {orders.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-gray-500)' }}>No orders found.</div>
          ) : (
            orders.map((order) => {
              const confirmMsg = `Hello ${order.customerName}, your Modern Interiors order #ORD-${order.id.toString().padStart(4, '0')} has been confirmed. Your product will be delivered soon. For help contact +91 9019843559.`;
              const confirmWhatsappUrl = `https://wa.me/91${order.customerPhone}?text=${encodeURIComponent(confirmMsg)}`;

              // TODO: replace URL with production URL
              const reviewLink = `http://localhost:3000/review/${order.id}`;
              const reviewMsg = `Hello ${order.customerName}, your Modern Interiors order #ORD-${order.id.toString().padStart(4, '0')} has been delivered. Please review your product here: ${reviewLink}`;
              const reviewWhatsappUrl = `https://wa.me/91${order.customerPhone}?text=${encodeURIComponent(reviewMsg)}`;

              return (
                <div key={order.id} className={styles.activityItem} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr 2fr', alignItems: 'center', background: 'transparent' }}>
                  <div style={{ color: 'var(--color-gray-500)', fontWeight: 500 }}>ORD-{order.id.toString().padStart(4, '0')}</div>
                  <div style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                    {order.customerName}
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', fontWeight: 'normal' }}>{order.customerPhone}</div>
                  </div>
                  <div style={{ color: 'var(--color-gray-500)' }}>{new Date(order.createdAt).toLocaleDateString()}</div>
                  <div style={{ color: 'var(--color-primary)' }}>₹{order.totalAmount.toLocaleString('en-IN')}</div>
                  <div style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem', wordBreak: 'break-all', paddingRight: '1rem' }}>{order.razorpayPaymentId || '-'}</div>
                  <div>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '50px', 
                      fontSize: '0.85rem', 
                      fontWeight: 600,
                      backgroundColor: order.status === 'Pending Verification' ? '#fef7e0' : order.status === 'Completed Delivery' ? '#e6f4ea' : '#e8f0fe',
                      color: order.status === 'Pending Verification' ? '#b06000' : order.status === 'Completed Delivery' ? '#137333' : '#1a73e8'
                    }}>
                      {order.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {order.status === 'Pending Verification' && (
                      <form action={updateOrderStatus}>
                        <input type="hidden" name="orderId" value={order.id} />
                        <input type="hidden" name="status" value="Confirmed Order" />
                        <button type="submit" style={{ padding: '0.2rem 0.5rem', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Confirm</button>
                      </form>
                    )}
                    {order.status === 'Confirmed Order' && (
                      <>
                        <form action={updateOrderStatus}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <input type="hidden" name="status" value="Completed Delivery" />
                          <button type="submit" style={{ padding: '0.2rem 0.5rem', backgroundColor: '#137333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Mark Delivered</button>
                        </form>
                        <a href={confirmWhatsappUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '0.2rem 0.5rem', backgroundColor: '#25D366', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.8rem' }}>WhatsApp Confirm</a>
                      </>
                    )}
                    {order.status === 'Completed Delivery' && (
                      <a href={reviewWhatsappUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '0.2rem 0.5rem', backgroundColor: '#25D366', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.8rem' }}>Ask Review</a>
                    )}
                    <Link href={`/orders/${order.id}/invoice`} style={{ padding: '0.2rem 0.5rem', backgroundColor: '#555', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.8rem' }}>
                      Invoice
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
