'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './page.module.css';

export default function Contact() {
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('userName');
    const email = formData.get('userEmail');
    const message = formData.get('userMessage');
    
    const whatsappNumber = "919019843559"; // Admin Number
    
    const text = `*New Inquiry via Website*\n\n` +
                 `*Name:* ${name}\n` +
                 `*Email:* ${email}\n` +
                 `*Message:* ${message}`;
    
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div className={styles.contactPage}>
      <div className="container">
        <div className={styles.grid}>
          
          {/* Contact Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.infoCol}
          >
            <h2 className={styles.title}>Get in Touch</h2>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <MapPin className={styles.icon} />
                <p>Gokul Rd, near Ganesh Temple, Ravi Nagar, Basaveshwar Nagar, Hubli, Karnataka 580030</p>
              </div>
              <div className={styles.infoItem}>
                <Phone className={styles.icon} />
                <p>+91 9019843559</p>
              </div>
              <div className={styles.infoItem}>
                <Mail className={styles.icon} />
                <p>info@moderninteriors.shop</p>
              </div>
            </div>

            <div className={styles.hoursBox}>
              <h3 className={styles.hoursTitle}>Operating Hours</h3>
              <p className={styles.hoursText}>Mon - Sat: 10:00 AM - 7:00 PM</p>
              <p className={styles.hoursText}>Sunday: Closed</p>
            </div>

            <div className={styles.mapContainer}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123019.29749553738!2d75.0560737402633!3d15.352467970894709!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d6d629a888c3%3A0xc3f3b906f3b063!2sHubballi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1713636511394!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style={{ marginTop: '1rem' }}>
                <a 
                  href="https://maps.app.goo.gl/1vm1wB1AQUBs9VwJA" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.submitBtn}
                  style={{ display: 'inline-block', textDecoration: 'none', textAlign: 'center' }}
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.formCol}
          >
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send a Message</h3>
              <form onSubmit={handleFormSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Name</label>
                  <input type="text" name="userName" className={styles.input} required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Email</label>
                  <input type="email" name="userEmail" className={styles.input} required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Message</label>
                  <textarea name="userMessage" rows={5} className={styles.input} required></textarea>
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
