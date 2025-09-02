import React, { useState } from 'react';
import { createArticle } from '../services/apiService';

function ArticleForm({ onArticleAdded }) {
  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    abstract: '',
    publicationDate: '',
    doi: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const articleData = {
      ...formData,
      authors: formData.authors.split(',').map((author) => author.trim()),
    };

    try {
      await createArticle(articleData);
      
      setFormData({ title: '', authors: '', abstract: '', publicationDate: '', doi: '' });
      onArticleAdded();
    } catch (error) {
      console.error('Errore durante la creazione dell-articolo:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="article-form">
      <h3>Aggiungi una nuova pubblicazione</h3>
      <input type="text" name="title" placeholder="Titolo" value={formData.title} onChange={handleChange} required />
      <input type="text" name="authors" placeholder="Autori (separati da virgola)" value={formData.authors} onChange={handleChange} required />
      <textarea name="abstract" placeholder="Abstract" value={formData.abstract} onChange={handleChange} required />
      
      <input 
        type="date" 
        name="publicationDate" 
        value={formData.publicationDate} 
        onChange={handleChange} 
        required 
        data-testid="publicationDate-input" 
      />

      <input type="text" name="doi" placeholder="DOI (opzionale)" value={formData.doi} onChange={handleChange} />
      <button type="submit">Aggiungi articolo</button>
    </form>
  );
}

export default ArticleForm;