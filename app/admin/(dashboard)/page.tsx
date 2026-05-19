import React from 'react';
import { getProducts, checkDbStatus } from '@/app/actions';
import styles from '../admin.module.css';
import AddProductForm from './AddProductForm';

export default async function AdminDashboard() {
  const [products, dbStatus] = await Promise.all([
    getProducts(),
    checkDbStatus(),
  ]);

  const recentProducts = products.slice(0, 5);

  return (
    <div>
      {/* Header + DB Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: '#1C2B2D', fontSize: '1.5rem' }}>
            Overview
          </h1>
          <p style={{ color: '#9A9288', fontSize: '0.9rem' }}>
            Live snapshot of your store performance.
          </p>
        </div>

        {/* DB Status Indicator */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.6rem',
          background: dbStatus.connected ? 'rgba(92,139,110,0.1)' : 'rgba(200,169,126,0.12)',
          border: `1px solid ${dbStatus.connected ? 'rgba(92,139,110,0.3)' : 'rgba(200,169,126,0.4)'}`,
          borderRadius: '50px', padding: '0.5rem 1rem', fontSize: '0.82rem', fontWeight: 600,
        }}>
          <span style={{
            width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
            background: dbStatus.connected ? '#5C8B6E' : '#C8A97E',
            boxShadow: dbStatus.connected ? '0 0 0 3px rgba(92,139,110,0.2)' : '0 0 0 3px rgba(200,169,126,0.2)',
          }} />
          <span style={{ color: dbStatus.connected ? '#3D6B52' : '#a07840' }}>
            {dbStatus.connected ? `PostgreSQL Connected · ${dbStatus.latencyMs}ms` : 'No DB · Running on JSON'}
          </span>
          <span style={{
            background: dbStatus.connected ? '#5C8B6E' : '#C8A97E',
            color: '#fff', fontSize: '0.68rem', padding: '0.15rem 0.55rem',
            borderRadius: '50px', fontWeight: 700, textTransform: 'uppercase',
          }}>
            {dbStatus.connected ? 'Live' : 'Local'}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.bentoGrid}>
        <div className={`${styles.bentoCard} ${styles.statCard}`}>
          <div className={styles.statIconWrap} style={{ background: 'rgba(92,139,110,0.12)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C8B6E" strokeWidth="2"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
          <div className={styles.statTitle}>Total Products</div>
          <div className={styles.statValue}>{products.length}</div>
          <div className={styles.statDelta}>↑ 3 added this week</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard}`}>
          <div className={styles.statIconWrap} style={{ background: 'rgba(200,169,126,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A97E" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </div>
          <div className={styles.statTitle}>Orders</div>
          <div className={styles.statValue}>18</div>
          <div className={styles.statDelta}>↑ 5 this month</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard}`}>
          <div className={styles.statIconWrap} style={{ background: 'rgba(92,139,110,0.12)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C8B6E" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div className={styles.statTitle}>Inquiries</div>
          <div className={styles.statValue}>24</div>
          <div className={styles.statDelta}>↑ 8 this week</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard}`}>
          <div className={styles.statIconWrap} style={{ background: 'rgba(28,43,45,0.06)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C2B2D" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </div>
          <div className={styles.statTitle}>Page Views</div>
          <div className={styles.statValue}>1,204</div>
          <div className={styles.statDelta}>↑ 12% vs last week</div>
        </div>
      </div>

      {/* Lower Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '1.25rem' }}>
        
      {/* Add Product Form */}
        <AddProductForm />

        {/* Live Catalog + Recent Inquiries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div className={styles.bentoCard}>
            <h3>Live Catalog <span style={{ color: '#9A9288', fontWeight: 400, fontSize: '0.9rem' }}>({products.length} items)</span></h3>
            <div className={styles.activityList}>
              {recentProducts.map((product: any) => {
                const primaryImage = product.images.find((img: any) => img.isPrimary)?.imageUrl || product.images[0]?.imageUrl || '';
                return (
                  <div key={product.id} className={styles.activityItem}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      {primaryImage ? (
                        <img 
                          src={primaryImage} 
                          alt={product.name} 
                          style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0, background: '#f0f0f0' }} 
                        />
                      ) : (
                        <div style={{ width: '44px', height: '44px', borderRadius: '8px', flexShrink: 0, background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           <span style={{color: '#a0aec0', fontSize: '10px'}}>No Img</span>
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1C2B2D' }}>{product.name}</div>
                        <div style={{ color: '#9A9288', fontSize: '0.8rem', marginTop: '2px' }}>
                          {product.category?.name} · ₹{product.price?.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <span className={`${styles.statusBadge} ${styles.statusActive}`}>Active</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.bentoCard}>
            <h3>Recent Inquiries</h3>
            <div className={styles.activityList}>
              {[
                { name: 'Ravi Kumar', msg: 'Interested in modular kitchen pricing', time: '2h ago', status: styles.statusActive },
                { name: 'Priya S.', msg: 'Wants wallpaper samples for office', time: '5h ago', status: styles.statusPending },
                { name: 'Anil Joshi', msg: 'Requesting quote for Viento B-70 blinds', time: 'Yesterday', status: styles.statusDelivered },
              ].map((inq, i) => (
                <div key={i} className={styles.activityItem}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1C2B2D' }}>{inq.name}</div>
                    <div style={{ color: '#9A9288', fontSize: '0.82rem', marginTop: '2px' }}>{inq.msg}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '1rem' }}>
                    <div style={{ color: '#9A9288', fontSize: '0.75rem', marginBottom: '4px' }}>{inq.time}</div>
                    <span className={`${styles.statusBadge} ${inq.status}`}>
                      {inq.status === styles.statusActive ? 'New' : inq.status === styles.statusPending ? 'Pending' : 'Resolved'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
