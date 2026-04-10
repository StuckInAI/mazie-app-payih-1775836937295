'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (query.trim()) {
      router.push('/menu/1');
    }
  }

  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.badge}>🌽 Pakistan's #1 Food Platform</div>
        <h1 className={styles.title}>
          Discover Amazing<br />
          <span className={styles.highlight}>Food & Restaurants</span>
        </h1>
        <p className={styles.subtitle}>
          Order food online, explore local restaurants, and reserve tables — all in one place.
        </p>
        <form className={styles.searchForm} onSubmit={handleSearch}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search restaurants, cuisines, or dishes..."
              className={styles.searchInput}
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>Search</button>
          </div>
        </form>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>500+</span>
            <span className={styles.statLabel}>Restaurants</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>50K+</span>
            <span className={styles.statLabel}>Happy Customers</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>30 min</span>
            <span className={styles.statLabel}>Avg. Delivery</span>
          </div>
        </div>
      </div>
      <div className={styles.foodImages}>
        <div className={styles.foodCard}>
          <div className={styles.foodEmoji}>🍕</div>
          <span>Pizza</span>
        </div>
        <div className={styles.foodCard}>
          <div className={styles.foodEmoji}>🍔</div>
          <span>Burgers</span>
        </div>
        <div className={styles.foodCard}>
          <div className={styles.foodEmoji}>🍣</div>
          <span>Sushi</span>
        </div>
        <div className={styles.foodCard}>
          <div className={styles.foodEmoji}>🌮</div>
          <span>Mexican</span>
        </div>
      </div>
    </section>
  );
}
