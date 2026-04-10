'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🌽</span>
          <span className={styles.logoText}>Maiz</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/menu/1" className={styles.navLink}>Restaurants</Link>
          <Link href="/reservation/1" className={styles.navLink}>Reserve</Link>
        </div>
        <div className={styles.navActions}>
          <Link href="/menu/1" className={styles.orderBtn}>Order Now</Link>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/menu/1" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Restaurants</Link>
          <Link href="/reservation/1" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Reserve</Link>
          <Link href="/menu/1" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Order Now</Link>
        </div>
      )}
    </nav>
  );
}
