import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createInventory, updateInventory, updateInventoryPhoto, getInventoryById } from '../../services/inventoryApi';
import { useInventory } from '../../store/InventoryContext';

const InventoryForm = ({ isEdit = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, updateItem } = useInventory();
  const [formData, setFormData] = useState({
    inventory_name: '',
    description: '',
    photo: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit && id) {
      const fetchItem = async () => {
        try {
          const item = await getInventoryById(id);
          setFormData({
            inventory_name: item.name || item.inventory_name,
            description: item.description,
            photo: null,
          });
        } catch {
          setError('Помилка завантаження елемента');
        }
      };
      fetchItem();
    }
  }, [isEdit, id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'photo') {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isEdit) {
        await updateInventory(id, {
          name: formData.inventory_name,
          description: formData.description,
        });
        if (formData.photo) {
          await updateInventoryPhoto(id, formData.photo);
        }
        updateItem(id, {
          inventory_name: formData.inventory_name,
          description: formData.description,
        });
      } else {
        const data = new FormData();
        data.append('inventory_name', formData.inventory_name);
        data.append('description', formData.description);
        if (formData.photo) data.append('photo', formData.photo);
        const newItem = await createInventory(data);
        addItem({
          ...newItem,
          inventory_name: newItem.name || newItem.inventory_name,
        });
      }
      navigate('/admin');
    } catch {
      setError('Помилка збереження');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Назва:</label>
        <input
          type="text"
          name="inventory_name"
          value={formData.inventory_name}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Опис:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Фото:</label>
        <input
          type="file"
          name="photo"
          onChange={handleChange}
          accept="image/*"
        />
      </div>
      {error && <div className="error"><p>{error}</p></div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Збереження...' : isEdit ? 'Оновити' : 'Створити'}
      </button>
    </form>
  );
};

export default InventoryForm;