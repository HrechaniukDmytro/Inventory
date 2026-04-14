import React from 'react';
import { Link } from 'react-router-dom';
import InventoryForm from '../components/inventory/InventoryForm';

const AdminInventoryCreate = () => {
  return (
    <div className="page">
      <h1>Створити новий елемент</h1>
      <InventoryForm />
      <Link to="/admin" className="back-link">Назад</Link>
    </div>
  );
};

export default AdminInventoryCreate;