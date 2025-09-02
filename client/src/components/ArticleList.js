import React from 'react';
import CitationPanel from './CitationPanel'; // Importa il componente figlio

/**
 * ArticleList: riceve un array di articoli e li visualizza, delegando la gestione 
 * delle citazioni al componente CitationPanel.
 * 
 * @param {array} articles - L'array di oggetti articolo da visualizzare.
 * @param {function} onDelete - Funzione callback da chiamare quando si clicca il pulsante "Cancella".
 * @param {function} onEdit - Funzione callback da chiamare quando si clicca il pulsante "Modifica".
 * @param {function} onDataChange - Funzione callback da passare al CitationPanel per notificare
 *   al genitore (App.js) che i dati delle citazioni sono cambiati.
 */
function ArticleList({ articles, onDelete, onEdit, onDataChange }) {

  // Gestione del caso in cui non ci siano articoli da mostrare.
  if (!articles || articles.length === 0) {
    return <p>Nessun articolo trovato. Prova a modificare i filtri o ad aggiungerne uno nuovo.</p>;
  }

  // --- Render del componente ---
  return (
    <div>
      {/* Uso .map() per iterare sull'array di articoli e creare una "card" per ciascuno. */}
      {articles.map((article) => (
        // La prop 'key' è essenziale in React per liste dinamiche,
        // aiuta React a identificare quali elementi sono cambiati, aggiunti o rimossi.
        <div key={article._id} className="article-card">
        
          {/* Sezione per visualizzare i dettagli dell'articolo */}
          <h3>{article.title}</h3>
          <p><strong>Autori:</strong> {article.authors.join(', ')}</p>
          <p><strong>Data:</strong> {new Date(article.publicationDate).toLocaleDateString()}</p>
          <p>{article.abstract}</p>
          {/* Mostra il DOI solo se esiste */}
          {article.doi && <p><strong>DOI:</strong> {article.doi}</p>}
          
          {/* Sezione per i pulsanti di azione (Modifica e Cancella) */}
          <div className="article-actions">
            <button className="edit-btn" onClick={() => onEdit(article)}>Modifica</button>
            <button className="delete-btn" onClick={() => onDelete(article._id)}>Cancella</button>
          </div>

          <hr className="divider" />
          
          {/*
            Usa il componente CitationPanel per ogni articolo.
            Viene passato l'intero oggetto 'article' (che contiene le sue citazioni)
            e la funzione 'onDataChange' che CitationPanel userà per comunicare "verso l'alto".
          */}
          <CitationPanel article={article} onDataChange={onDataChange} />
        </div>
      ))}
    </div>
  );
}

export default ArticleList;