# ScholarPort - Gestore di portfolio accademico

ScholarPort è una piattaforma full-stack dedicata ai ricercatori accademici per gestire in modo semplice ed efficace il loro portfolio di pubblicazioni. L'applicazione permette di aggiungere, visualizzare, modificare, cancellare e cercare articoli accademici, oltre a gestire le citazioni associate.

## Stack tecnologico

- **Front-end:** React, JavaScript, CSS, Axios  
- **Back-end:** Node.js, Express  
- **Database:** MongoDB (tramite MongoDB Atlas)  
- **Testing:** Jest, React Testing Library  

---

## Funzionalità principali

- **Gestione articoli (CRUD completo):** creazione, lettura, aggiornamento e cancellazione delle pubblicazioni accademiche.
- **Gestione citazioni (CRUD completo):** aggiunta, visualizzazione, modifica e cancellazione di citazioni per ogni singolo articolo.
- **Ricerca e filtro avanzati:** ricerca dinamica full-text su titoli e autori, combinabile con un filtro per anno di pubblicazione.
- **Interfaccia reattiva (SPA):** esperienza utente fluida e moderna costruita con React, senza ricaricamenti di pagina.
- **Notifiche user-friendly:** conferme e messaggi di errore gestiti tramite modali dedicati invece di alert nativi.
- **Layout responsive:** l'interfaccia si adatta a schermi di diverse dimensioni, dai dispositivi mobili ai desktop.
- **API RESTful:** back-end ben strutturato che espone endpoint chiari per articoli e citazioni. 

---

## Prerequisiti

Assicurati di avere installato:

- [Node.js](https://nodejs.org/) (versione LTS consigliata, es. 18.x o successive)  
- [npm](https://www.npmjs.com/) (incluso con Node.js)  
- Un account su [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)  

---

## Installazione e configurazione

### 1. Ottenere il codice

```bash
# Clonare il repository
git clone <url-del-repository>
cd ScholarPort

# Oppure estrai lo ZIP e vai nella cartella principale
cd /percorso/della/cartella/ScholarPort
```

### 2. Configurare il Back-end

```bash
# Vai nella cartella server
cd server

# Installa le dipendenze
npm install
```

Crea un file `.env` nella cartella `server` con la tua stringa di connessione MongoDB:

```
MONGO_URI=mongodb+srv://<utente>:<password>@tuo_cluster.mongodb.net/scholarport?retryWrites=true&w=majority
```

> 🔒 **Nota**: Sostituisci `<utente>`, `<password>` e `tuo_cluster` con i tuoi dati reali. Assicurati di autorizzare il tuo IP su MongoDB Atlas (sezione "Network Access").

### 3. Configurare il Front-end

Apri un nuovo terminale:

```bash
# Vai nella cartella client
cd client

# Installa le dipendenze
npm install
```

---

## Esecuzione del progetto

Apri due terminali:

**Terminale 1 - avvio del Back-end**

```bash
cd server
npm start
```

Il server sarà attivo su `http://localhost:5000`.

**Terminale 2 - avvio del Front-end**

```bash
cd client
npm start
```

Il browser aprirà automaticamente l'app su `http://localhost:3000`.

---

## Eseguire i test

Per testare i componenti React:

```bash
cd client
npm test
```

Jest verrà avviato in modalità *watch*, rieseguendo i test a ogni modifica.

---
