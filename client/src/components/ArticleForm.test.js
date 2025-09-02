import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ArticleForm from './ArticleForm';
import { createArticle } from '../services/apiService';


jest.mock('../services/apiService', () => ({
  createArticle: jest.fn(() => Promise.resolve({ status: 201 })),
}));


describe('ArticleForm Component', () => {

  beforeEach(() => {
    jest.spyOn(window, 'alert').mockImplementation(() => {});
    
 
    createArticle.mockClear();
  });

  test('1. Renders all input fields and the submit button', () => {
    render(<ArticleForm onArticleAdded={() => {}} />);
    expect(screen.getByPlaceholderText(/titolo/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/autori/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/abstract/i)).toBeInTheDocument();
    expect(screen.getByTestId('publicationDate-input')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/doi/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /aggiungi articolo/i })).toBeInTheDocument();
  });

  test('2. Allows a user to fill out the form fields', () => {
    render(<ArticleForm onArticleAdded={() => {}} />);
    
    const titleInput = screen.getByPlaceholderText(/titolo/i);
    fireEvent.change(titleInput, { target: { value: 'Nuovo Titolo di Test' } });
    expect(titleInput.value).toBe('Nuovo Titolo di Test');
  });

  test('3. Calls the createArticle API function on form submission', async () => {
    render(<ArticleForm onArticleAdded={() => {}} />);

    fireEvent.change(screen.getByPlaceholderText(/titolo/i), { target: { value: 'Titolo API Test' } });
    fireEvent.change(screen.getByPlaceholderText(/autori/i), { target: { value: 'API Tester' } });
    fireEvent.change(screen.getByPlaceholderText(/abstract/i), { target: { value: 'Testando la chiamata API.' } });
    fireEvent.change(screen.getByTestId('publicationDate-input'), { target: { value: '2024-01-01' } });
    fireEvent.click(screen.getByRole('button', { name: /aggiungi articolo/i }));

    await waitFor(() => {
      expect(createArticle).toHaveBeenCalledTimes(1);
    });
  });

  test('4. Calls the onArticleAdded callback after a successful submission', async () => {
    const handleArticleAddedMock = jest.fn();
    render(<ArticleForm onArticleAdded={handleArticleAddedMock} />);

    fireEvent.change(screen.getByPlaceholderText(/titolo/i), { target: { value: 'Titolo' } });
    fireEvent.change(screen.getByPlaceholderText(/autori/i), { target: { value: 'Autore' } });
    fireEvent.change(screen.getByPlaceholderText(/abstract/i), { target: { value: 'Abstract' } });
    fireEvent.change(screen.getByTestId('publicationDate-input'), { target: { value: '2024-01-01' } });
    fireEvent.click(screen.getByRole('button', { name: /aggiungi articolo/i }));

    await waitFor(() => {
      expect(handleArticleAddedMock).toHaveBeenCalledTimes(1);
    });
  });

  test('5. Resets the form fields after a successful submission', async () => {
    render(<ArticleForm onArticleAdded={() => {}} />);
    
    const titleInput = screen.getByPlaceholderText(/titolo/i);
    fireEvent.change(titleInput, { target: { value: 'Un Titolo da Resettare' } });
    expect(titleInput.value).toBe('Un Titolo da Resettare');

    fireEvent.change(screen.getByPlaceholderText(/autori/i), { target: { value: 'Autore' } });
    fireEvent.change(screen.getByPlaceholderText(/abstract/i), { target: { value: 'Abstract' } });
    fireEvent.change(screen.getByTestId('publicationDate-input'), { target: { value: '2024-01-01' } });
    fireEvent.click(screen.getByRole('button', { name: /aggiungi articolo/i }));

    await waitFor(() => {
      expect(titleInput.value).toBe('');
    });
  });
});