import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import BookCard from '../../components/books/BookCard';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

vi.mock('../../components/books/BookCoverGraphic', () => ({
  default: ({ title }) => <div data-testid="book-cover">{title}</div>,
}));

const cartState = { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null };

describe('BookCard', () => {
  it('FC-BKC-01: renders title, author, and price', () => {
    renderWithProviders(<BookCard book={mockBook} />, { preloadedState: { cart: cartState, wishlist: { items: [] } } });
    // Title appears in both the cover mock and the link — use getAllBy
    const titles = screen.getAllByText(mockBook.title);
    expect(titles.length).toBeGreaterThan(0);
    expect(screen.getByText(`by ${mockBook.author}`)).toBeInTheDocument();
    expect(screen.getByText(`₹${mockBook.price}`)).toBeInTheDocument();
  });

  it('FC-BKC-02: title link points to /books/:id', () => {
    renderWithProviders(<BookCard book={mockBook} />, { preloadedState: { cart: cartState, wishlist: { items: [] } } });
    // Two links with this name exist (cover + text) — both point to the same href
    const links = screen.getAllByRole('link', { name: mockBook.title });
    links.forEach((link) =>
      expect(link).toHaveAttribute('href', `/books/${mockBook.id}`)
    );
  });

  it('FC-BKC-03: renders book description', () => {
    renderWithProviders(<BookCard book={mockBook} />, { preloadedState: { cart: cartState, wishlist: { items: [] } } });
    expect(screen.getByText(mockBook.description)).toBeInTheDocument();
  });
});
