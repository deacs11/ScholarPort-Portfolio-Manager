import React, { useState } from 'react';
import { addCitation, deleteCitation, updateCitation } from '../services/apiService';
import ConfirmModal from './ConfirmModal'; // <-- Importa il modale di conferma

function CitationPanel({ article, onDataChange }) {
  // --- Stati interni del componente ---
  const [citations, setCitations] = useState(article.citations || []);
  const [newCitationText, setNewCitationText] = useState('');
  const [editingCitation, setEditingCitation] = useState(null);
  const [editText, setEditText] = useState('');
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, message: '', onConfirm: () => {} }); // Stato per il modale di conferma

  // --- Gestori di eventi ---
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newCitationText.trim()) return;
    try {
      const response = await addCitation(article._id, { text: newCitationText });
      setCitations([...citations, response.data]);
      setNewCitationText('');
      if (onDataChange) onDataChange();
    } catch (error) {
      console.error('Errore aggiunta citazione', error);
    }
  };

  const handleUpdateSubmit = async (e, citationId) => {
    e.preventDefault();
    try {
      const response = await updateCitation(article._id, citationId, { text: editText });
      setCitations(citations.map(c => (c._id === citationId ? response.data : c)));
      setEditingCitation(null);
      if (onDataChange) onDataChange();
    } catch (error) {
      console.error('Errore modifica citazione', error);
    }
  };
  
  const startEditing = (citation) => {
    setEditingCitation(citation._id);
    setEditText(citation.text);
  };
  
  // --- Logica di cancellazione con modale di conferma ---
  const handleDelete = (citationId) => {
    // Apre il modale di conferma con il messaggio e la logica di cancellazione
    setConfirmModal({
      isOpen: true,
      message: "Sei sicuro di voler cancellare questa citazione?",
      onConfirm: async () => {
        try {
          await deleteCitation(article._id, citationId);
          setCitations(citations.filter(c => c._id !== citationId));
          if (onDataChange) onDataChange();
        } catch (error) {
          console.error('Errore cancellazione citazione', error);
        }
        // Chiude il modale dopo l'azione
        setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} });
      }
    });
  };

  // --- Render ---
  return (
    <div className="citation-panel">
      <h5>Citazioni:</h5>
      {citations.length > 0 ? (
        <ul>
          {citations.map(citation => (
            <li key={citation._id}>
              {editingCitation === citation._id ? (
                <form onSubmit={(e) => handleUpdateSubmit(e, citation._id)} className="citation-form">
                  <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} autoFocus />
                  <button type="submit">Salva</button>
                  <button type="button" onClick={() => setEditingCitation(null)}>Annulla</button>
                </form>
              ) : (
                <div className="citation-item">
                  <span>{citation.text}</span>
                  <div className="citation-actions">
                    <button onClick={() => startEditing(citation)}>Modifica</button>
                    {/* Il pulsante Cancella ora chiama la nuova funzione handleDelete */}
                    <button onClick={() => handleDelete(citation._id)}>Cancella</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>Nessuna citazione presente.</p>
      )}

      <form onSubmit={handleAddSubmit} className="citation-form">
        <input
          type="text"
          value={newCitationText}
          onChange={(e) => setNewCitationText(e.target.value)}
          placeholder="Aggiungi una nuova citazione"
        />
        <button type="submit">+</button>
      </form>
      
      {/* Renderizza il modale di conferma se è aperto */}
      {confirmModal.isOpen && (
        <ConfirmModal
          message={confirmModal.message}
          onConfirm={confirmModal.onConfirm}
          onCancel={() => setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} })}
        />
      )}
    </div>
  );
}

export default CitationPanel;