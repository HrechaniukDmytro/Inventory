import { useEffect, useMemo, useState } from 'react';

const FAVORITES_STORAGE_KEY = 'inventory-favorites';

const readFavoritesFromStorage = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const useFavorites = () => {
  const [favoriteIds, setFavoriteIds] = useState(readFavoritesFromStorage);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const isFavorite = (id) => favoriteSet.has(String(id));

  const addToFavorites = (id) => {
    const normalizedId = String(id);
    setFavoriteIds((prev) => (prev.includes(normalizedId) ? prev : [...prev, normalizedId]));
  };

  const removeFromFavorites = (id) => {
    const normalizedId = String(id);
    setFavoriteIds((prev) => prev.filter((favoriteId) => favoriteId !== normalizedId));
  };

  const toggleFavorite = (id) => {
    if (isFavorite(id)) {
      removeFromFavorites(id);
      return;
    }
    addToFavorites(id);
  };

  const clearFavorites = () => {
    setFavoriteIds([]);
  };

  return {
    favoriteIds,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    clearFavorites,
  };
};
