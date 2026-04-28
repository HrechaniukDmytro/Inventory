import React from 'react';
import { useInventory } from '../store/InventoryContext';
import { useFavorites } from '../hooks/useFavorites';
import FavoritesBar from '../components/gallery/FavoritesBar';
import InventoryGallery from '../components/gallery/InventoryGallery';

const Gallery = () => {
  const { inventory, loading, error } = useInventory();
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="page">
      <FavoritesBar favoritesCount={favoriteIds.length} />
      <div className="page-header">
        <h1>Галерея інвентарю</h1>
        <p>Оберіть елемент, щоб переглянути деталі, або додайте його в улюблені.</p>
      </div>
      <InventoryGallery
        items={inventory}
        loading={loading}
        error={error}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
};

export default Gallery;
