'use client';
import { motion } from 'framer-motion';
import { Home, Lightbulb, Sofa, Hammer } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import styles from './page.module.css';

export default function Services() {
  const services = [
    {
      icon: <Home size={40} className={styles.icon} />,
      title: "Interior Design",
      desc: "Complete interior conceptualization and execution for residential spaces. We curate the layout, color palettes, and material selection to craft a perfect symphony of aesthetics.",
      image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Lightbulb size={40} className={styles.icon} />,
      title: "Space Planning",
      desc: "Optimizing the utility of space while leaving room for breathing space. Our geometric and organic planning methods ensure that structural flow maximizes both light and area.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Sofa size={40} className={styles.icon} />,
      title: "Furniture & Decor",
      desc: "Sourcing and designing bespoke furniture and decorative elements that align perfectly with the overarching theme of the room.",
      image: "https://images.unsplash.com/photo-1540574163026-643ea20d25b5?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Hammer size={40} className={styles.icon} />,
      title: "Renovation",
      desc: "Full-scale remodeling and architectural renovation services. We handle everything from structural updates to the final coat of pain.",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <>
      <section className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.title}
          >
            Capabilities
          </motion.h1>
        </div>
      </section>

      <section className="section container">
        <SectionHeading title="What We Provide" subtitle="Our Services" centered />
        
        <div className={styles.servicesList}>
          {services.map((srv, idx) => (
            <div key={idx} className={`${styles.serviceRow} ${idx % 2 !== 0 ? styles.reverse : ''}`}>
              <motion.div 
                className={styles.serviceImage}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
              >
                <img src={srv.image} alt={srv.title} />
              </motion.div>
              
              <motion.div 
                className={styles.serviceBody}
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className={styles.iconWrapper}>{srv.icon}</div>
                <h3 className={styles.serviceTitle}>{srv.title}</h3>
                <div className={styles.divider}></div>
                <p className={styles.serviceDesc}>{srv.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
