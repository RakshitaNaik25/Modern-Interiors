import React from 'react';
import { getInquiries } from '@/app/actions';
import { formatDistanceToNow } from 'date-fns';
import { ExternalLink, User, Mail, Phone, MessageSquare } from 'lucide-react';
import styles from '../../admin.module.css';

export default async function InquiriesPage() {
  const inquiries = await getInquiries();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontWeight: 500, color: 'var(--color-primary)', letterSpacing: '0.02em' }}>
        Customer Inquiries
      </h1>

      <div className={styles.bentoCard}>
        {inquiries.length === 0 ? (
          <div style={{ padding: '4rem', textAlign: 'center', color: '#9A9288' }}>
            <MessageSquare size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
            <p>No inquiries found yet.</p>
          </div>
        ) : (
          <div className={styles.activityList}>
            {inquiries.map((inq) => (
              <div key={inq.id} className={styles.activityItem} style={{ padding: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: 600, fontSize: '1.1rem', color: '#1C2B2D' }}>{inq.name}</div>
                    <span className={`${styles.statusBadge} ${inq.status === 'New' ? styles.statusActive : styles.statusPending}`}>
                      {inq.status}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9A9288', fontSize: '0.85rem' }}>
                      <Mail size={14} /> {inq.email || 'N/A'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9A9288', fontSize: '0.85rem' }}>
                      <Phone size={14} /> {inq.phone}
                    </div>
                    {inq.productLink && (
                      <a 
                        href={inq.productLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-accent)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}
                      >
                        <ExternalLink size={14} /> View Product
                      </a>
                    )}
                  </div>

                  <div style={{ 
                    background: '#F9F7F4', 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    fontSize: '0.95rem', 
                    lineHeight: '1.5',
                    color: '#4A5568',
                    borderLeft: '3px solid var(--color-accent)'
                  }}>
                    {inq.message}
                  </div>
                </div>
                
                <div style={{ textAlign: 'right', minWidth: '120px' }}>
                  <div style={{ color: '#9A9288', fontSize: '0.8rem', marginBottom: '8px' }}>
                    {formatDistanceToNow(new Date(inq.createdAt), { addSuffix: true })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
