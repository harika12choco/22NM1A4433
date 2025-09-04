import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ShortenerPage from '../../src/pages/ShortenerPage';

describe('ShortenerPage', () => {
    beforeEach(() => {
        render(<ShortenerPage />);
    });

    test('renders input fields for 5 URLs', () => {
        const urlInputs = screen.getAllByPlaceholderText(/enter long url/i);
        expect(urlInputs.length).toBe(5);
    });

    test('validates URL input format', () => {
        const urlInput = screen.getByPlaceholderText(/enter long url/i);
        const validityInput = screen.getByPlaceholderText(/validity period/i);
        const submitButton = screen.getByRole('button', { name: /shorten url/i });

        fireEvent.change(urlInput, { target: { value: 'invalid-url' } });
        fireEvent.click(submitButton);
        expect(screen.getByText(/please enter a valid url/i)).toBeInTheDocument();

        fireEvent.change(urlInput, { target: { value: 'https://example.com' } });
        fireEvent.change(validityInput, { target: { value: '10' } });
        fireEvent.click(submitButton);
        expect(screen.queryByText(/please enter a valid url/i)).not.toBeInTheDocument();
    });

    test('displays shortened URL and expiry date after successful submission', () => {
        const urlInput = screen.getByPlaceholderText(/enter long url/i);
        const validityInput = screen.getByPlaceholderText(/validity period/i);
        const submitButton = screen.getByRole('button', { name: /shorten url/i });

        fireEvent.change(urlInput, { target: { value: 'https://example.com' } });
        fireEvent.change(validityInput, { target: { value: '10' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/shortened url:/i)).toBeInTheDocument();
        expect(screen.getByText(/expiry date:/i)).toBeInTheDocument();
    });
});