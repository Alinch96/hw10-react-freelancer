import clsx from 'clsx';
import ItemsList from '@/components/ItemsList/ItemsList';
import BusCard from '@/components/BusCard/BusCard';
import buses from '@/data/buses';
import styles from './BusesPage.module.css';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const BusesPage = () => {
  const totalPlaces = buses.reduce((acc, bus) => acc + bus.places, 0);
  const averagePlaces = Math.round(totalPlaces / buses.length);

  return (
    <section className={styles.section}>
      <div className={clsx('container', styles.container)}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.iconContainer}>
              <DirectionsBusIcon className={styles.mainIcon} />
            </div>
            <div className={styles.titleGroup}>
              <h1 className={styles.title}>Автобуси Київ → Краків</h1>
              <div className={styles.dateInfo}>
                <AccessTimeIcon className={styles.dateIcon} />
                <span className={styles.date}>30 СІЧНЯ 2024</span>
                <span className={styles.duration}>~16 год 30 хв у дорозі</span>
              </div>
            </div>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{buses.length}</div>
              <div className={styles.statLabel}>доступних автобусів</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{totalPlaces}</div>
              <div className={styles.statLabel}>вільних місць всього</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{averagePlaces}</div>
              <div className={styles.statLabel}>місць в середньому</div>
            </div>
          </div>
        </div>        
        <div className={styles.content}>
          <div className={styles.contentHeader}>
            <h2 className={styles.contentTitle}>Оберіть автобус</h2>
          </div>
          
          <div className={styles.resultsInfo}>
            <span className={styles.resultsCount}>
              Знайдено <strong>{buses.length}</strong> автобусів
            </span>
            <div className={styles.highlight}>
              <span className={styles.highlightIcon}>⭐</span>
              <span className={styles.highlightText}>Преміум-автобуси відзначені знаком</span>
            </div>
          </div>
          
          <ItemsList
            items={buses}
            renderItem={(bus) => <BusCard bus={bus} />}
            className={styles.busesList}
            listClassName={styles.customList}
            itemClassName={styles.customListItem}
          />
          
          
        </div>
      </div>
    </section>
  );
};

export default BusesPage;