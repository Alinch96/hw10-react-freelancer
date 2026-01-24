import clsx from 'clsx';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import { NavLink } from 'react-router';
import styles from './Header.module.css';

const Header = () => {
  const buildLinkClass = ({ isActive }) =>
    clsx(styles.link, isActive && styles.active);
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav>
          <ul className={styles.linksList}>
            <li>
              <NavLink to='/' className={buildLinkClass}>
                Домашня
              </NavLink>
            </li>
            <li>
              <NavLink
                to='/buses'
                className={buildLinkClass}
              >
                Автобуси
              </NavLink>
            </li>
            <li>
              <NavLink
                to='/hotels'
                className={buildLinkClass}
              >
               Готелі
              </NavLink>
            </li>
            <li>
              <NavLink
                to='/results'
                className={buildLinkClass}
              >
                Результати
              </NavLink>
            </li>
          </ul>
        </nav>
       <ThemeToggle />
      </div>
    </header>
  );
}

export default Header