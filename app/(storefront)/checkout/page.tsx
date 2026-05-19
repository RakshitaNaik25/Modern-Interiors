'use client';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';
import Image from 'next/image';
import { createOrder } from '@/app/actions';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, cartTotal, removeFromCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    transactionId: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return alert('Your cart is empty');
    
    setIsProcessing(true);

    try {
      const orderData = new FormData();
      orderData.append('name', formData.name);
      orderData.append('email', formData.email);
      orderData.append('phone', formData.phone);
      orderData.append('address', formData.address);
      orderData.append('transactionId', formData.transactionId);
      orderData.append('cartItems', JSON.stringify(items));
      orderData.append('cartTotal', cartTotal.toString());

      const res = await createOrder(orderData);
      
      if (res.success) {
        setIsSuccess(true);
        // Clear cart
        items.forEach(item => removeFromCart(item.id));
      } else {
        alert(res.error || 'Failed to place order');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong during checkout.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={styles.checkoutPage}>
        <div className="container">
          <div className={styles.successMessage}>
            <CheckCircle2 size={64} color="#C8A97E" style={{ marginBottom: '2rem' }} />
            <h1 className={styles.successTitle}>Payment is done!</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-gray-600)', marginBottom: '2rem' }}>
              Your order is confirmed and is being shipped to the given address.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--color-gray-500)', marginBottom: '3rem' }}>
              We are verifying the payment. Our team will contact you shortly with the shipping details.
            </p>
            <Link href="/" className={styles.payBtn} style={{ display: 'inline-block', width: 'auto', padding: '1rem 3rem' }}>
              RETURN TO HOME
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutPage}>
      <div className="container">
        <div className={styles.layout}>
          
          {/* Left Column: Form */}
          <div>
            <h1 className={styles.title}>Secure Checkout</h1>
            <form id="checkout-form" className={styles.formSection} onSubmit={handlePayment}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Full Name</label>
                <input required type="text" name="name" className={styles.input} onChange={handleInputChange} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email Address</label>
                <input required type="email" name="email" className={styles.input} onChange={handleInputChange} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Phone Number</label>
                <input required type="tel" name="phone" className={styles.input} onChange={handleInputChange} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Shipping Address</label>
                <textarea required name="address" className={styles.input} onChange={handleInputChange} placeholder="Full address" rows={3}></textarea>
              </div>
              
              <div className={styles.qrSection}>
                <h3 className={styles.qrTitle}>UPI Payment</h3>
                <p className={styles.qrDesc}>Please scan the QR code below using any UPI app (GPay, PhonePe, Paytm, etc.) to pay the exact total amount.</p>
                <div className={styles.qrImageWrapper}>
                  <Image src="/collections/QR Code.jpeg" alt="UPI QR Code" width={250} height={250} style={{ objectFit: 'contain' }} />
                </div>
                <div className={styles.formGroup} style={{ marginTop: '2rem' }}>
                  <label className={styles.label}>Transaction ID / UTR Number</label>
                  <input required type="text" name="transactionId" className={styles.input} onChange={handleInputChange} placeholder="e.g. 123456789012" />
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Summary */}
          <div className={styles.summarySection}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.cartItems}>
              {items.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                items.map(item => (
                  <div key={item.id} className={styles.cartItem}>
                    <span className={styles.itemName}>{item.quantity}x {item.name}</span>
                    <span className={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))
              )}
            </div>

            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button 
              type="submit" 
              form="checkout-form" 
              className={styles.payBtn}
              disabled={items.length === 0 || isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Confirm Order'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
