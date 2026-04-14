import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getInventoryById, API_BASE_URL } from '../../services/inventoryApi';

const InventoryDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getInventoryById(id);
        setItem(data);
      } catch {
        setError('Помилка завантаження');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="page">
        <div className="loading">
          <p>Завантаження...</p>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="page">
        <div className="error">
          <p>{error}</p>
        </div>
      </div>
    );
  }
  if (!item) {
    return (
      <div className="page">
        <div className="error">
          <p>Елемент не знайдено</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="item-details">
        <h2>{item.inventory_name || item.name}</h2>
        <p>{item.description}</p>
        {item.photo_url ? (
          <img
            src={item.photo_url.startsWith('/') ? `${API_BASE_URL}${item.photo_url}` : item.photo_url}
            alt={item.inventory_name || item.name}
          />
        ) : (
          <p>Фото відсутнє</p>
        )}
        <Link to="/admin" className="back-link">Назад до списку</Link>
      </div>
    </div>
  );
};

export default InventoryDetails;