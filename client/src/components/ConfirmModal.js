import React from 'react';

function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <p>{message}</p>
        <div className="form-actions">
          {/* Il pulsante Annulla chiama semplicemente onCancel */}
          <button onClick={onCancel} className="btn-secondary">Annulla</button>
          {/* Il pulsante Conferma chiama onConfirm */}
          <button onClick={onConfirm} className="btn-danger">Conferma</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;