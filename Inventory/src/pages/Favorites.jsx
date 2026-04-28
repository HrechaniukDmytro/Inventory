import React, { useMemo } from 'react';
import { useInventory } from '../store/InventoryContext';
import { useFavorites } from '../hooks/useFavorites';
import FavoritesBar from '../components/gallery/FavoritesBar';
import InventoryGallery from '../components/gallery/InventoryGallery';

const Favorites = () => {
  const { inventory, loading, error } = useInventory();
  const { favoriteIds, isFavorite, toggleFavorite, clearFavorites } = useFavorites();

  const favoriteItems = useMemo(
    () => inventory.filter((item) => favoriteIds.includes(String(item.id))),
    [inventory, favoriteIds]
  );

  return (
    <div className="page">
      <FavoritesBar favoritesCount={favoriteIds.length} />
      <div className="page-header page-header--with-action">
        <div>
          <h1>Улюблені елементи</h1>
          <p>Тут відображаються інвентарі, які ви позначили сердечком.</p>
        </div>
        {favoriteIds.length > 0 && (
          <button type="button" className="danger-outline-btn" onClick={clearFavorites}>
            Очистити улюблені
          </button>
        )}
      </div>
      <InventoryGallery
        items={favoriteItems}
        loading={loading}
        error={error}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        emptyTitle="Улюблених елементів поки немає"
        emptyDescription="Поверніться в галерею та натисніть ❤️ на картці."
      />
    </div>
  );
};

export default Favorites;
