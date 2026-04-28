import React, { useState } from 'react';
import InventoryCard from './InventoryCard';
import InventoryQuickView from './InventoryQuickView';

const SkeletonCard = () => (
  <div className="gallery-card skeleton-card">
    <div className="skeleton skeleton-image" />
    <div className="gallery-card__body">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
    </div>
  </div>
);

const InventoryGallery = ({
  items,
  loading,
  error,
  isFavorite,
  onToggleFavorite,
  emptyTitle = 'Нічого не знайдено',
  emptyDescription = 'Спробуйте оновити список або додати нові позиції інвентарю.',
}) => {
  const [selectedItem, setSelectedItem] = useState(null);

  if (loading) {
    return (
      <div className="gallery-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <p>Помилка: {error}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty gallery-empty">
        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
      </div>
    );
  }

  return (
    <>
      <section className="gallery-grid">
        {items.map((item) => (
          <InventoryCard
            key={item.id}
            item={item}
            onOpen={setSelectedItem}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </section>
      <InventoryQuickView
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        isFavorite={selectedItem ? isFavorite(selectedItem.id) : false}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
};

export default InventoryGallery;
