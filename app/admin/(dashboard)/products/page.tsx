import React from 'react';
import { getProducts } from '@/app/actions';
import styles from '../admin.module.css';

export default async function AdminProducts() {
  const products = await getProducts();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontWeight: 500, color: 'var(--color-primary)', letterSpacing: '0.02em' }}>Complete Catalog</h1>
      
      <div className={styles.bentoCard}>
        <div className={styles.activityList}>
          {products.map((product: any) => {
            const primaryImage = product.images.find((img: any) => img.isPrimary)?.imageUrl || product.images[0]?.imageUrl || '';
            
            return (
              <div key={product.id} className={styles.activityItem} style={{ alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {primaryImage ? (
                    <img 
                      src={primaryImage} 
                      alt={product.name} 
                      style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', background: '#f0f0f0' }} 
                    />
                  ) : (
                    <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{color: '#a0aec0', fontSize: '12px'}}>No Img</span>
                    </div>
                  )}
                  <div>
                    <strong style={{ fontSize: '1rem', color: 'var(--color-primary)' }}>{product.name}</strong>
                    <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem', marginTop: '4px' }}>
                      {product.category?.name} • ₹{product.price.toLocaleString()}
                    </p>
                    <p style={{ color: 'var(--color-gray-400)', fontSize: '0.85rem', marginTop: '6px' }}>
                      {product.images.length} Image{product.images.length !== 1 ? 's' : ''} Uploaded
                    </p>
                  </div>
                </div>
                <div style={{ color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live on Site</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
