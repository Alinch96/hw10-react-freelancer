import React from "react";
import { Link } from "react-router";
import clsx from "clsx";
import styles from "./NotFoundPage.module.css";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import HotelIcon from "@mui/icons-material/Hotel";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const NotFoundPage = () => {
  const popularDestinations = [
    {
      name: "Автобуси Київ → Краків",
      path: "/buses",
      icon: <DirectionsBusIcon />,
    },
    { name: "Готелі у Кракові", path: "/hotels", icon: <HotelIcon /> },
    { name: "Мій вибір", path: "/results", icon: <SearchIcon /> },
    { name: "Головна сторінка", path: "/", icon: <HomeIcon /> },
  ];

  return (
    <div className={styles.notFoundPage}>
      <div className={clsx("container", styles.container)}>
        <div className={styles.mainContent}>
          <div className={styles.errorCode}>
            <span className={styles.number}>4</span>
            <div className={styles.busIcon}>🚌</div>
            <span className={styles.number}>4</span>
          </div>

          <div className={styles.errorContent}>
            <h1 className={styles.title}>Сторінку не знайдено</h1>

            <div className={styles.message}>
              <p className={styles.text}>
                Схоже, що ця сторінка зникла з маршруту. Можливо, ви ввели
                неправильну адресу або сторінка була переміщена.
              </p>
              <p className={styles.suggestion}>
                Але не хвилюйтесь! Ще багато цікавих маршрутів чекають на вас.
              </p>
            </div>
            <div className={styles.primaryActions}>
              <Link to="/" className={styles.homeButton}>
                <ArrowBackIcon className={styles.buttonIcon} />
                <span>На головну сторінку</span>
              </Link>

              <button
                onClick={() => window.history.back()}
                className={styles.backButton}
              >
                <span>Повернутися назад</span>
              </button>
            </div>
          </div>

          <div className={styles.destinations}>
            <h2 className={styles.destinationsTitle}>Популярні напрямки</h2>
            <p className={styles.destinationsSubtitle}>
              Можливо, ви шукали одне з цих:
            </p>

            <div className={styles.destinationsGrid}>
              {popularDestinations.map((destination, index) => (
                <Link
                  key={index}
                  to={destination.path}
                  className={styles.destinationCard}
                >
                  <div className={styles.destinationIcon}>
                    {destination.icon}
                  </div>
                  <span className={styles.destinationName}>
                    {destination.name}
                  </span>
                  <div className={styles.destinationArrow}>→</div>
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.tips}>
            <h3 className={styles.tipsTitle}>Поради для пошуку</h3>
            <div className={styles.tipsGrid}>
              <div className={styles.tipCard}>
                <div className={styles.tipNumber}>1</div>
                <div className={styles.tipContent}>
                  <h4>Перевірте адресу</h4>
                  <p>Переконайтеся, що URL введено правильно</p>
                </div>
              </div>

              <div className={styles.tipCard}>
                <div className={styles.tipNumber}>2</div>
                <div className={styles.tipContent}>
                  <h4>Використовуйте пошук</h4>
                  <p>Знайдіть потрібну інформацію через головну сторінку</p>
                </div>
              </div>

              <div className={styles.tipCard}>
                <div className={styles.tipNumber}>3</div>
                <div className={styles.tipContent}>
                  <h4>Зв'яжіться з нами</h4>
                  <p>Якщо проблема повторюється, напишіть нам</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.decorations}>
          <div className={clsx(styles.decoration, styles.bus)}>🚌</div>
          <div className={clsx(styles.decoration, styles.hotel)}>🏨</div>
          <div className={clsx(styles.decoration, styles.luggage)}>🧳</div>
          <div className={clsx(styles.decoration, styles.map)}>🗺️</div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
