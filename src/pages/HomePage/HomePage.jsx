import React from 'react';
import { Link } from 'react-router';
import clsx from 'clsx';
import styles from './HomePage.module.css';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import HotelIcon from '@mui/icons-material/Hotel';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PeopleIcon from '@mui/icons-material/People';

const HomePage = () => {
  const features = [
    {
      icon: <SearchIcon />,
      title: 'Швидкий пошук',
      description: 'Знайдіть ідеальні автобуси та готелі за кілька кліків'
    },
    {
      icon: <StarIcon />,
      title: 'Надійні перевізники',
      description: 'Тільки перевірені компанії з високим рейтингом'
    },
    {
      icon: <AccessTimeIcon />,
      title: 'Миттєве бронювання',
      description: 'Бронюйте онлайн з миттєвим підтвердженням'
    },
    {
      icon: <CheckCircleIcon />,
      title: 'Гарантія якості',
      description: 'Найкращі пропозиції з гарантією найнижчих цін'
    }
  ];


  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={clsx('container', styles.heroContainer)}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Подорожуйте з комфортом
              <span className={styles.highlight}>Київ → Краків</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Знайдіть ідеальні автобуси та забронюйте найкращі готелі в один клік.
              Швидко, зручно та вигідно.
            </p>
            
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>автобусів щодня</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>100+</div>
                <div className={styles.statLabel}>готелів у Кракові</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>підтримка клієнтів</div>
              </div>
            </div>

            <div className={styles.heroActions}>
              <Link to="/buses" className={clsx(styles.heroButton, styles.primary)}>
                <DirectionsBusIcon className={styles.buttonIcon} />
                <span>Шукати автобуси</span>
              </Link>
              <Link to="/hotels" className={clsx(styles.heroButton, styles.secondary)}>
                <HotelIcon className={styles.buttonIcon} />
                <span>Шукати готелі</span>
              </Link>
            </div>
          </div>
          
          <div className={styles.heroImage}>
            <div className={styles.imagePlaceholder}>
              <div className={styles.busAnimation}>🚌</div>
              <div className={styles.hotelAnimation}>🏨</div>
              <div className={styles.routeLine}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Чому обирають нас?</h2>
            <p className={styles.sectionSubtitle}>
              Ми робимо вашу подорож простою та комфортною
            </p>
          </div>
          
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Готові до подорожі?</h2>
              <p className={styles.ctaText}>
                Почніть планування вашої мандрівки прямо зараз. 
                Знайдіть ідеальні варіанти за найкращими цінами.
              </p>
              <div className={styles.ctaStats}>
                <div className={styles.ctaStat}>
                  <PeopleIcon className={styles.ctaStatIcon} />
                  <div>
                    <div className={styles.ctaStatNumber}>10,000+</div>
                    <div className={styles.ctaStatLabel}>задоволених клієнтів</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.ctaActions}>
              <Link to="/buses" className={clsx(styles.ctaButton, styles.primary)}>
                <DirectionsBusIcon />
                <span>Почати пошук</span>
              </Link>
              <Link to="/results" className={clsx(styles.ctaButton, styles.outline)}>
                <span>Мій вибір</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;