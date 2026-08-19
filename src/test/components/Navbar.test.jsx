import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import Navbar from '../../components/common/Navbar';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

describe('Navbar', () => {
  it('FC-NAV-01: shows cart item count badge when cart has items', () => {
    renderWithProviders(<Navbar />, {
      preloadedState: {
        cart: {
          items: [
            { book: mockBook, quantity: 2 },
            { book: { ...mockBook, id: 'book-2' }, quantity: 1 },
          ],
          couponCode: '',
          discount: 0,
          isPaymentModalOpen: false,
          lastOrder: null,
        },
      },
    });
    // total quantity = 3
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('FC-NAV-02: hides badge when cart is empty', () => {
    renderWithProviders(<Navbar />, {
      preloadedState: {
        cart: {
          items: [],
          couponCode: '',
          discount: 0,
          isPaymentModalOpen: false,
          lastOrder: null,
        },
      },
    });
    // Badge span should not be in DOM when count === 0
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('FC-NAV-03: renders navigation links', () => {
    renderWithProviders(<Navbar />, {
      preloadedState: { cart: { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null } },
    });
    expect(screen.getByText('My Orders')).toBeInTheDocument();
    expect(screen.getByText('My Wishlist')).toBeInTheDocument();
    expect(screen.getByText('Book Worm')).toBeInTheDocument();
  });

  it('FC-NAV-04: cart icon links to /checkout', () => {
    renderWithProviders(<Navbar />, {
      preloadedState: { cart: { items: [], couponCode: '', discount: 0, isPaymentModalOpen: false, lastOrder: null } },
    });
    // The cart <Link> wraps an SVG with aria-hidden — query by href directly
    const allLinks = screen.getAllByRole('link');
    const cartLink = allLinks.find((l) => l.getAttribute('href') === '/checkout');
    expect(cartLink).toBeDefined();
  });
});
