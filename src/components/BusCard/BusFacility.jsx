import * as Icons from '@mui/icons-material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import styles from './BusFacility.module.css';

function BusFacility({ facility }) {
  const getIconComponent = (iconName) => {
    const componentName = iconName
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
    
    const iconKey = `${componentName}Icon`;

    return Icons[iconKey] || Icons[componentName] || HelpOutlineIcon;
  };

  const IconComponent = getIconComponent(facility.icon);

  return (
    <div className={styles.busFacility}>
      <IconComponent className={styles.icon} />
      <span className={styles.text}>{facility.name}</span>
    </div>
  );
}

export default BusFacility;