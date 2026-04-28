import React from 'react';
import { API_BASE_URL } from '../../services/inventoryApi';

const getPhotoUrl = (item) => {
  if (item.photo_url) {
    return item.photo_url.startsWith('/') ? `${API_BASE_URL}${item.photo_url}` : item.photo_url;
  }
  return `${API_BASE_URL}/inventory/${item.id}/photo`;
};

const InventoryCard = ({ item, onOpen, isFavorite, onToggleFavorite }) => {
  return (
    <article className="gallery-card">
      <button
        type="button"
        className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
        onClick={() => onToggleFavorite(item.id)}
        aria-label={isFavorite ? 'Видалити з улюблених' : 'Додати в улюблені'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
      <button type="button" className="gallery-card__clickable" onClick={() => onOpen(item)}>
        <img
          src={getPhotoUrl(item)}
          alt={item.inventory_name || item.name}
          className="gallery-card__image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = 'https://placehold.co/600x420/1f2937/e2e8f0?text=No+Photo';
          }}
        />
        <div className="gallery-card__body">
          <h3>{item.inventory_name || item.name}</h3>
          <p>{item.description || 'Опис відсутній'}</p>
        </div>
      </button>
    </article>
  );
};

export default InventoryCard;
