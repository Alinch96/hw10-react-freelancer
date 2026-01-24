import React from 'react';
import clsx from 'clsx';
import styles from './ItemsList.module.css';

const ItemsList = ({ 
  items, 
  renderItem,
  className,
  listClassName,
  itemClassName,
  tag: Tag = 'ul'
}) => {
  if (!items || items.length === 0) {
    return (
      <div className={clsx(styles.emptyContainer, className)}>
        <p className={styles.emptyText}>Немає елементів для відображення</p>
      </div>
    );
  }

  return (
    <Tag 
      className={clsx(
        styles.itemsList,
        Tag === 'ul' && styles.unordered,
        Tag === 'ol' && styles.ordered,
        Tag === 'div' && styles.divContainer,
        listClassName
      )}
    >
      {items.map((item) => (
        <li 
          key={item.id} 
          className={clsx(styles.listItem, itemClassName)}
        >
          {renderItem(item)}
        </li>
      ))}
    </Tag>
  );
};

export default ItemsList;