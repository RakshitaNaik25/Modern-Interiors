'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import styles from './ProductGallery.module.css';

export default function ProductGallery({ images }: { images: string[] }) {
  const [activeImage, setActiveImage] = useState(images[0] || '');
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%', backgroundImage: '' });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${activeImage})`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle(prev => ({ ...prev, display: 'none' }));
  };

  return (
    <div className={styles.wrapper}>
      {/* Thumbnails */}
      <div className={styles.thumbnails}>
        {images.map((img, idx) => (
          <button 
            key={idx} 
            className={`${styles.thumbBtn} ${activeImage === img ? styles.activeThumb : ''}`}
            onClick={() => setActiveImage(img)}
          >
            <Image src={img} alt={`Thumbnail ${idx}`} fill className={styles.thumbImg} />
          </button>
        ))}
      </div>

      {/* Main Image with Zoom */}
      <div 
        className={styles.mainImageContainer}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Image 
          src={activeImage} 
          alt="Product Main Image" 
          fill 
          className={styles.mainImage}
          priority
        />
        <div className={styles.zoomWindow} style={zoomStyle} />
      </div>
    </div>
  );
}
