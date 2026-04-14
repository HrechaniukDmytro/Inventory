import React from 'react';
import { Link } from 'react-router-dom';
import { useInventory } from '../../store/InventoryContext';
import { API_BASE_URL } from '../../services/inventoryApi';

const InventoryTable = () => {
  const { inventory, loading, error, removeItem } = useInventory();

  const handleDelete = async (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей елемент?')) {
      try {
        await removeItem(id);
      } catch {
        alert('Помилка при видаленні');
      }
    }
  };

  if (loading) return <div className="loading"><p>Завантаження...</p></div>;
  if (error) return <div className="error"><p>Помилка: {error}</p></div>;
  if (inventory.length === 0) return <div className="empty"><p>Немає інвентарю</p></div>;

  return (
    <div className="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Назва</th>
          <th>Опис</th>
          <th>Фото</th>
          <th>Дії</th>
        </tr>
      </thead>
      <tbody>
        {inventory.map((item) => (
          <tr key={item.id}>
            <td>{item.inventory_name}</td>
            <td>{item.description}</td>
            <td>
              {item.photo_url ? (
                <img
                  src={item.photo_url.startsWith('/') ? `${API_BASE_URL}${item.photo_url}` : item.photo_url}
                  alt={item.inventory_name}
                  width="50"
                />
              ) : (
                <span>Немає фото</span>
              )}
            </td>
            <td>
              <div className="action-buttons">
                <Link to={`/admin/details/${item.id}`} className="action-link">Переглянути</Link>
                <Link to={`/admin/edit/${item.id}`} className="action-link">Редагувати</Link>
                <button onClick={() => handleDelete(item.id)} className="delete-btn">Видалити</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
};

export default InventoryTable;