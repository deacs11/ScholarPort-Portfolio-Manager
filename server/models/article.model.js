const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Definisco lo schema per un articolo accademico
const articleSchema = new Schema({
    title: { type: String, required: true },
    authors: [{ type: String, required: true }],
    abstract: { type: String, required: true },
    publicationDate: { type: Date, required: true },
    doi: { type: String, unique: true, sparse: true, trim: true },
    citations: [{ type: Schema.Types.ObjectId, ref: 'Citation' }]
}, { timestamps: true });

// Esporto il modello per poterlo usare altrove
module.exports = mongoose.model('Article', articleSchema);