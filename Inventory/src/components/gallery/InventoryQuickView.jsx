import React from 'react';
import { API_BASE_URL } from '../../services/inventoryApi';

const getPhotoUrl = (item) => {
  if (item.photo_url) {
    return item.photo_url.startsWith('/') ? `${API_BASE_URL}${item.photo_url}` : item.photo_url;
  }
  return `${API_BASE_URL}/inventory/${item.id}/photo`;
};

const InventoryQuickView = ({ item, onClose, isFavorite, onToggleFavorite }) => {
  if (!item) {
    return null;
  }

  return (
    <div className="quick-view-overlay" onClick={onClose}>
      <div className="quick-view" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="quick-view__close" onClick={onClose} aria-label="Закрити">
          ×
        </button>
        <img
          src={getPhotoUrl(item)}
          alt={item.inventory_name || item.name}
          className="quick-view__image"
          onError={(event) => {
            event.currentTarget.src = 'https://placehold.co/900x560/1f2937/e2e8f0?text=No+Photo';
          }}
        />
        <div className="quick-view__content">
          <h2>{item.inventory_name || item.name}</h2>
          <p>{item.description || 'Опис відсутній'}</p>
          <button type="button" className="quick-view__favorite" onClick={() => onToggleFavorite(item.id)}>
            {isFavorite ? 'Прибрати з улюблених ❤️' : 'Додати в улюблені 🤍'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryQuickView;
