import React, { useState, useEffect } from 'react';

// Riceve l'articolo da modificare e due funzioni: una per salvare, una per annullare
function EditArticleForm({ article, onSave, onCancel }) {
  const [formData, setFormData] = useState({ ...article });

  // Questo useEffect assicura che se l'articolo da modificare cambia, il form si aggiorna.
  useEffect(() => {
    setFormData({ ...article, authors: article.authors.join(', ') });
  }, [article]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = {
      ...formData,
      authors: formData.authors.split(',').map((author) => author.trim()),
    };
    onSave(article._id, updatedData);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <form onSubmit={handleSubmit} className="article-form">
          <h3>Modifica Pubblicazione</h3>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          <input type="text" name="authors" value={formData.authors} onChange={handleChange} required />
          <textarea name="abstract" value={formData.abstract} onChange={handleChange} required />
          <input type="date" name="publicationDate" value={new Date(formData.publicationDate).toISOString().split('T')[0]} onChange={handleChange} required />
          <input type="text" name="doi" value={formData.doi || ''} onChange={handleChange} />
          <div className="form-actions">
            <button type="submit">Salva Modifiche</button>
            <button type="button" onClick={onCancel}>Annulla</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditArticleForm;