'use client';
import { motion } from 'framer-motion';
import { Gem, Ruler, Clock, Handshake } from 'lucide-react';
import styles from './page.module.css';

export default function About() {
  const reasons = [
    {
      icon: <Gem size={32} />,
      title: 'Premium Quality',
      desc: 'Exclusive access to global luxury brands and materials.'
    },
    {
      icon: <Ruler size={32} />,
      title: 'Flawless Execution',
      desc: 'Precision engineering and expert installation.'
    },
    {
      icon: <Clock size={32} />,
      title: 'Timely Delivery',
      desc: 'Strict adherence to project timelines and schedules.'
    },
    {
      icon: <Handshake size={32} />,
      title: 'Trusted Partners',
      desc: 'A legacy of satisfied clients and enduring relationships.'
    }
  ];

  return (
    <div className={styles.aboutPage}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Redefining Luxury</h2>
          <p className={styles.subtitle}>Why discerning homeowners choose Modern Interiors</p>
        </div>

        <div className={styles.grid}>
          {reasons.map((reason, i) => (
            <motion.div 
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <div className={styles.iconWrapper}>
                {reason.icon}
              </div>
              <h3 className={styles.cardTitle}>{reason.title}</h3>
              <p className={styles.cardDesc}>{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
