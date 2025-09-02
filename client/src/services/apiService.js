import axios from 'axios';

// 1. Crea un'istanza di axios pre-configurata
// Questo oggetto 'apiClient' sarà il punto di accesso per tutte le chiamate API.
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api', // L'indirizzo del back-end
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Funzioni API per gli articoli (ARTICLES) ---

/**
 * GET /api/articles
 * Recupera la lista di tutti gli articoli.
 * @param {object} params - Un oggetto opzionale per i filtri (es. { searchTerm: 'React', year: 2024 })
 */
export const getArticles = (params) => {
  return apiClient.get('/articles', { params: params });
};

/**
 * POST /api/articles
 * Crea un nuovo articolo.
 * @param {object} articleData - I dati dell'articolo dal form.
 */
export const createArticle = (articleData) => {
  return apiClient.post('/articles', articleData);
};

/**
 * PUT /api/articles/:id
 * Aggiorna un articolo esistente.
 * @param {string} id - L'ID dell'articolo da modificare.
 * @param {object} articleData - I nuovi dati dell'articolo.
 */
export const updateArticle = (id, articleData) => {
  return apiClient.put(`/articles/${id}`, articleData);
};

/**
 * DELETE /api/articles/:id
 * Cancella un articolo esistente.
 * @param {string} id - L'ID dell'articolo da cancellare.
 */
export const deleteArticle = (id) => {
  return apiClient.delete(`/articles/${id}`);
};


// --- Funzioni API per le citazioni (CITATIONS) ---

/**
 * POST /api/articles/:articleId/citations
 * Aggiunge una nuova citazione a un articolo specifico.
 * @param {string} articleId - L'ID dell'articolo a cui aggiungere la citazione.
 * @param {object} citationData - Il corpo della richiesta (es. { text: "Questa è una citazione." }).
 */
export const addCitation = (articleId, citationData) => {
  return apiClient.post(`/articles/${articleId}/citations`, citationData);
};
export const deleteCitation = (articleId, citationId) => {
  return apiClient.delete(`/articles/${articleId}/citations/${citationId}`);
};

export const updateCitation = (articleId, citationId, citationData) => {
  return apiClient.put(`/articles/${articleId}/citations/${citationId}`, citationData);
};