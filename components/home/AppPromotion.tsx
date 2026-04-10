import styles from './AppPromotion.module.css';

export default function AppPromotion() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>📱 Mobile App</div>
          <h2 className={styles.title}>Order Faster with the Maiz App</h2>
          <p className={styles.desc}>
            Get exclusive app-only deals, track your orders in real-time, and enjoy a seamless ordering experience.
          </p>
          <ul className={styles.features}>
            <li>✅ Exclusive app-only discounts</li>
            <li>✅ Real-time order tracking</li>
            <li>✅ Save your favorite orders</li>
            <li>✅ Quick reorder with one tap</li>
          </ul>
          <div className={styles.storeButtons}>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeLogo}>🍎</span>
              <div className={styles.storeText}>
                <span className={styles.storeSmall}>Download on the</span>
                <span className={styles.storeLarge}>App Store</span>
              </div>
            </a>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeLogo}>▶</span>
              <div className={styles.storeText}>
                <span className={styles.storeSmall}>Get it on</span>
                <span className={styles.storeLarge}>Google Play</span>
              </div>
            </a>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.phone}>
            <div className={styles.phoneScreen}>
              <div className={styles.screenHeader}>🌽 Maiz</div>
              <div className={styles.screenItem}>
                <span>🍕 Pizza Order</span>
                <span className={styles.screenBadge}>Delivered</span>
              </div>
              <div className={styles.screenItem}>
                <span>🍔 Burger Combo</span>
                <span className={styles.screenBadge2}>On the way</span>
              </div>
              <div className={styles.screenStats}>
                <div className={styles.screenStat}>
                  <span className={styles.screenStatNum}>24</span>
                  <span>Orders</span>
                </div>
                <div className={styles.screenStat}>
                  <span className={styles.screenStatNum}>PKR 120</span>
                  <span>Saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
