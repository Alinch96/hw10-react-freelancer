import BusFacility from './BusFacility';
import styles from './BusCard.module.css';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import useSelectFromState from '@/hooks/useSelectFromState';
import clsx from 'clsx';
import actionCreators from '@/reducers/actionCreators';

export default function BusCard({ bus }) {

    const {dispatch, busesFavorites} = useSelectFromState();
    const isFavorite = busesFavorites.includes(bus.id);
    const {toggleBusFavorite} = actionCreators;
    

  const isPremium = bus.places > 60 || bus.facilities.length >= 7;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={i} className={styles.starIcon} />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarIcon key="half" className={`${styles.starIcon} ${styles.halfStar}`} />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<StarIcon key={`empty-${i}`} className={`${styles.starIcon} ${styles.emptyStar}`} />);
    }
    
    return stars;
  };

  return (
    <div id={`bus-${bus.id}`} className={clsx(styles.busCard, isPremium && styles.premiumCard)}>
      {isPremium && (
        <div className={styles.premiumBadge}>
          <LocalOfferIcon className={styles.badgeIcon} />
          <span className={styles.badgeText}>Преміум</span>
        </div>
      )}
      
      <div className={styles.cardContent}>
        <div className={styles.topSection}>
          <div className={styles.carrierInfo}>
            <div className={styles.carrierLogo}>
              <img 
                src={bus.photo} 
                alt={bus.carrier} 
                className={styles.logo}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/100x60/1976d2/ffffff?text=${encodeURIComponent(bus.carrier.substring(0, 3))}`;
                }}
              />
            </div>
            <div className={styles.carrierDetails}>
              <div className={styles.carrierHeader}>
                <DirectionsBusIcon className={styles.carrierIcon} />
                <h3 className={styles.carrierName}>{bus.carrier}</h3>
              </div>
              <div className={styles.ratingSection}>
                <div className={styles.starsContainer}>
                  {renderStars(bus.rating)}
                </div>
                <span className={styles.ratingValue}>{bus.rating}</span>
              </div>
            </div>
          </div>
          
          <div className={styles.placesSection}>
            <div className={styles.placesBadge}>
              <EventSeatIcon className={styles.seatIcon} />
              <div className={styles.placesInfo}>
                <span className={styles.placesCount}>{bus.places}</span>
                <span className={styles.placesLabel}>вільних місць</span>
              </div>
            </div>
            <div className={styles.timeInfo}>
              <AccessTimeIcon className={styles.timeIcon} />
              <span className={styles.timeText}>{bus.time}</span>
            </div>
          </div>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.facilitiesSection}>
          <h4 className={styles.sectionTitle}>
            <span className={styles.titleAccent}>Оснащення</span> автобуса
          </h4>
          <div className={styles.facilitiesGrid}>
            {bus.facilities.map((facility, index) => {
              const isImportant = ['wifi', 'power', 'airline_seat_recline_normal', 'airline_seat_recline_extra'].includes(facility.icon);
              return (
                <div 
                  key={index} 
                  className={isImportant ? styles.importantWrapper : ''}
                >
                  <BusFacility facility={facility} />
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.bottomSection}>
          <div className={styles.pricing}>
            <div className={styles.priceInfo}>
              <span className={styles.priceLabel}>Від</span>
              <div className={styles.priceContainer}>
                <span className={styles.priceValue}>{bus.price}</span>
                <span className={styles.currency}>₴</span>
              </div>
              <span className={styles.priceNote}>за місце</span>
            </div>
            <div className={styles.discountBadge}>
              <span className={styles.discountText}>-15% при бронюванні онлайн</span>
            </div>
          </div>
          
          <div className={styles.actions}>
            <button 
              className={styles.selectButton}
              onClick={() => {
                dispatch(toggleBusFavorite(bus.id));
                console.log(isFavorite);
              }}
            >
              <span className={styles.buttonText}>{isFavorite ? 'Видалити з улюблених' : 'Додати до улюблених'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}