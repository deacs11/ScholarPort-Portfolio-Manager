const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const citationSchema = new Schema({
  text: {
    type: String,
    required: true,
  },
  // Questa è la relazione: ogni citazione appartiene a un articolo.
  article: {
    type: Schema.Types.ObjectId,
    ref: 'Article', // 'Article' deve corrispondere al nome del modello esportato in article.model.js
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Citation', citationSchema);