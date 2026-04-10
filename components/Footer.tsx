import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span>🌽</span>
              <span className={styles.logoText}>Maiz</span>
            </div>
            <p className={styles.brandDesc}>
              Your go-to platform for restaurant discovery, food ordering, and table reservations.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social}>📘</a>
              <a href="#" className={styles.social}>📸</a>
              <a href="#" className={styles.social}>🐦</a>
            </div>
          </div>
          <div className={styles.links}>
            <h4 className={styles.linkTitle}>Company</h4>
            <a href="#" className={styles.link}>About Us</a>
            <a href="#" className={styles.link}>Careers</a>
            <a href="#" className={styles.link}>Blog</a>
            <a href="#" className={styles.link}>Press</a>
          </div>
          <div className={styles.links}>
            <h4 className={styles.linkTitle}>Support</h4>
            <a href="#" className={styles.link}>Help Center</a>
            <a href="#" className={styles.link}>Contact Us</a>
            <a href="#" className={styles.link}>Privacy Policy</a>
            <a href="#" className={styles.link}>Terms of Service</a>
          </div>
          <div className={styles.links}>
            <h4 className={styles.linkTitle}>For Restaurants</h4>
            <a href="#" className={styles.link}>Partner With Us</a>
            <a href="#" className={styles.link}>Business Portal</a>
            <a href="#" className={styles.link}>Advertise</a>
            <a href="#" className={styles.link}>Promotions</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2024 Maiz. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy</a>
            <a href="#" className={styles.bottomLink}>Terms</a>
            <a href="#" className={styles.bottomLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
