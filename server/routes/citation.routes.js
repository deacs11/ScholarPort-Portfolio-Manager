const express = require('express');
const citationController = require('../controllers/citation.controller.js');

// { mergeParams: true } permette di accedere ai parametri dell'URL genitore (es. :articleId)
const router = express.Router({ mergeParams: true });

// POST /api/articles/:articleId/citations 
router.post('/', citationController.addCitation);

// DELETE /api/articles/:articleId/citations/:citationId 
router.delete('/:citationId', citationController.deleteCitation);

// PUT /api/articles/:articleId/citations/:citationId   
router.put('/:citationId', citationController.updateCitation);

module.exports = router;