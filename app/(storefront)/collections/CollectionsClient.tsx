'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import styles from './Collections.module.css';

export default function CollectionsClient({ categories }: { categories: any[] }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Product Categories</h1>
        <p className={styles.subtitle}>Explore our curated selection of premium interior solutions.</p>
      </header>

      <div className={styles.grid}>
        {categories.map((cat, index) => {
          const isWide = index % 6 === 0 || index % 6 === 5;
          return (
            <Link key={cat.id} href={`/collections/${cat.slug}`} className={`${styles.card} ${isWide ? styles.wideCard : ''}`}>
              <div className={styles.content}>
                <div className={styles.subtitle}>Home & Living</div>
                <h2 className={styles.catName}>{cat.name}</h2>
                <div className={`${styles.shopBtn} ${index % 6 === 5 ? styles.shopBtnRed : ''}`}>
                  SHOP NOW <ArrowRight size={14} />
                </div>
              </div>
              <div className={styles.imageWrapper}>
                <Image 
                  src={cat.image || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800'} 
                  alt={cat.name}
                  fill
                  className={styles.image}
                  sizes={isWide ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
