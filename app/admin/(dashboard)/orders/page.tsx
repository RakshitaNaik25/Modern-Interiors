import React from 'react';
import styles from '../admin.module.css';
import { getOrders } from '@/app/actions';

export default async function AdminOrders() {
  const orders = await getOrders();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontWeight: 500, color: 'var(--color-primary)', letterSpacing: '0.02em' }}>Orders Management</h1>
      
      <div className={styles.bentoCard}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr', padding: '1rem', borderBottom: '1px solid var(--border)', fontWeight: 600, color: 'var(--color-primary)' }}>
          <div>Order ID</div>
          <div>Customer</div>
          <div>Date</div>
          <div>Amount</div>
          <div>Transaction ID</div>
          <div>Status</div>
        </div>
        
        <div className={styles.activityList} style={{ marginTop: '1rem' }}>
          {orders.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-gray-500)' }}>No orders found.</div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className={styles.activityItem} style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr 1fr', alignItems: 'center', background: 'transparent' }}>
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
                    backgroundColor: order.status === 'Pending Verification' ? '#fef7e0' : order.status === 'Delivered' ? '#e6f4ea' : '#e8f0fe',
                    color: order.status === 'Pending Verification' ? '#b06000' : order.status === 'Delivered' ? '#137333' : '#1a73e8'
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
