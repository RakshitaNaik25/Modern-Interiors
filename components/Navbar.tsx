'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, User, ShoppingBag, ChevronDown, Search, ShoppingCart, Calendar, Sofa, BedDouble, ChefHat, Wallpaper, Blinds, Layers, Monitor } from 'lucide-react';
import { getCategories } from '@/app/actions';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { itemCount, toggleCart } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Fetch categories for dropdown
    getCategories().then(setCategories);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = pathname === '/';
  const navClass = `${styles.navbar} ${isScrolled || !isHomePage ? styles.scrolled : ''}`;

  return (
    <header className={navClass}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>M</div>
          <div className={styles.logoTextContainer}>
            <span className={styles.logoTitle}>MODERN</span>
            <span className={styles.logoSubtitle}>INTERIORS</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navLinks}>
            <li>
              <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>Home</Link>
            </li>
            
            {/* Collections Dropdown */}
            <li 
              className={styles.dropdownContainer}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <Link 
                href="/collections" 
                className={`${styles.link} ${pathname.startsWith('/collections') ? styles.active : ''}`}
                onClick={() => setIsDropdownOpen(false)}
              >
                Collections <ChevronDown size={14} className={styles.chevron} />
              </Link>
              
              {isDropdownOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownInner}>
                    {categories.length > 0 ? (
                      categories.map((cat) => {
                        let Icon = Layers;
                        if (cat.slug.includes('kitchen')) Icon = ChefHat;
                        if (cat.slug.includes('blind')) Icon = Blinds;
                        if (cat.slug.includes('wallpaper')) Icon = Wallpaper;
                        
                        return (
                          <Link 
                            key={cat.id} 
                            href={`/collections/${cat.slug}`} 
                            className={styles.dropdownItem}
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            <Icon size={16} style={{color: '#C8A97E'}} />
                            {cat.name}
                          </Link>
                        );
                      })
                    ) : (
                      <div className={styles.dropdownLoading}>Loading...</div>
                    )}
                  </div>
                </div>
              )}
            </li>

            <li>
              <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.active : ''}`}>Why Us</Link>
            </li>
            <li>
              <Link href="/contact" className={`${styles.link} ${pathname === '/contact' ? styles.active : ''}`}>Contact</Link>
            </li>
          </ul>
          
          <div className={styles.actions}>
            <button className={styles.iconBtn} aria-label="Search" suppressHydrationWarning>
              <Search size={18} /> Search
            </button>
            <Link href="/account" className={styles.iconBtn} aria-label="Account">
              <User size={20} /> Account
            </Link>
            <button className={styles.iconBtn} aria-label="Cart" suppressHydrationWarning onClick={toggleCart}>
              <ShoppingCart size={22} />
              {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className={styles.mobileActions}>
          <button className={styles.iconBtn} aria-label="Cart" suppressHydrationWarning onClick={toggleCart}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
          <button 
            className={styles.mobileMenuBtn} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
            suppressHydrationWarning
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.mobileNavOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          <li>
            <Link href="/" className={styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          </li>
          
          <li className={styles.mobileCategoryTitle}>Collections</li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link 
                href={`/collections/${cat.slug}`} 
                className={styles.mobileLinkChild}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            </li>
          ))}

          <li>
            <Link href="/about" className={styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>Why Us</Link>
          </li>
          <li>
            <Link href="/contact" className={styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          </li>
          <li>
            <Link href="/account" className={styles.mobileLink} onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
          </li>
        </ul>
      </div>
    </header>
  );
};
