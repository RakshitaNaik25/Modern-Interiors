'use client';
import { useCart } from '@/context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import styles from './CartSidebar.module.css';

export const CartSidebar = () => {
  const { isCartOpen, toggleCart, items, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <>
      <div 
        className={`${styles.overlay} ${isCartOpen ? styles.overlayOpen : ''}`} 
        onClick={toggleCart}
      />
      <div className={`${styles.sidebar} ${isCartOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart</h2>
          <button className={styles.closeBtn} onClick={toggleCart}>
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.content}>
          {items.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Your cart is currently empty.</p>
              <button className={styles.continueBtn} onClick={toggleCart}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.itemImage} />
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <button className={styles.itemRemove} onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</div>
                  <div className={styles.quantityControl}>
                    <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totals}>
              <span className={styles.totalsLabel}>Subtotal</span>
              <span className={styles.totalsValue}>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <Link href="/checkout" className={styles.checkoutBtn} onClick={toggleCart}>
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
