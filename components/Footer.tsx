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
            <div className={styles.subscribe}>
              <input type="email" placeholder="Email" className={styles.emailInput} />
              <button className={styles.submitBtn}>SUBMIT</button>
            </div>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>GET IN TOUCH</h4>
            <p className={styles.textSm}>
              Get the latest insights, resources, design opinions and company news.
            </p>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>CONTACT US</h4>
            <div className={styles.links}>
              <a href="tel:+123456789" className={styles.link}>+1 234 567 89</a>
              <a href="mailto:info@moderninteriors.com" className={styles.link}>info@moderninteriors.com</a>
            </div>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>ADDRESS</h4>
            <p className={styles.textSm}>
              456 Street, 3000 Avenue,<br />
              New York, USA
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
