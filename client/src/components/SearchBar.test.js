import React from 'react';

// Importa le funzioni necessarie da React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';

// Importa i "matchers" estesi per Jest (es. .toBeInTheDocument())
import '@testing-library/jest-dom';

// Importa il componente che voglio testare
import SearchBar from './SearchBar';

/**
 * 'describe' è un modo per raggruppare insieme i test correlati a un singolo
 * componente o a una singola funzionalità.
 */
describe('SearchBar Component', () => {

  /**
   * TEST 1: verifico che il componente venga renderizzato correttamente
   * e che l'input di testo principale sia presente.
   */
  test('1. Renders the main text input field', () => {
    // Fase 1: renderizzo il componente.
    // Passo una funzione fittizia (mock) per la prop 'onSearch' perché il componente si aspetta di riceverla.
    render(<SearchBar onSearch={() => {}} />);
    
    // Fase 2: trovo l'elemento che mi interessa.
    // Uso 'screen.getByPlaceholderText' per trovare l'input tramite il suo testo segnaposto.
    // L'espressione regolare /cerca per titolo o autore/i lo rende case-insensitive.
    const textInput = screen.getByPlaceholderText(/cerca per titolo o autore/i);
    
    // Fase 3: faccio una verifica.
    // Mi aspetto che l'elemento trovato sia effettivamente presente nel DOM virtuale del test.
    expect(textInput).toBeInTheDocument();
  });

  /**
   * TEST 2: verifico che anche l'input per l'anno sia presente.
   */
  test('2. Renders the year filter input field', () => {
    render(<SearchBar onSearch={() => {}} />);
    const yearInput = screen.getByPlaceholderText(/filtra per anno/i);
    expect(yearInput).toBeInTheDocument();
  });

  /**
   * TEST 3: simulo l'interazione di un utente che scrive nel campo di testo.
   */
  test('3. Allows user to type in the text input', () => {
    render(<SearchBar onSearch={() => {}} />);
    const textInput = screen.getByPlaceholderText(/cerca per titolo o autore/i);

    // Viene simulato l'evento 'change' (come se l'utente stesse scrivendo).
    // Il secondo argomento simula l'oggetto 'event' del browser.
    fireEvent.change(textInput, { target: { value: 'Test di Ricerca' } });

    // Verifico che il valore dell'input sia stato aggiornato correttamente.
    expect(textInput.value).toBe('Test di Ricerca');
  });

  /**
   * TEST 4: simulo l'interazione di un utente che scrive nel campo dell'anno.
   */
  test('4. Allows user to type in the year input', () => {
    render(<SearchBar onSearch={() => {}} />);
    const yearInput = screen.getByPlaceholderText(/filtra per anno/i);
    fireEvent.change(yearInput, { target: { value: '2024' } });
    expect(yearInput.value).toBe('2024');
  });

  /**
   * TEST 5: il test più importante, dato che verifico che, al click del pulsante, la funzione
   * 'onSearch' venga chiamata con i dati corretti inseriti dall'utente.
   */
  test('5. Calls onSearch prop with correct data on button click', () => {
    // Creo una funzione "spia" (mock function) con Jest.
    // Questa funzione non fa nulla, ma "registra" ogni volta che viene chiamata e con quali argomenti.
    const handleSearchMock = jest.fn();
    
    // Renderizzo il componente passando la nostra funzione spia.
    render(<SearchBar onSearch={handleSearchMock} />);

    // Vengono trovati tutti gli elementi con cui l'utente interagisce.
    const textInput = screen.getByPlaceholderText(/cerca per titolo o autore/i);
    const yearInput = screen.getByPlaceholderText(/filtra per anno/i);
    const searchButton = screen.getByRole('button', { name: /cerca/i });

    // Simulo le azioni dell'utente: prima scrive nei campi...
    fireEvent.change(textInput, { target: { value: 'Autore Famoso' } });
    fireEvent.change(yearInput, { target: { value: '2021' } });

    // ...e poi clicca il pulsante.
    fireEvent.click(searchButton);

    // Verifiche finali:
    // mi aspetto che la funzione spia sia stata chiamata esattamente una volta.
    expect(handleSearchMock).toHaveBeenCalledTimes(1);
    
    // Inoltre mi aspetto che sia stata chiamata con un oggetto contenente i valori che sono stati inseriti.
    expect(handleSearchMock).toHaveBeenCalledWith({ searchTerm: 'Autore Famoso', year: '2021' });
  });

});