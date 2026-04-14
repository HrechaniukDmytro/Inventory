import React from 'react';
import { Link } from 'react-router-dom';
import InventoryForm from '../components/inventory/InventoryForm';

const AdminInventoryEdit = () => {
  return (
    <div className="page">
      <h1>Редагувати елемент</h1>
      <InventoryForm isEdit={true} />
      <Link to="/admin" className="back-link">Назад</Link>
    </div>
  );
};

export default AdminInventoryEdit;