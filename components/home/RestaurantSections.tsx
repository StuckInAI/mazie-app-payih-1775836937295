'use client';
import Link from 'next/link';
import styles from './RestaurantSections.module.css';

const smallCards = [
  { id: '1', name: 'La Bella Italia', cuisine: 'Italian', rating: 4.8, emoji: '🍕', time: '25-35 min' },
  { id: '2', name: 'Spice Garden', cuisine: 'Pakistani', rating: 4.6, emoji: '🍛', time: '20-30 min' },
  { id: '3', name: 'Tokyo Bites', cuisine: 'Japanese', rating: 4.7, emoji: '🍣', time: '35-45 min' },
  { id: '4', name: 'Burger Republic', cuisine: 'American', rating: 4.5, emoji: '🍔', time: '15-25 min' },
];

const featured = [
  { id: '1', name: 'Maiz Spotlight: La Bella Italia', desc: 'Award-winning Italian cuisine in the heart of Lahore', emoji: '🏆', rating: 4.9 },
  { id: '2', name: "Chef's Choice: Spice Garden", desc: 'Authentic Pakistani flavors reimagined for the modern palate', emoji: '👨‍🍳', rating: 4.8 },
];

function SmallCard({ id, name, cuisine, rating, emoji, time }: { id: string; name: string; cuisine: string; rating: number; emoji: string; time: string }) {
  return (
    <Link href={`/menu/${id}`} className={styles.smallCard}>
      <div className={styles.smallEmoji}>{emoji}</div>
      <div className={styles.smallInfo}>
        <span className={styles.smallName}>{name}</span>
        <span className={styles.smallCuisine}>{cuisine}</span>
      </div>
      <div className={styles.smallMeta}>
        <span className={styles.smallRating}>⭐ {rating}</span>
        <span className={styles.smallTime}>{time}</span>
      </div>
    </Link>
  );
}

function FeaturedCard({ id, name, desc, emoji, rating }: { id: string; name: string; desc: string; emoji: string; rating: number }) {
  return (
    <Link href={`/menu/${id}`} className={styles.featuredCard}>
      <div className={styles.featuredEmoji}>{emoji}</div>
      <div className={styles.featuredInfo}>
        <span className={styles.featuredName}>{name}</span>
        <span className={styles.featuredDesc}>{desc}</span>
        <span className={styles.featuredRating}>⭐ {rating}</span>
      </div>
    </Link>
  );
}

export default function RestaurantSections() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.featured}>
          <h2 className={styles.sectionTitle}>Featured Restaurants</h2>
          <div className={styles.featuredGrid}>
            {featured.map((r) => (
              <FeaturedCard key={r.id} {...r} />
            ))}
          </div>
        </div>
        <div className={styles.nearby}>
          <h2 className={styles.sectionTitle}>Nearby Restaurants</h2>
          <div className={styles.smallGrid}>
            {smallCards.map((r) => (
              <SmallCard key={r.id} {...r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
