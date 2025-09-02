const Article = require('../models/article.model.js');

/**
 * Logica per creare un nuovo articolo (CREATE)
 */
exports.createArticle = async (req, res) => {
    try {
        // Se il campo 'doi' è una stringa vuota, viene eliminato dall'oggetto
        // per evitare errori di violazione del vincolo 'unique'.
        if (req.body.doi === '') {
            delete req.body.doi;
        }

        const newArticle = new Article(req.body);
        await newArticle.save();
        res.status(201).json({ message: "Articolo creato con successo!", article: newArticle });
    } catch (error) {
        console.error("Errore Mongoose durante il salvataggio:", error.message);
        res.status(400).json({ message: "Errore nella creazione dell'articolo", error: error.message });
    }
};

/**
 * Logica per leggere tutti gli articoli (READ)
 * Include la logica per i filtri e il popolamento delle citazioni.
 */
exports.getAllArticles = async (req, res) => {
    try {
        // 1. Log iniziale: si vede esattamente cosa arriva dal front-end.
        console.log("Query ricevuta dal client:", req.query);

        const { searchTerm, year } = req.query;
        const queryParts = [];

        if (searchTerm) {
            const searchRegex = { $regex: searchTerm, $options: 'i' };
            queryParts.push({ $or: [{ title: searchRegex }, { authors: searchRegex }] });
        }
        
        if (year && year.trim() !== '') {
            const startDate = new Date(`${year}-01-01T00:00:00.000Z`);
            const endDate = new Date(`${year}-12-31T23:59:59.999Z`);
            
            // Controllo che le date siano valide
            if (!isNaN(startDate) && !isNaN(endDate)) {
                 queryParts.push({ publicationDate: { $gte: startDate, $lte: endDate } });
            } else {
                console.warn(`Anno non valido ricevuto: ${year}`);
            }
        }
        
        const filter = queryParts.length > 0 ? { $and: queryParts } : {};
        
        console.log("Oggetto filtro costruito per MongoDB:", JSON.stringify(filter, null, 2));

        const articles = await Article.find(filter)
            .populate('citations')
            .sort({ publicationDate: -1 });

        res.status(200).json(articles);
    } catch (error) {
        console.error("ERRORE NEL SERVER DURANTE IL FILTRO:", error);
        res.status(500).json({ message: "Errore nel recupero degli articoli" });
    }
};

/**
 * Logica per leggere un singolo articolo tramite il suo ID (READ by ID)
 */
exports.getArticleById = async (req, res) => {
    try {
        // Uso .populate() anche qui per ottenere le citazioni dell'articolo specifico.
        const article = await Article.findById(req.params.id).populate('citations');
        if (!article) {
            return res.status(404).json({ message: "Articolo non trovato." });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: "Errore nel recupero dell'articolo", error: error.message });
    }
};

/**
 * Logica per aggiornare un articolo (UPDATE)
 */
exports.updateArticle = async (req, res) => {
    try {
        // L'opzione { new: true } fa sì che venga restituito il documento aggiornato.
        const updatedArticle = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedArticle) {
            return res.status(404).json({ message: "Articolo non trovato." });
        }
        res.status(200).json({ message: "Articolo aggiornato con successo!", article: updatedArticle });
    } catch (error) {
        res.status(400).json({ message: "Errore nell'aggiornamento dell'articolo", error: error.message });
    }
};

/**
 * Logica per cancellare un articolo (delete)
 */
exports.deleteArticle = async (req, res) => {
    try {
        const deletedArticle = await Article.findByIdAndDelete(req.params.id);
        if (!deletedArticle) {
            return res.status(404).json({ message: "Articolo non trovato." });
        }
       
        res.status(200).json({ message: "Articolo cancellato con successo." });
    } catch (error) {
        res.status(500).json({ message: "Errore nella cancellazione dell'articolo", error: error.message });
    }
};