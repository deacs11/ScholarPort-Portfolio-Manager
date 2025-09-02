const Citation = require('../models/citation.model.js');
const Article = require('../models/article.model.js');

/**
 * Logica per creare una nuova citazione
 */
exports.addCitation = async (req, res) => {
  const { articleId } = req.params;
  const { text } = req.body;

  try {
    const article = await Article.findById(articleId);
    if (!article) {
      return res.status(404).json({ message: 'Articolo non trovato' });
    }

    const newCitation = new Citation({
      text,
      article: articleId,
    });

    await newCitation.save();

    article.citations.push(newCitation._id);
    await article.save();

    res.status(201).json(newCitation);
  } catch (error) {
    res.status(400).json({ message: 'Errore nell-aggiunta della citazione', error: error.message });
  }
};

/**
 * Logica per cancellare una citazione (DELETE)
 */
exports.deleteCitation = async (req, res) => {
  const { articleId, citationId } = req.params;

  try {
    const deletedCitation = await Citation.findByIdAndDelete(citationId);
    if (!deletedCitation) {
      return res.status(404).json({ message: 'Citazione non trovata' });
    }

    // Rimuove il riferimento all'ID della citazione dall'array 'citations' dell'articolo
    await Article.findByIdAndUpdate(articleId, {
      $pull: { citations: citationId }
    });

    res.status(200).json({ message: 'Citazione cancellata con successo' });
  } catch (error) {
    res.status(500).json({ message: 'Errore nella cancellazione della citazione', error: error.message });
  }
};

/**
 * Logica per modificare una citazione (UPDATE)
 */
exports.updateCitation = async (req, res) => {
  const { citationId } = req.params;
  const { text } = req.body;

  try {
    const updatedCitation = await Citation.findByIdAndUpdate(
      citationId,
      { text: text },
      { new: true, runValidators: true }
    );

    if (!updatedCitation) {
      return res.status(404).json({ message: 'Citazione non trovata' });
    }
    res.status(200).json(updatedCitation);
  } catch (error) {
    res.status(400).json({ message: 'Errore nell-aggiornamento della citazione', error: error.message });
  }
};

