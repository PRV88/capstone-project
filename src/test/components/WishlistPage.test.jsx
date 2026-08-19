import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import WishlistPage from '../../pages/WishlistPage';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

// Avoid rendering complex cover graphics
vi.mock('../../components/books/BookCoverGraphic', () => ({
  default: ({ title }) => <div data-testid="book-cover">{title}</div>,
}));

describe('WishlistPage', () => {
  it('FC-WPG-01: shows empty-state message when wishlist is empty', () => {
    renderWithProviders(<WishlistPage />, {
      preloadedState: {
        wishlist: { items: [] },
        cart: { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null },
      },
    });
    expect(screen.getByText(/your wishlist is empty/i)).toBeInTheDocument();
  });

  it('FC-WPG-02: renders wishlist books when items exist', () => {
    renderWithProviders(<WishlistPage />, {
      preloadedState: {
        wishlist: { items: [mockBook] },
        cart: { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null },
      },
    });
    // Title appears in mock cover + link — use getAllBy
    const titles = screen.getAllByText(mockBook.title);
    expect(titles.length).toBeGreaterThan(0);
    expect(screen.queryByText(/your wishlist is empty/i)).not.toBeInTheDocument();
  });

  it('FC-WPG-03: shows correct item count in heading', () => {
    renderWithProviders(<WishlistPage />, {
      preloadedState: {
        wishlist: { items: [mockBook, { ...mockBook, id: 'book-2', title: 'Book Two' }] },
        cart: { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null },
      },
    });
    expect(screen.getByText(/my wishlist \(2\)/i)).toBeInTheDocument();
  });
});
