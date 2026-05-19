import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandArea}>
            <div className={styles.logo}>MODERN INTERIORS</div>
            <p className={styles.tagline}>
              Furniture shopping online has never been easier. We promise you quality, fast delivery, and premium comfort.
            </p>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>CONTACT US</h4>
            <div className={styles.links}>
              <a href="tel:+919019843559" className={styles.link}>+91 9019843559</a>
              <a href="mailto:info@moderninteriors.com" className={styles.link}>info@moderninteriors.com</a>
            </div>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>ADDRESS</h4>
            <p className={styles.textSm}>
              Gokul Rd, near Ganesh Temple,<br />
              Ravi Nagar, Basaveshwar Nagar,<br />
              Hubli, Karnataka 580030
            </p>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Modern Interiors.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon} aria-label="Facebook">FB</a>
            <a href="#" className={styles.socialIcon} aria-label="Twitter">TW</a>
            <a href="#" className={styles.socialIcon} aria-label="Instagram">IG</a>
            <a href="#" className={styles.socialIcon} aria-label="LinkedIn">IN</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
