import React, { useState, useEffect } from 'react';

// Vengono importati tutti i servizi e componenti necessari
import { getArticles, createArticle, deleteArticle, updateArticle } from './services/apiService';
import ArticleList from './components/ArticleList';
import ArticleForm from './components/ArticleForm';
import EditArticleForm from './components/EditArticleForm';
import SearchBar from './components/SearchBar';
import Modal from './components/Modal';
import ConfirmModal from './components/ConfirmModal'; // <-- Importa il nuovo modale di conferma
import './App.css';

function App() {
  // --- Stati principali ---
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingArticle, setEditingArticle] = useState(null);
  
  // --- Stati per i modali ---
  const [modal, setModal] = useState({ isOpen: false, message: '' }); // Per le notifiche
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, message: '', onConfirm: () => {} }); // Per le conferme

  // --- Funzioni API wrapper ---
  const fetchArticles = async (filters = {}) => {
    setLoading(true);
    try {
      const response = await getArticles(filters);
      setArticles(response.data);
      setError(null);
    } catch (err) {
      setError("Impossibile caricare gli articoli dal server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleArticleAdded = async () => {
    setModal({ isOpen: true, message: 'Articolo aggiunto con successo!' });
    await fetchArticles();
  };

  const handleArticleUpdate = async (id, updatedData) => {
    try {
      const response = await updateArticle(id, updatedData);
      setArticles(current => current.map(a => (a._id === id ? response.data.article : a)));
      setEditingArticle(null);
      setModal({ isOpen: true, message: 'Articolo aggiornato con successo!' });
    } catch (err) {
      setModal({ isOpen: true, message: 'Errore durante l-aggiornamento.' });
    }
  };
  
  const handleSearch = async (filters) => {
    await fetchArticles(filters);
  };
  
  // --- Logica di cancellazione con modale di conferma ---
  const handleArticleDelete = (idToDelete) => {
    // 1. Apre il modale di conferma con un messaggio e una funzione di callback.
    setConfirmModal({
      isOpen: true,
      message: "Sei sicuro di voler cancellare questo articolo e tutte le sue citazioni?",
      // 2. La funzione 'onConfirm' contiene la logica che verrà eseguita solo se l'utente clicca "Conferma".
      onConfirm: async () => {
        try {
          await deleteArticle(idToDelete);
          setArticles(current => current.filter(a => a._id !== idToDelete));
          setModal({ isOpen: true, message: 'Articolo cancellato con successo.' });
        } catch (err) {
          setModal({ isOpen: true, message: 'Errore durante la cancellazione.' });
        }
        // 3. Chiude il modale di conferma, indipendentemente dal risultato.
        setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} });
      }
    });
  };

  // --- Render ---
  return (
    <div className="App">
      <header className="App-header">
        <h1>ScholarPort</h1>
      </header>
      <main>
        {!editingArticle && <ArticleForm onArticleAdded={handleArticleAdded} />}
        <hr />
        <h2>Le mie pubblicazioni</h2>
        <SearchBar onSearch={handleSearch} />
        {loading && <p>Caricamento articoli in corso...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && !error && (
          <ArticleList
            articles={articles}
            onDelete={handleArticleDelete}
            onEdit={article => setEditingArticle(article)}
            onDataChange={fetchArticles}
          />
        )}
        {editingArticle && (
          <EditArticleForm
            article={editingArticle}
            onSave={handleArticleUpdate}
            onCancel={() => setEditingArticle(null)}
          />
        )}

        {/* Renderizza il modale di notifica se è aperto */}
        {modal.isOpen && (
          <Modal
            message={modal.message}
            onClose={() => setModal({ isOpen: false, message: '' })}
          />
        )}
        
        {/* Renderizza il modale di conferma se è aperto */}
        {confirmModal.isOpen && (
          <ConfirmModal
            message={confirmModal.message}
            onConfirm={confirmModal.onConfirm}
            onCancel={() => setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} })}
          />
        )}
      </main>
    </div>
  );
}

export default App;