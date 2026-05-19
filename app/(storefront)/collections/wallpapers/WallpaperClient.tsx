'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Eye, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import styles from './Wallpapers.module.css';

export default function WallpaperClient({ wallpapers }: { wallpapers: any[] }) {
  const { addToCart } = useCart();
  const [filter, setFilter] = useState('All');
  const [addedItems, setAddedItems] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');

  const filters = ['All', 'Floral', 'Marble', 'Textured', 'Classic', 'Geometric'];

  const filteredProducts = filter === 'All' 
    ? wallpapers 
    : wallpapers.filter(w => w.tags.includes(filter));

  const handleAdd = (e: React.MouseEvent, product: any) => {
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

  const openModal = (product: any) => {
    setSelectedProduct(product);
    setActiveImage(product.image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image 
          src="/collections/wall-flora/clean-room-mockups/wall-flora-gold-leaf.jpg"
          alt="Artistic Wallpapers Hero"
          fill
          className={styles.heroBg}
          priority
        />
        <div className={styles.heroOverlay} />
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className={styles.heroTitle}>Artistic Wallpapers</h1>
          <p className={styles.heroSubtitle}>Premium designer wallpapers for modern interiors.</p>
        </motion.div>
      </section>

      <div className={styles.container}>
        <div className={styles.introSection}>
          <h2 className={styles.introTitle}>The Wall Flora Collection</h2>
          <p className={styles.introText}>
            Discover a curated selection of premium wall coverings that transform 
            ordinary spaces into extraordinary environments. From elegant florals to 
            sophisticated textures.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          {filters.map(f => (
            <button 
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={styles.card}
                onClick={() => openModal(product)}
              >
                <div className={styles.imageWrapper}>
                  <Image 
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.info}>
                  <div className={styles.tags}>
                    {product.tags.map((t: string) => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                  <h3 className={styles.name}>{product.name}</h3>
                  <div className={styles.price}>₹{product.price.toLocaleString()} / roll</div>
                  
                  <div className={styles.actions}>
                    <button className={styles.btnDetails} onClick={(e) => { e.stopPropagation(); openModal(product); }}>
                      <Eye size={16} /> Details
                    </button>
                    <button 
                      className={`${styles.btnAdd} ${addedItems.includes(product.id) ? styles.added : ''}`}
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
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className={styles.closeBtn} onClick={closeModal}><X size={20} /></button>
              
              <div className={styles.modalGallery}>
                <div className={styles.modalMainImage}>
                  <Image src={activeImage} alt={selectedProduct.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.modalThumbnails}>
                  {selectedProduct.allImages.map((img: string, idx: number) => (
                    <div 
                      key={idx} 
                      className={`${styles.modalThumb} ${activeImage === img ? styles.activeThumb : ''}`}
                      onClick={() => setActiveImage(img)}
                    >
                      <Image src={img} alt="Thumbnail" fill style={{ objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className={styles.modalInfo}>
                <div className={styles.tags} style={{ marginBottom: '1rem' }}>
                  {selectedProduct.tags.map((t: string) => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
                <h2 className={styles.modalTitle}>{selectedProduct.name}</h2>
                <div className={styles.modalPrice}>₹{selectedProduct.price.toLocaleString()} per roll</div>
                <p className={styles.modalDesc}>{selectedProduct.description}</p>
                
                <div style={{ marginTop: 'auto' }}>
                  <button 
                    className={styles.modalBuyBtn} 
                    style={{ width: '100%' }}
                    onClick={(e) => { handleAdd(e, selectedProduct); closeModal(); }}
                  >
                    ADD TO CART
                  </button>
                  <a 
                    href={`https://wa.me/919900000000?text=Hi, I am interested in the ${selectedProduct.name} wallpaper.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalWaBtn}
                  >
                    <MessageCircle size={18} /> INQUIRE ON WHATSAPP
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
