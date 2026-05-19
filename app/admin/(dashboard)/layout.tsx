'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, MessageSquare, Package, ShoppingCart, Settings, LogOut, Bell, BarChart2 } from 'lucide-react';
import { adminLogout } from '@/app/actions';
import styles from '../admin.module.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={18} /> },
    { name: 'Analytics', href: '/admin/analytics', icon: <BarChart2 size={18} /> },
    { name: 'Catalog', href: '/admin/products', icon: <Package size={18} /> },
    { name: 'Orders', href: '/admin/orders', icon: <ShoppingCart size={18} /> },
    { name: 'Inquiries', href: '/admin/inquiries', icon: <MessageSquare size={18} /> },
    { name: 'Settings', href: '/admin/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className={styles.adminContainer}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <h2>MODERN INTERIORS</h2>
          <span className={styles.adminBadge}>Admin Panel</span>
        </div>
        <nav className={styles.sidebarNav}>
          <p className={styles.navSection}>Main Menu</p>
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sidebarFooter}>
          <form action={adminLogout}>
            <button className={styles.logoutBtn} type="submit">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </form>
          <div className={styles.backToSite}>
            <Link href="/">← Back to Site</Link>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className={styles.mainContent}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <h3>Welcome back, Admin 👋</h3>
            <p>Here&apos;s what&apos;s happening with your store today.</p>
          </div>
          <div className={styles.topbarRight}>
            <button className={styles.topbarIconBtn} suppressHydrationWarning>
              <Bell size={18} />
            </button>
            <div className={styles.avatar}>A</div>
          </div>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
