import styles from './DealsOffers.module.css';

const deals = [
  {
    id: 1,
    title: '50% Off First Order',
    description: 'Use code MAIZ50 on your first delivery order',
    code: 'MAIZ50',
    bg: 'linear-gradient(135deg, #e85d26, #f5a623)',
    emoji: '🎉',
  },
  {
    id: 2,
    title: 'Free Delivery Weekend',
    description: 'No delivery fees every Saturday & Sunday',
    code: 'FREESAT',
    bg: 'linear-gradient(135deg, #11998e, #38ef7d)',
    emoji: '🚚',
  },
  {
    id: 3,
    title: 'Happy Hour 3–6 PM',
    description: '20% off on all orders placed between 3–6 PM',
    code: 'HAPPY20',
    bg: 'linear-gradient(135deg, #667eea, #764ba2)',
    emoji: '⏰',
  },
];

export default function DealsOffers() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Deals & Offers</h2>
        <p className={styles.subtitle}>Exclusive deals just for you</p>
        <div className={styles.grid}>
          {deals.map(deal => (
            <div key={deal.id} className={styles.card} style={{ background: deal.bg }}>
              <div className={styles.emoji}>{deal.emoji}</div>
              <div className={styles.cardContent}>
                <h3 className={styles.dealTitle}>{deal.title}</h3>
                <p className={styles.dealDesc}>{deal.description}</p>
                <div className={styles.codeBox}>
                  <span className={styles.codeLabel}>Code:</span>
                  <span className={styles.code}>{deal.code}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
