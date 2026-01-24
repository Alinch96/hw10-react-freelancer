import clsx from 'clsx';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer>
        <div className={clsx( "container", styles.footerContainer )}>
            <div className={styles.bookingInfo}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>ℹ️ Інформація про бронювання</h3>
              <ul className={styles.infoList}>
                <li>Безкоштовна відміна за 24 години до відправлення</li>
                <li>Електронні квиети - без паперового носія</li>
                <li>Миттєве підтвердження бронювання</li>
                <li>Підтримка клієнтів 24/7</li>
              </ul>
            </div>
            <div className={styles.contactCard}>
              <h3 className={styles.contactTitle}>📞 Допомога</h3>
              <p className={styles.contactText}>
                Маєте питання? Телефонуйте нам:
                <br />
                <a href="tel:+380441234567" className={styles.phoneLink}>
                  +380 (44) 123-45-67
                </a>
              </p>
            </div>
          </div>
            </div>
    </footer>
  )
}

export default Footer