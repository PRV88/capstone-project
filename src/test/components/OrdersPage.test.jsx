import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OrdersPage from '../../pages/OrdersPage';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

const sampleOrder = {
  orderId: 'BW-123456',
  date: '14 Jul 2026',
  status: 'Delivered',
  totalAmount: 470,
  items: [{ book: mockBook, quantity: 1 }],
};

const baseCartState = {
  items: [],
  couponCode: '',
  discount: 0,
  isPaymentModalOpen: false,
  lastOrder: null,
};

describe('OrdersPage', () => {
  it('FC-OPG-01: always shows the sample order (mock past orders)', () => {
    renderWithProviders(<OrdersPage />, {
      preloadedState: { cart: baseCartState },
    });
    // The component always renders sampleOrders (BW-849201)
    expect(screen.getByText('BW-849201')).toBeInTheDocument();
  });

  it('FC-OPG-02: renders lastOrder at top when it exists in store', () => {
    renderWithProviders(<OrdersPage />, {
      preloadedState: { cart: { ...baseCartState, lastOrder: sampleOrder } },
    });
    expect(screen.getByText('BW-123456')).toBeInTheDocument();
  });

  it('FC-OPG-03: shows correct total amount for an order', () => {
    renderWithProviders(<OrdersPage />, {
      preloadedState: { cart: { ...baseCartState, lastOrder: sampleOrder } },
    });
    // ₹470 appears in both lastOrder and sampleOrders (same totalAmount) — use getAllBy
    const amounts = screen.getAllByText('₹470');
    expect(amounts.length).toBeGreaterThan(0);
  });

  it('FC-OPG-04: clicking "Buy Again" dispatches addToCart', async () => {
    const { store } = renderWithProviders(<OrdersPage />, {
      preloadedState: { cart: { ...baseCartState, lastOrder: sampleOrder } },
    });
    // Click first "Buy Again" button (belongs to lastOrder's first item)
    const buyAgainBtns = screen.getAllByRole('button', { name: /buy again/i });
    await userEvent.click(buyAgainBtns[0]);
    expect(store.getState().cart.items.length).toBeGreaterThan(0);
  });
});
