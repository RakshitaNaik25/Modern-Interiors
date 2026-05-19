'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Heart, ShoppingBag, ArrowLeft, ArrowRight, Star, Sofa, Layers, Monitor, Award, Users, Ruler, Truck, HeadphonesIcon, Play, CheckCircle2, X, ShoppingCart, Compass, Wrench, Shield } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

const expertise = [
  {
    icon: <Sofa size={36} strokeWidth={1.5} />,
    title: 'Modular Kitchens',
    desc: 'Smart Indian-centric designs optimized for space, heat, and heavy usage.',
  },
  {
    icon: <Layers size={36} strokeWidth={1.5} />,
    title: 'Designer Wallpapers',
    desc: 'Featuring the "Bigg Boss" and "Texture Aura" premium artistic series.',
  },
  {
    icon: <Monitor size={36} strokeWidth={1.5} />,
    title: 'Luxury Blinds',
    desc: 'Viento Sunshade B-70 Series with semi-blackout and light control.',
  },
];

const newArrivals = [
  { id: '1', name: 'Design Chair', price: 6000, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: 'Comfy Armchair', price: 8000, rating: 4.6, reviews: 89, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Cafe Chair', price: 6000, rating: 4.5, reviews: 56, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: 'Wooden Armchair', price: 9000, rating: 4.9, reviews: 201, image: 'https://images.unsplash.com/photo-1586158291800-2665f07bba79?auto=format&fit=crop&q=80&w=800' },
  { id: '5', name: 'Modern Sofa', price: 22000, rating: 4.7, reviews: 173, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Accent Chair', price: 7500, rating: 4.4, reviews: 42, image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&q=80&w=800' },
];


const collection = [
  { id: '5', name: 'Office Chair', price: 90.00, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Comfy Chair', price: 80.00, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800' },
  { id: '7', name: 'Classy Chair', price: 120.00, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800' },
  { id: '8', name: 'Office Chair', price: 100.00, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800' },
  { id: '9', name: 'Design Chair', price: 60.00, image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800' },
  { id: '10', name: 'Cafe Chair', price: 60.00, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800' },
  { id: '11', name: 'Cafe Chair', price: 60.00, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
  { id: '12', name: 'Design Chair', price: 80.00, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800' },
];

const heroImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1600",
];

export default function HomePage() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideoSrc, setActiveVideoSrc] = useState("");
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const { addToCart, toggleCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenVideo = (src: string) => {
    setActiveVideoSrc(src);
    setIsVideoModalOpen(true);
  };

  const handleAddToCart = (e: React.MouseEvent, item: typeof newArrivals[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });
    setAddedToCart(item.id);
    setTimeout(() => setAddedToCart(null), 2000);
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
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 1000], [0, 250]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className={styles.homeWrapper}>

      {/* SPLIT HERO SECTION */}
      <section className={styles.splitHero}>
        <div className={styles.heroLeft}>
          <motion.div 
            className={styles.heroEyebrow}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            CRAFTING SPACES
          </motion.div>
          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            DESIGNED<br />
            FOR <span className={styles.heroTitleItalic}>LIFE</span>
          </motion.h1>
          <motion.p 
            className={styles.heroDesc}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Premium interiors, custom designs, and timeless style - all tailored for you.
          </motion.p>
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link href="/collections" className={styles.btnSolid}>
              SHOP NOW <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className={styles.btnOutline}>
              BOOK CONSULTATION
            </Link>
          </motion.div>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.heroImageContainer}>
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentHeroImage}
                src={heroImages[currentHeroImage]} 
                alt="Luxury Interior Design" 
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className={styles.heroCarouselImage}
              />
            </AnimatePresence>
            <div className={styles.carouselDots}>
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${index === currentHeroImage ? styles.activeDot : ''}`}
                  onClick={() => setCurrentHeroImage(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SHOWCASE */}
      <section className={styles.categoryShowcase}>
        <div className={styles.container}>
          <div className={styles.showcaseGrid}>
            {[
              { title: 'Modular Kitchens', desc: 'Sleek, Functional, Modern', img: 'https://images.unsplash.com/photo-1556911223-051f48835221?auto=format&fit=crop&q=80&w=600', link: '/collections/modular-kitchens' },
              { title: 'Artistic Wallpapers', desc: 'Bespoke Wall Coverings', img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=600', link: '/collections/wallpapers' },
              { title: 'Premium Blinds', desc: 'Light, Privacy, Style', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600', link: '/collections/blinds' },
            ].map((cat, i) => (
              <motion.div 
                key={i} 
                className={styles.showcaseCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Link href={cat.link} className={styles.showcaseLink}>
                  <div className={styles.showcaseImageWrapper}>
                    <img src={cat.img} alt={cat.title} className={styles.showcaseImg} />
                    <div className={styles.showcaseOverlay}></div>
                  </div>
                  <div className={styles.showcaseText}>
                    <h3 className={styles.showcaseTitle}>{cat.title}</h3>
                    <p className={styles.showcaseDesc}>{cat.desc}</p>
                    <span className={styles.showcaseBtn}>DISCOVER <ArrowUpRight size={14} /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* FEATURES BANNER */}
      <section className={styles.featuresWrapper}>
        <div className={styles.featuresBanner}>
          <div className={styles.featureItem}>
            <Award className={styles.featureIcon} size={32} strokeWidth={1.5} />
            <div className={styles.featureText}>
              <span className={styles.featureTitle}>Premium Quality</span>
              <span className={styles.featureDesc}>High quality materials<br/>and finishes.</span>
            </div>
          </div>
          <div className={styles.featureItem}>
            <Users className={styles.featureIcon} size={32} strokeWidth={1.5} />
            <div className={styles.featureText}>
              <span className={styles.featureTitle}>Expert Designers</span>
              <span className={styles.featureDesc}>Professional designers<br/>to create your dream space.</span>
            </div>
          </div>
          <div className={styles.featureItem}>
            <Ruler className={styles.featureIcon} size={32} strokeWidth={1.5} />
            <div className={styles.featureText}>
              <span className={styles.featureTitle}>Custom Solutions</span>
              <span className={styles.featureDesc}>Tailored designs and<br/>measurements for you.</span>
            </div>
          </div>
          <div className={styles.featureItem}>
            <Truck className={styles.featureIcon} size={32} strokeWidth={1.5} />
            <div className={styles.featureText}>
              <span className={styles.featureTitle}>On-Time Delivery</span>
              <span className={styles.featureDesc}>Reliable delivery and<br/>installation on time.</span>
            </div>
          </div>
          <div className={styles.featureItem}>
            <HeadphonesIcon className={styles.featureIcon} size={32} strokeWidth={1.5} />
            <div className={styles.featureText}>
              <span className={styles.featureTitle}>After Sales Support</span>
              <span className={styles.featureDesc}>We&apos;re with you even<br/>after installation.</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className={styles.expertise}>
        <div className={styles.expertiseInner}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitleCenter}>Our Core Expertise</h2>
            <div className={styles.titleUnderline}></div>
          </div>
          <div className={styles.expertiseGrid}>
            {expertise.map((item, i) => (
              <motion.div
                key={i}
                className={styles.expertiseCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={styles.expertiseIcon}>{item.icon}</div>
                <h3 className={styles.expertiseTitle}>{item.title}</h3>
                <p className={styles.expertiseDesc}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className={styles.sectionWhite}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>NEW<br />ARRIVALS</h2>
        </div>
        
        <motion.div 
          className={styles.productGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {newArrivals.map((item) => (
            <motion.div key={item.id} variants={itemVariants} className={styles.productCardWrapper}>
              {/* Image area — click goes to product page */}
              <Link href={`/product/${item.id}`} className={styles.productCardImageLink}>
                <div className={styles.imageContainer}>
                  <img src={item.image} alt={item.name} />
                  <div className={styles.cardBadge}>NEW</div>
                </div>
              </Link>

              {/* Info panel — always visible */}
              <div className={styles.infoPanel}>
                <Link href={`/product/${item.id}`} className={styles.productNameLink}>
                  <h3 className={styles.productName}>{item.name}</h3>
                </Link>

                {/* Star ratings */}
                <div className={styles.ratingRow}>
                  <div className={styles.stars}>
                    {renderStars((item as any).rating ?? 4.5)}
                  </div>
                  <span className={styles.ratingScore}>{(item as any).rating ?? '4.5'}</span>
                  <span className={styles.reviewCount}>({(item as any).reviews ?? 0} reviews)</span>
                </div>

                {/* Price + Add to Cart */}
                <div className={styles.priceRow}>
                  <span className={styles.productPrice}>₹{item.price.toLocaleString()}</span>
                  <button
                    className={`${styles.addCartBtn} ${addedToCart === item.id ? styles.addCartAdded : ''}`}
                    onClick={(e) => handleAddToCart(e, item)}
                    aria-label="Add to cart"
                  >
                    {addedToCart === item.id ? (
                      <><CheckCircle2 size={14} /> Added!</>
                    ) : (
                      <><ShoppingCart size={14} /> Add to Cart</>
                    )}
                  </button>
                </div>

                {/* Quick customer reviews snippet */}
                <div className={styles.reviewSnippet}>
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=60"
                    alt="Reviewer"
                    className={styles.reviewAvatar}
                  />
                  <p className={styles.reviewText}>&quot;Beautiful quality, looks exactly as shown!&quot;</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* INFLUENCER VIDEO SECTION */}
      <section className={styles.videoSection}>
        <div className={styles.videoGrid}>
          <div className={styles.videoContent}>
            <motion.div 
              className={styles.heroEyebrow}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              FEATURED CRAFTSMANSHIP
            </motion.div>
            <motion.h2 
              className={styles.videoTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              The Art of Craftsmanship
            </motion.h2>
            <motion.p 
              className={styles.videoDesc}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              We don't just build furniture; we curate experiences. Our process is a blend of traditional artistry and modern precision, ensuring every piece tells a story of quality.
            </motion.p>
            
            <motion.ul 
              className={styles.trustList}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
               <li><CheckCircle2 size={18} className={styles.trustIcon} /> Traditional Artistry</li>
               <li><CheckCircle2 size={18} className={styles.trustIcon} /> Modern Precision</li>
               <li><CheckCircle2 size={18} className={styles.trustIcon} /> Expert Installation</li>
               <li><CheckCircle2 size={18} className={styles.trustIcon} /> Quality Guaranteed</li>
            </motion.ul>

            <motion.div 
              className={styles.heroActions}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <button className={styles.btnSolid} onClick={() => handleOpenVideo("/Videos/WhatsApp Video 2026-04-21 at 5.38.57 PM.mp4")}>
                <Play size={16} /> WATCH VIDEO
              </button>
              <Link href="/contact" className={styles.btnOutline}>
                BOOK CONSULTATION
              </Link>
            </motion.div>
          </div>
          
          <div className={styles.featuresGrid}>
            {[
              { icon: <Compass size={32} />, title: 'Concept Design', desc: 'Personalized layouts tailored to your lifestyle.' },
              { icon: <Layers size={32} />, title: 'Premium Material', desc: 'Handpicked woods and metals for lasting beauty.' },
              { icon: <Wrench size={32} />, title: 'Precision Fit', desc: 'Expert installation with attention to every detail.' },
              { icon: <Shield size={32} />, title: 'Lifetime Trust', desc: 'Unmatched durability with our quality guarantee.' },
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className={styles.featureCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className={styles.featureIconWrapper}>
                  {feature.icon}
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.desc}</p>
                <div className={styles.featureCardBg} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className={styles.testimonial}>
        <div className={styles.testimonialCard}>
          <div className={styles.testHeader}>
            <motion.h2 
              className={styles.testTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              WHAT OUR CUSTOMERS<br/>ARE SAYING
            </motion.h2>
          </div>
          
          <div className={styles.testContentWrapper}>
            <motion.p 
              className={styles.testQuote}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              "Excellent quality kitchens at very reasonable prices. The team from Modern Interiors helped us transform our home beautifully. Highly recommended for anyone in Hubballi!"
            </motion.p>
            <motion.div 
              className={styles.testAuthor}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Customer" className={styles.authorImg} />
              <div className={styles.stars}>
                <Star size={16} fill="#C8A97E" stroke="none" />
                <Star size={16} fill="#C8A97E" stroke="none" />
                <Star size={16} fill="#C8A97E" stroke="none" />
                <Star size={16} fill="#C8A97E" stroke="none" />
                <Star size={16} fill="#C8A97E" stroke="none" />
              </div>
            </motion.div>
          </div>
          
          <div className={styles.testControls}>
            <button className={styles.controlBtn} aria-label="Previous"><ArrowLeft size={18} /></button>
            <button className={styles.controlBtn} aria-label="Next"><ArrowRight size={18} /></button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className={styles.cta}>
        <div className={styles.ctaGrid}>
          <div className={styles.ctaLeft}>
            <motion.h2 
              className={styles.ctaTitle}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              READY TO<br/>DESIGN YOUR<br/>SPACE?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link href="/contact" className={styles.btnWhite}>
                CONTACT US <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>
          <div className={styles.ctaRight}>
            <motion.div 
              className={styles.ctaImageContainer}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* AI Interior Design video — client's own video served locally */}
              <video
                className={styles.ctaVideo}
                src="/Videos/WhatsApp Video 2026-04-21 at 5.38.59 PM.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
              />
              {/* Overlay badge */}
              <div className={styles.ctaAiBadge}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                Modern Interiors Showcase
              </div>
              {/* Dark overlay so the play button pops */}
              <div className={styles.ctaVideoOverlay} />
              {/* Play button opens fullscreen modal */}
              <button
                className={styles.playBtn}
                aria-label="Watch video"
                onClick={() => handleOpenVideo("/Videos/WhatsApp Video 2026-04-21 at 5.38.59 PM.mp4")}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContainer}>
          <div className={styles.newsletterContent}>
            <motion.h2 
              className={styles.newsletterTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              SUBSCRIBE TO OUR<br/>DESIGN INSIGHTS
            </motion.h2>
            <motion.p 
              className={styles.newsletterDesc}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Get the latest trends, tips, and exclusive offers delivered to your inbox.
            </motion.p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" className={styles.newsletterInput} required />
              <button type="submit" className={styles.newsletterBtn}>JOIN NOW</button>
            </form>
          </div>
        </div>
      </section>

      {/* VIDEO MODAL */}
      {isVideoModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsVideoModalOpen(false)}>
          <div
            className={`${styles.modalContent} ${activeVideoSrc.includes('youtube') ? styles.wideModal : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={() => setIsVideoModalOpen(false)}>
              <X size={24} />
            </button>
            <div className={styles.videoWrapper}>
              {activeVideoSrc.includes('youtube') ? (
                <iframe
                  src={activeVideoSrc}
                  title="Video"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  className={styles.modalVideo}
                />
              ) : (
                <video
                  src={activeVideoSrc}
                  controls
                  autoPlay
                  className={styles.modalVideo}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
