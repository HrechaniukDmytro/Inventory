import React from 'react';
import { Link } from 'react-router-dom';
import InventoryTable from '../components/inventory/InventoryTable';

const AdminInventory = () => {
  return (
    <div className="page">
      <h1>Адмін-панель інвентарю</h1>
      <Link to="/admin/create" className="add-link">Додати новий елемент</Link>
      <InventoryTable />
    </div>
  );
};

export default AdminInventory;