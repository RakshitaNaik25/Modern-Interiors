import React from 'react';
import styles from '../../admin.module.css';

export default function SettingsPage() {
  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontWeight: 500, color: 'var(--color-primary)', letterSpacing: '0.02em' }}>
        Store Settings
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>General Configuration</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4A5568', display: 'block', marginBottom: '0.5rem' }}>Store Name</label>
              <input type="text" defaultValue="Modern Interiors" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #E2E8F0' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4A5568', display: 'block', marginBottom: '0.5rem' }}>Contact Email</label>
              <input type="email" defaultValue="hello@moderninteriors.in" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #E2E8F0' }} />
            </div>
            <button className={styles.primaryBtn} type="button" style={{ marginTop: '1rem' }}>Save Changes</button>
          </form>
        </div>

        <div className={styles.bentoCard}>
          <h3 style={{ marginBottom: '1.5rem' }}>Security</h3>
          <p style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '1.5rem' }}>Manage your administrative credentials.</p>
          <button className={styles.primaryBtn} style={{ background: '#1C2B2D' }}>Change Password</button>
          
          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #E2E8F0' }}>
            <h4 style={{ color: '#E53E3E', marginBottom: '0.5rem' }}>Danger Zone</h4>
            <p style={{ fontSize: '0.8rem', color: '#718096' }}>Once you clear the database, there is no going back.</p>
            <button style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#FFF5F5', color: '#C53030', border: '1px solid #FEB2B2', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>Reset Store Data</button>
          </div>
        </div>
      </div>
    </div>
  );
}
