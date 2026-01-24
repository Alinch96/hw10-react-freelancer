import React from 'react';
import { Link } from 'react-router';
import clsx from 'clsx';
import useSelectFromState from "@/hooks/useSelectFromState";
import busesData from "@/data/buses";
import hotelsData from "@/data/hotels";
import styles from './ResultsPage.module.css';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import HotelIcon from '@mui/icons-material/Hotel';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ResultsPage = () => {
    const {busesFavorites, hotelsFavorites} = useSelectFromState();

    const selectedBuses = busesData.filter(bus => busesFavorites.includes(bus.id));
    const selectedHotels = hotelsData.filter(hotel => hotelsFavorites.includes(hotel.id));
    const totalSelected = selectedBuses.length + selectedHotels.length;

    return (
        <div className={styles.resultsPage}>
            <div className={clsx('container', styles.container)}>
                {/* Заголовок страницы */}
                <div className={styles.header}>
                    <div className={styles.headerContent}>
                        <h1 className={styles.title}>Ваш вибір</h1>
                        <p className={styles.subtitle}>
                            Обрано {totalSelected} елементів для подорожі
                        </p>
                    </div>
                    
                    <div className={styles.stats}>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>
                                <DirectionsBusIcon />
                            </div>
                            <div className={styles.statInfo}>
                                <div className={styles.statNumber}>{selectedBuses.length}</div>
                                <div className={styles.statLabel}>автобусів</div>
                            </div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon}>
                                <HotelIcon />
                            </div>
                            <div className={styles.statInfo}>
                                <div className={styles.statNumber}>{selectedHotels.length}</div>
                                <div className={styles.statLabel}>готелів</div>
                            </div>
                        </div>
                    </div>
                </div>

                <main className={styles.mainContent}>
                    {selectedBuses.length > 0 && (
                        <section className={styles.section}>
                            <div className={styles.sectionHeader}>
                                <div className={styles.sectionTitleContainer}>
                                    <DirectionsBusIcon className={styles.sectionIcon} />
                                    <h2 className={styles.sectionTitle}>Обрані автобуси</h2>
                                </div>
                                <span className={styles.sectionCount}>
                                    {selectedBuses.length} шт
                                </span>
                            </div>
                            
                            <div className={styles.cardsGrid}>
                                {selectedBuses.map(bus => (
                                    <Link 
                                        key={bus.id} 
                                      to={`/buses#bus-${bus.id}`}
                                        className={styles.card}
                                    >
                                        <div className={styles.cardContent}>
                                            <div className={styles.cardHeader}>
                                                <img 
                                                    src={bus.photo} 
                                                    alt={bus.carrier}
                                                    className={styles.cardImage}
                                                    onError={(e) => {
                                                        e.target.src = `https://via.placeholder.com/80x50/1976d2/ffffff?text=${encodeURIComponent(bus.carrier.substring(0, 2))}`;
                                                    }}
                                                />
                                                <div className={styles.cardTitleGroup}>
                                                    <h3 className={styles.cardTitle}>{bus.carrier}</h3>
                                                    <div className={styles.cardBadge}>
                                                        <CheckCircleIcon className={styles.badgeIcon} />
                                                        <span>Обрано</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className={styles.cardInfo}>
                                                <div className={styles.infoRow}>
                                                    <span className={styles.infoLabel}>Місць:</span>
                                                    <span className={styles.infoValue}>{bus.places}</span>
                                                </div>
                                                <div className={styles.infoRow}>
                                                    <span className={styles.infoLabel}>Зручності:</span>
                                                    <span className={styles.infoValue}>{bus.facilities.length}</span>
                                                </div>
                                            </div>
                                            
                                            <div className={styles.cardFooter}>
                                                <div className={styles.facilitiesPreview}>
                                                    {bus.facilities.slice(0, 3).map((facility, index) => (
                                                        <span key={index} className={styles.facilityTag}>
                                                            {facility.name.split(' ')[0]}
                                                        </span>
                                                    ))}
                                                    {bus.facilities.length > 3 && (
                                                        <span className={styles.moreTag}>
                                                            +{bus.facilities.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className={styles.cardArrow}>
                                                    <ArrowForwardIcon />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                    {selectedHotels.length > 0 && (
                        <section className={styles.section}>
                            <div className={styles.sectionHeader}>
                                <div className={styles.sectionTitleContainer}>
                                    <HotelIcon className={styles.sectionIcon} />
                                    <h2 className={styles.sectionTitle}>Обрані готелі</h2>
                                </div>
                                <span className={styles.sectionCount}>
                                    {selectedHotels.length} шт
                                </span>
                            </div>
                            
                            <div className={styles.cardsGrid}>
                                {selectedHotels.map(hotel => (
                                    <Link 
                                        key={hotel.id} 
                                         to={`/hotels#hotel-${hotel.id}`}
                                        className={styles.card}
                                    >
                                        <div className={styles.cardContent}>
                                            <div className={styles.cardHeader}>
                                                <img 
                                                    src={hotel.photo} 
                                                    alt={hotel.name}
                                                    className={styles.cardImage}
                                                    onError={(e) => {
                                                        e.target.src = `https://via.placeholder.com/80x50/e53935/ffffff?text=${hotel.name.substring(0, 2)}`;
                                                    }}
                                                />
                                                <div className={styles.cardTitleGroup}>
                                                    <h3 className={styles.cardTitle}>{hotel.name}</h3>
                                                    <div className={styles.ratingBadge}>
                                                        <span className={styles.ratingValue}>{hotel.rating}</span>
                                                        <span className={styles.ratingText}>рейтинг</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className={styles.cardInfo}>
                                                <div className={styles.infoRow}>
                                                    <span className={styles.infoLabel}>Локація:</span>
                                                    <span className={clsx(styles.infoValue, styles.location)}>
                                                        {hotel.location.split(',')[0]}
                                                    </span>
                                                </div>
                                                <div className={styles.infoRow}>
                                                    <span className={styles.infoLabel}>Зручності:</span>
                                                    <span className={styles.infoValue}>{hotel.facilities.length}</span>
                                                </div>
                                            </div>
                                            
                                            <div className={styles.cardFooter}>
                                                <div className={styles.facilitiesPreview}>
                                                    {hotel.facilities.slice(0, 3).map((facility, index) => (
                                                        <span key={index} className={styles.facilityTag}>
                                                            {facility.name.split(' ')[0]}
                                                        </span>
                                                    ))}
                                                    {hotel.facilities.length > 3 && (
                                                        <span className={styles.moreTag}>
                                                            +{hotel.facilities.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className={styles.cardArrow}>
                                                    <ArrowForwardIcon />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                    {totalSelected === 0 && (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>📋</div>
                            <h3 className={styles.emptyTitle}>Немає обраних елементів</h3>
                            <p className={styles.emptyText}>
                                Оберіть автобуси та готелі на сторінках пошуку, щоб вони з'явилися тут.
                            </p>
                            <div className={styles.emptyActions}>
                                <Link to="/buses" className={styles.emptyButton}>
                                    <DirectionsBusIcon />
                                    <span>Перейти до автобусів</span>
                                </Link>
                                <Link to="/hotels" className={styles.emptyButton}>
                                    <HotelIcon />
                                    <span>Перейти до готелів</span>
                                </Link>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default ResultsPage;