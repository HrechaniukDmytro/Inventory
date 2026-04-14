import React from 'react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <p>{message}</p>
        <button onClick={onConfirm}>Так</button>
        <button onClick={onClose}>Ні</button>
      </div>
    </div>
  );
};

export default ConfirmModal;