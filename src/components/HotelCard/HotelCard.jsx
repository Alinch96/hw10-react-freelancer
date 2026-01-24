import BusFacility from "../BusCard/BusFacility";
import styles from "./HotelCard.module.css";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import clsx from "clsx";
import useSelectFromState from '@/hooks/useSelectFromState';
import actionCreators from '@/reducers/actionCreators';

export default function HotelCard({ hotel }) {

   const {dispatch, hotelsFavorites} = useSelectFromState();
      const isFavorite = hotelsFavorites.includes(hotel.id);
      const {toggleHotelFavorite} = actionCreators;
      
  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = (rating / 2) % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={`full-${i}`} className={styles.starFull} />);
    }

    if (hasHalfStar) {
      stars.push(<StarHalfIcon key="half" className={styles.starHalf} />);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <StarBorderIcon key={`empty-${i}`} className={styles.starEmpty} />,
      );
    }

    return stars;
  };

  const isPopular = hotel.rating > 8.5;

  return (
    <div id={`hotel-${hotel.id}`} className={clsx(styles.hotelCard, isPopular && styles.popularCard)}>
      {isPopular && (
        <div className={styles.popularBadge}>
          <span className={styles.badgeText}>Популярний</span>
        </div>
      )}

      <div className={styles.cardContent}>
        <div className={styles.topSection}>
          <div className={styles.hotelImage}>
            <img
              src={hotel.photo}
              alt={hotel.name}
              className={styles.image}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/400x300/1976d2/ffffff?text=${encodeURIComponent(hotel.name.substring(0, 10))}`;
              }}
            />
          </div>

          <div className={styles.hotelInfo}>
            <div className={styles.header}>
              <h3 className={styles.hotelName}>{hotel.name}</h3>
              <div className={styles.ratingSection}>
                <div className={styles.ratingBadge}>
                  <span className={styles.ratingScore}>{hotel.rating}</span>
                  <div className={styles.stars}>
                    {renderRatingStars(hotel.rating)}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.location}>
              <LocationOnIcon className={styles.locationIcon} />
              <span className={styles.locationText}>{hotel.location}</span>
            </div>
          </div>
        </div>
        <div className={styles.facilitiesSection}>
          <h4 className={styles.sectionTitle}>
            <span className={styles.titleAccent}>Оснащення</span> готелю
          </h4>
          <div className={styles.facilitiesGrid}>
            {hotel.facilities.map((facility, index) => {
              const isImportant = [
                "breakfast_dining",
                "wifi",
                "airport_shuttle",
                "local_parking",
              ].includes(facility.icon);
              return (
                <div
                  key={index}
                  className={isImportant ? styles.importantFacilityWrapper : ""}
                >
                  <BusFacility
                    facility={facility}
                    className={isImportant ? styles.accent : ""}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.bookButton} onClick={() => {
            dispatch(toggleHotelFavorite(hotel.id));
            console.log(isFavorite);
          }}>
            <span className={styles.buttonIcon}>🏨</span>
            <span className={styles.buttonText}>{isFavorite ? "Прибрати з улюблених" : "Додати до улюблених"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
