'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ChevronDown, ChevronUp, MessageCircle, Send, CheckCircle, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { submitInquiry } from '@/app/actions';
import styles from './page.module.css';
import { useCart } from '@/context/CartContext';

export default function ProductClient({ product }: { product: any }) {
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');
  const { addToCart, toggleCart, isCartOpen } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const router = useRouter();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id || product._id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const scrollToCustomization = () => {
    setOpenAccordion('customization');
    const element = document.getElementById('customization-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleInquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.append('productLink', window.location.href);
    
    const result = await submitInquiry(formData);
    setIsSubmitting(false);
    if (result.success) {
      setSubmitStatus('success');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      (e.target as HTMLFormElement).reset();
    } else {
      setSubmitStatus('error');
    }
  };

  const whatsappMessage = `Hi, I'm interested in customizing the ${product.name}. Can we discuss the options? Product: ${typeof window !== 'undefined' ? window.location.href : ''}`;
  const whatsappUrl = `https://wa.me/919019843559?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className={styles.productPage}>
      <div className="container">
        <div className={styles.layout}>
          
          <motion.div 
            className={styles.imageGallery}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.mainImageContainer}>
              <img src={activeImage} alt={product.name} className={styles.mainImage} />
            </div>
            
            {product.allImages && product.allImages.length > 1 && (
              <div className={styles.thumbnails}>
                {product.allImages.map((img: string, idx: number) => (
                  <button 
                    key={idx} 
                    className={`${styles.thumbnail} ${activeImage === img ? styles.activeThumb : ''}`}
                    onClick={() => setActiveImage(img)}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div 
            className={styles.details}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.breadcrumbs}>
              Home / {product.category} / {product.name}
            </div>
            
            <h1 className={styles.title}>{product.name}</h1>
            <div className={styles.price}>₹{product.price.toLocaleString('en-IN')}</div>

            <div className={styles.ratingRow} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.averageRating || 5) ? '#C8A97E' : 'none'}
                    stroke={i < Math.floor(product.averageRating || 5) ? '#C8A97E' : '#ccc'}
                  />
                ))}
              </div>
              <span style={{ fontSize: '0.9rem', color: '#666' }}>
                ({product.reviews?.length || 0} customer reviews)
              </span>
            </div>
            
            <div className={styles.description}>
              {product.description}
            </div>

            <div className={styles.actions}>
              <div className={styles.quantitySelector}>
                <button className={styles.qtyBtn} onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                <div className={styles.qtyValue}>{quantity}</div>
                <button className={styles.qtyBtn} onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
              </div>
              
              <div className={styles.buttonsRow}>
                <button className={styles.addToCartBtn} onClick={handleAddToCart}>
                  Add to Cart
                </button>
                <button className={styles.buyNowBtn} onClick={handleBuyNow}>
                  Buy Now
                </button>
              </div>
              <button className={styles.customizeMainBtn} onClick={scrollToCustomization}>
                <MessageCircle size={18} /> REQUEST CUSTOMIZATION
              </button>
            </div>

            <div className={styles.accordions}>
              <div className={styles.accordionItem}>
                <button className={styles.accordionHeader} onClick={() => toggleAccordion('details')}>
                  <span>Product Details</span>
                  {openAccordion === 'details' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <AnimatePresence>
                  {openAccordion === 'details' && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={styles.accordionContent}
                    >
                      {product.longDescription || product.description}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className={styles.accordionItem}>
                <button className={styles.accordionHeader} onClick={() => toggleAccordion('shipping')}>
                  <span>Shipping & Returns</span>
                  {openAccordion === 'shipping' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <AnimatePresence>
                  {openAccordion === 'shipping' && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={styles.accordionContent}
                    >
                      Free shipping. Standard delivery timeline is 7-14 business days. All custom installations are non-refundable.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className={styles.accordionItem} id="customization-section">
                <button className={`${styles.accordionHeader} ${styles.highlightHeader}`} onClick={() => toggleAccordion('customization')}>
                  <span>Bespoke Customization</span>
                  {openAccordion === 'customization' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <AnimatePresence>
                  {openAccordion === 'customization' && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={styles.accordionContent}
                    >
                      <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        Love this design but want it in a different size, color, or material? We specialize in personalized furniture and interiors.
                      </p>
                      
                      <div className={styles.customOptions}>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                            <MessageCircle size={18} /> CHAT ON WHATSAPP
                          </a>
                          <a href="tel:+919019843559" className={styles.buyNowBtn} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            CALL NOW
                          </a>
                        </div>
                        
                        <div className={styles.divider}>
                          <span>OR SEND AN INQUIRY</span>
                        </div>

                        <form className={styles.inquiryForm} onSubmit={handleInquiry}>
                          <div className={styles.formRow}>
                            <input type="text" name="name" placeholder="Your Name" required className={styles.input} />
                            <input type="tel" name="phone" placeholder="Phone Number" required className={styles.input} />
                          </div>
                          <input type="email" name="email" placeholder="Email Address (Optional)" className={styles.input} />
                          <textarea name="message" placeholder="Tell us about your customization requirements..." required className={styles.textarea} rows={4}></textarea>
                          
                          <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? 'SENDING...' : (
                              <>
                                <Send size={16} /> SUBMIT REQUEST
                              </>
                            )}
                          </button>

                          {submitStatus === 'success' && (
                            <div className={styles.successMsg}>
                              <CheckCircle size={16} /> Request sent successfully! We'll contact you soon.
                            </div>
                          )}
                          {submitStatus === 'error' && (
                            <div className={styles.errorMsg}>
                              Something went wrong. Please try again.
                            </div>
                          )}
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className={styles.accordionItem}>
                <button className={styles.accordionHeader} onClick={() => toggleAccordion('reviews')}>
                  <span>Customer Reviews</span>
                  {openAccordion === 'reviews' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <AnimatePresence>
                  {openAccordion === 'reviews' && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={styles.accordionContent}
                    >
                      {(!product.reviews || product.reviews.length === 0) ? (
                        <p>No customer reviews yet.</p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                          {product.reviews.map((rev: any, index: number) => (
                            <div key={index} style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '1rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <div style={{ display: 'flex' }}>
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      size={14}
                                      fill={i < rev.rating ? '#C8A97E' : 'none'}
                                      stroke={i < rev.rating ? '#C8A97E' : '#ccc'}
                                    />
                                  ))}
                                </div>
                                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{rev.customerName || 'Verified Customer'}</span>
                              </div>
                              {rev.comment && <p style={{ fontSize: '0.9rem', color: '#555' }}>{rev.comment}</p>}
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
