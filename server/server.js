// 1. Importazioni: carico tutti gli strumenti necessari.
require('dotenv').config(); // Carica le variabili dal file .env
const express = require('express');   // Il framework per costruire il server
const mongoose = require('mongoose'); // Lo strumento per parlare con MongoDB
const cors = require('cors');         // Permette al front-end di comunicare con il back-end
const articleRoutes = require('./routes/article.routes.js');
const citationRoutes = require('./routes/citation.routes.js');


// 2. Inizializzazione: creo l'applicazione server.
const app = express(); // 'app' è il server
const PORT = process.env.PORT || 5000; // Uso la porta 5000 come default

// 3. Middleware: sono "controllori" che esaminano ogni richiesta in arrivo.
app.use(cors()); // Abilita le richieste da altri "domini" (es. il nostro front-end React)
app.use(express.json()); // Permette al server di capire i dati in formato JSON inviati dal client
app.use('/api/articles', articleRoutes);
app.use('/api/articles/:articleId/citations', citationRoutes);


// 4. Connessione a MongoDB: collego il server al database.
// Uso la stringa di connessione che abbiamo messo nel file .env
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    // Se la connessione ha successo, verrà stampato questo messaggio nel terminale.
    console.log("Connessione a MongoDB Atlas riuscita con successo!");
  })
  .catch((err) => {
    // Se c'è un errore, verrà stampato l'errore.
    console.error("Errore di connessione a MongoDB:", err);
  });

// 5. Prova: creo un primo "endpoint" per verificare che il server risponda.
app.get('/', (req, res) => {
  res.send('Il server di ScholarPort è attivo!');
});

// 6. Avvio del server: metto il server in ascolto sulla porta definita in precedenza.
app.listen(PORT, () => {
  console.log(`Server in esecuzione sulla porta http://localhost:${PORT}`);
});