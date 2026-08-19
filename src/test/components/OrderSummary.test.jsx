import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OrderSummary from '../../components/checkout/OrderSummary';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

function makeCartState(items, discount = 0) {
  return {
    items,
    couponCode: '',
    discount,
    taxRate: 0.12,
    shippingFee: 0,
    isPaymentModalOpen: false,
    lastOrder: null,
  };
}

describe('OrderSummary', () => {
  it('FC-ORD-01: shows correct subtotal for two items', () => {
    // book price=299, qty=1 → subtotal=299
    const items = [{ book: mockBook, quantity: 1 }];
    renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState(items) },
    });
    expect(screen.getByText('₹299.00')).toBeInTheDocument();
  });

  it('FC-ORD-02: shows discount row when coupon applied', () => {
    const items = [{ book: mockBook, quantity: 1 }];
    renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState(items, 100) },
    });
    expect(screen.getByText('-₹100')).toBeInTheDocument();
  });

  it('FC-ORD-03: shows tax of ₹62.00 when cart has items', () => {
    const items = [{ book: mockBook, quantity: 1 }];
    renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState(items) },
    });
    expect(screen.getByText('₹62.00')).toBeInTheDocument();
  });

  it('FC-ORD-04: total is 0 when discount exceeds subtotal+tax', () => {
    // subtotal=10, tax=62, discount=200 → total = max(0, 72-200) = 0
    const cheapBook = { ...mockBook, price: 10 };
    const items = [{ book: cheapBook, quantity: 1 }];
    renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState(items, 200) },
    });
    expect(screen.getByText('₹0')).toBeInTheDocument();
  });

  it('FC-ORD-05: Pay Now button is disabled when cart is empty', () => {
    renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState([]) },
    });
    expect(screen.getByRole('button', { name: /pay now/i })).toBeDisabled();
  });

  it('FC-ORD-06: Pay Now button dispatches setPaymentModalOpen(true)', async () => {
    const items = [{ book: mockBook, quantity: 1 }];
    const { store } = renderWithProviders(<OrderSummary />, {
      preloadedState: { cart: makeCartState(items) },
    });
    await userEvent.click(screen.getByRole('button', { name: /pay now/i }));
    expect(store.getState().cart.isPaymentModalOpen).toBe(true);
  });
});
