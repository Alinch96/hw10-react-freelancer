import React from 'react';
import clsx from 'clsx';
import ItemsList from '@/components/ItemsList/ItemsList';
import HotelCard from '@/components/HotelCard/HotelCard';
import hotels from '@/data/hotels';
import styles from './HotelsPage.module.css';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import HotelIcon from '@mui/icons-material/Hotel';


const HotelsPage = () => {
  const averageRating = (hotels.reduce((acc, hotel) => acc + hotel.rating, 0) / hotels.length).toFixed(1);
  const hotelsWithHighRating = hotels.filter(hotel => hotel.rating >= 8.5).length;

  return (
    <section className={styles.section}>
      <div className={clsx('container', styles.container)}>
        <div className={styles.header}>
          <div className={styles.headerMain}>
            <div className={styles.iconContainer}>
              <HotelIcon className={styles.mainIcon} />
            </div>
            <div>
              <h1 className={styles.title}>
                <LocationOnIcon className={styles.locationIcon} />
                Готелі у Кракові
              </h1>
              <div className={styles.subtitle}>
                <span className={styles.date}>31 СІЧНЯ - 3 ЛЮТОГО 2024</span>
                <span className={styles.guests}>• 2 дорослих • 3 ночі</span>
              </div>
            </div>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>🏨</div>
              <div className={styles.statValue}>{hotels.length}</div>
              <div className={styles.statLabel}>готелів доступно</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>⭐</div>
              <div className={styles.statValue}>{averageRating}</div>
              <div className={styles.statLabel}>середній рейтинг</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>👍</div>
              <div className={styles.statValue}>{hotelsWithHighRating}</div>
              <div className={styles.statLabel}>високий рейтинг (8.5+)</div>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.contentHeader}>
            <div>
              <h2 className={styles.contentTitle}>Рекомендовані готелі</h2>
              <p className={styles.contentSubtitle}>
                Готелі з найвищим рейтингом та позитивними відгуками
              </p>
            </div>
        
          </div>
          
          <ItemsList
            items={hotels}
            renderItem={(hotel) => <HotelCard hotel={hotel} />}
            className={styles.hotelsList}
            listClassName={styles.hotelsListContainer}
            itemClassName={styles.hotelListItem}
          />
        </div>
      </div>
    </section>
  );
};

export default HotelsPage;