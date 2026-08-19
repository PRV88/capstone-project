import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaymentModal from '../../components/checkout/PaymentModal';
import { renderWithProviders, mockBook } from '../utils/renderWithProviders';

vi.mock('../../components/books/BookCoverGraphic', () => ({
  default: ({ title }) => <div data-testid="book-cover">{title}</div>,
}));

const openModalState = {
  items: [{ book: mockBook, quantity: 1 }],
  couponCode: '',
  discount: 0,
  taxRate: 0.12,
  shippingFee: 0,
  isPaymentModalOpen: true,
  lastOrder: null,
};

const closedModalState = { ...openModalState, isPaymentModalOpen: false };

describe('PaymentModal', () => {
  it('FC-PAY-01: renders nothing when modal is closed', () => {
    const { container } = renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: closedModalState },
    });
    expect(container).toBeEmptyDOMElement();
  });

  it('FC-PAY-02: renders payment method tabs when modal is open', () => {
    renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: openModalState },
    });
    expect(screen.getByText('Credit Card')).toBeInTheDocument();
    expect(screen.getByText('Debit card')).toBeInTheDocument();
    expect(screen.getByText('UPI')).toBeInTheDocument();
    expect(screen.getByText('Wallet')).toBeInTheDocument();
  });

  it('FC-PAY-03: shows payable amount in modal header', () => {
    // price=299, tax=62, discount=0 → payable=361
    renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: openModalState },
    });
    expect(screen.getByText('₹361')).toBeInTheDocument();
  });

  it('FC-PAY-04: clicking close (X) dispatches setPaymentModalOpen(false)', async () => {
    const { store } = renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: openModalState },
    });
    await userEvent.click(screen.getByRole('button', { name: '' }));
    expect(store.getState().cart.isPaymentModalOpen).toBe(false);
  });

  it('FC-PAY-05: clicking Wallet tab switches active tab', async () => {
    renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: openModalState },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Wallet' }));
    // Wallet form shows a wallet selector dropdown
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('FC-PAY-06: clicking UPI tab shows UPI input field', async () => {
    renderWithProviders(<PaymentModal />, {
      preloadedState: { cart: openModalState },
    });
    await userEvent.click(screen.getByRole('button', { name: 'UPI' }));
    expect(screen.getByPlaceholderText('username@upi')).toBeInTheDocument();
  });
});
