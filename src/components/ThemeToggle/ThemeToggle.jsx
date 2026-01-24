import styles from './ThemeToggle.module.css';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import useSelectFromState from '../../hooks/useSelectFromState';
import actionCreators from '@/reducers/actionCreators';
import clsx from 'clsx';

export default function ThemeToggle({ 
  variant = 'default', 
  position = 'relative'  
}) {

const {isDarkMode, dispatch} = useSelectFromState();

  const themeText = isDarkMode ? 'Світла тема' : 'Темна тема';
  const ThemeIcon = isDarkMode ? Brightness7Icon : Brightness4Icon;
  const {toggleDarkMode} = actionCreators;

  const handleClick = () => {
    dispatch(toggleDarkMode());

    const root = document.documentElement;
    root.classList.add('theme-transition');
    setTimeout(() => {
      root.classList.remove('theme-transition');
    }, 300);
  };

  const containerClass = clsx(styles.themeToggle, styles[variant], styles[position]);

  return (
    <button
      className={containerClass}
      onClick={handleClick}
      aria-label={themeText}
      title={themeText}
    >
      <div className={`${styles.toggleTrack} ${isDarkMode ? styles.dark : styles.light}`}>
        <div className={styles.toggleThumb}>
          <ThemeIcon className={styles.icon} />
        </div>
    
        {variant !== 'compact' && variant !== 'icon-only' && (
          <span className={styles.text}>{themeText}</span>
        )}
        
        {variant === 'compact' && (
          <>
            <span className={`${styles.compactIcon} ${!isDarkMode ? styles.active : ''}`}>
              <Brightness7Icon />
            </span>
            <span className={`${styles.compactIcon} ${isDarkMode ? styles.active : ''}`}>
              <Brightness4Icon />
            </span>
          </>
        )}
      </div>
    </button>
  );
}