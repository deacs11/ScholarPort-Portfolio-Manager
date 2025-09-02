const express = require('express');
const router = express.Router();
const articleController = require('../controllers/article.controller.js');

// Quando arriva una richiesta GET a /api/articles, esegue la funzione getAllArticles
router.get('/', articleController.getAllArticles);

// Quando arriva una richiesta POST a /api/articles, esegue la funzione createArticle
router.post('/', articleController.createArticle);

// GET /api/articles/:id -> Ottiene un articolo specifico
// :id è un parametro dinamico. Express lo catturerà e lo renderà disponibile in req.params.id
router.get('/:id', articleController.getArticleById);

// PUT /api/articles/:id -> Aggiorna un articolo specifico
router.put('/:id', articleController.updateArticle);

// DELETE /api/articles/:id -> Cancella un articolo specifico
router.delete('/:id', articleController.deleteArticle);

module.exports = router;