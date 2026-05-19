'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Heart, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import styles from './CategoryPage.module.css';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews?: number;
}

const LABELS = ["Premium", "Bestseller", "", "New Arrival", "Living Room", "Modern Space"];

export default function CategoryClient({ categoryName, products }: { categoryName: string, products: Product[] }) {
  const { addToCart } = useCart();
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [addedItems, setAddedItems] = useState<string[]>([]);

  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    setAddedItems(prev => [...prev, product.id]);
    setTimeout(() => {
      setAddedItems(prev => prev.filter(i => i !== product.id));
    }, 2000);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={12}
        fill={i < Math.floor(rating) ? '#C8A97E' : 'none'}
        stroke={i < Math.floor(rating) ? '#C8A97E' : '#ccc'}
        strokeWidth={1.5}
      />
    ));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <div className={styles.pageWrapper}>
      <motion.header 
        className={styles.hero}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className={styles.title}>{categoryName}</h1>
        <p className={styles.subtitle}>Discover our exclusive {categoryName.toLowerCase()} collection, crafted for premium comfort and style.</p>
      </motion.header>

      <div className={styles.container}>
        {products.length > 0 ? (
          <motion.div 
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {products.map((product, index) => {
              const label = LABELS[index % LABELS.length];
              return (
                <motion.div key={product.id} variants={itemVariants}>
                  <Link href={`/product/${product.id}`} className={styles.card}>
                    {label && <span className={styles.label}>{label}</span>}
                    
                    <button 
                      className={`${styles.wishlistBtn} ${wishlist.includes(product.id) ? styles.wishlistActive : ''}`}
                      onClick={(e) => toggleWishlist(e, product.id)}
                      aria-label="Add to wishlist"
                    >
                      <Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                    </button>

                    <div className={styles.imageWrapper}>
                      <Image 
                        src={product.image} 
                        alt={product.name}
                        fill
                        className={styles.image}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    
                    <div className={styles.infoPanel}>
                      <h3 className={styles.productName}>{product.name}</h3>
                      
                      <div className={styles.ratingRow}>
                        <div className={styles.stars}>
                          {renderStars(product.rating || 5)}
                        </div>
                        <span className={styles.reviewCount}>({product.reviews || Math.floor(Math.random() * 100) + 20} reviews)</span>
                      </div>

                      <div className={styles.priceRow}>
                        <span className={styles.price}>₹{product.price.toLocaleString()}</span>
                        <button 
                          className={`${styles.addBtn} ${addedItems.includes(product.id) ? styles.added : ''}`}
                          onClick={(e) => handleAdd(e, product)}
                        >
                          {addedItems.includes(product.id) ? (
                            <><CheckCircle2 size={16} /> Added</>
                          ) : (
                            <><ShoppingCart size={16} /> Add</>
                          )}
                        </button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className={styles.emptyContainer}>
            <div className={styles.emptyCard}>
              <div className={styles.emptyIcon}>📷</div>
              <h2>Images coming soon</h2>
              <p>We are currently curating the {categoryName.toLowerCase()} collection.</p>
              <Link href="/collections" className={styles.backBtn}>Explore Other Collections</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
