import React from 'react';
import { Link } from 'react-router-dom';
import InventoryTable from '../components/inventory/InventoryTable';

const AdminInventory = () => {
  return (
    <div className="page">
      <div className="top-nav-links">
        <Link to="/gallery" className="action-link">До галереї</Link>
        <Link to="/favorites" className="action-link">Улюблені</Link>
      </div>
      <h1>Адмін-панель інвентарю</h1>
      <Link to="/admin/create" className="add-link">Додати новий елемент</Link>
      <InventoryTable />
    </div>
  );
};

export default AdminInventory;