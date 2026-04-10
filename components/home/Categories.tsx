import Link from 'next/link';
import styles from './Categories.module.css';

const categories = [
  { id: 1, label: 'Going on Top', emoji: '🔥', desc: 'Most popular right now', color: '#fff3ee', border: '#e85d26' },
  { id: 2, label: 'Hot on Maiz', emoji: '⚡', desc: 'Trending this week', color: '#fff9e6', border: '#f5a623' },
  { id: 3, label: 'Most Reviewed', emoji: '⭐', desc: 'Loved by thousands', color: '#eef8ff', border: '#2196f3' },
  { id: 4, label: 'New Arrivals', emoji: '🆕', desc: 'Just opened near you', color: '#f0fff4', border: '#38a169' },
  { id: 5, label: 'Budget Picks', emoji: '💰', desc: 'Great food, great value', color: '#f5f0ff', border: '#8b5cf6' },
  { id: 6, label: 'Fine Dining', emoji: '🥂', desc: 'Luxury dining experiences', color: '#fff0f6', border: '#e91e8c' },
];

export default function Categories() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Browse Categories</h2>
        <p className={styles.subtitle}>Find exactly what you're craving</p>
        <div className={styles.grid}>
          {categories.map(cat => (
            <Link
              href="/menu/1"
              key={cat.id}
              className={styles.card}
              style={{
                backgroundColor: cat.color,
                borderColor: cat.border,
              }}
            >
              <span className={styles.emoji}>{cat.emoji}</span>
              <span className={styles.label}>{cat.label}</span>
              <span className={styles.desc}>{cat.desc}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
