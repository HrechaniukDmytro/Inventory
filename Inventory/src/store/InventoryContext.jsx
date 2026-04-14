import React, { createContext, useContext, useState, useEffect } from 'react';
import { getInventory, deleteInventory } from '../services/inventoryApi';

const InventoryContext = createContext();

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInventory = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getInventory();
      const normalized = data.map((item) => ({
        ...item,
        inventory_name: item.name || item.inventory_name,
      }));
      setInventory(normalized);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const addItem = (item) => {
    setInventory((prev) => [
      ...prev,
      {
        ...item,
        inventory_name: item.name || item.inventory_name,
      },
    ]);
  };

  const updateItem = (id, updatedItem) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedItem } : item))
    );
  };

  const removeItem = async (id) => {
    await deleteInventory(id);
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <InventoryContext.Provider
      value={{
        inventory,
        loading,
        error,
        fetchInventory,
        addItem,
        updateItem,
        removeItem,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};